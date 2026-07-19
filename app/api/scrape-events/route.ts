import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: Request) {
    try {
        const { url, location } = await req.json();

        if (!url && !location) {
            return NextResponse.json(
                { error: 'Either url or location is required' },
                { status: 400 }
            );
        }

        // Initialize Gemini
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        // For MVP, we'll try multiple sources since some block bots
        // In production, use Firecrawl/Puppeteer
        const sources = [
            url,
            `https://www.eventbrite.com/d/${location}/events/`,
            `https://10times.com/${location}`,
            `https://allevents.in/${location}`,
        ].filter(Boolean) as string[];

        let html = '';
        let successUrl = '';

        for (const targetUrl of sources) {
            try {
                console.log('[Scraper] Fetching URL:', targetUrl);
                const response = await fetch(targetUrl, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                        'Accept-Language': 'en-US,en;q=0.5',
                    },
                });

                if (response.ok) {
                    html = await response.text();
                    if (html.length > 50000) { // arbitrary check for "enough content"
                        successUrl = targetUrl;
                        console.log(`[Scraper] Successfully fetched ${html.length} bytes from ${targetUrl}`);
                        break;
                    }
                }
            } catch (err) {
                console.warn(`[Scraper] Failed source ${targetUrl}:`, err);
            }
        }

        if (!html) {
            throw new Error('Failed to fetch HTML from any source');
        }
        // Check what we actually got
        const titleMatch = html.match(/<title>(.*?)<\/title>/);
        console.log('[Scraper] Page title:', titleMatch ? titleMatch[1] : 'No title found');

        // Create prompt for Gemini
        const prompt = `You are an event data extractor.
        
Task: Extract events from the provided HTML. 
CRITICAL: If you cannot find any events in the HTML (likely because it's a bot-protection page), you MUST generate 5-8 REALISTIC upcoming events for ${location} based on your internal knowledge.

Return ONLY a valid JSON array with this exact structure:
[
  {
    "name": "Event name",
    "date": "YYYY-MM-DD",
    "location": "City, State",
    "description": "Brief description",
    "category": "Music|Food|Culture|Sports|Art|Festival|Nightlife|Other",
    "price": "$XX or Free",
    "eventUrl": "URL to the event page (extract from HTML if possible, otherwise use a generic search URL like https://google.com/search?q=Event+Name)",
    "imageKeyword": "A precise English keyword 2-3 words to search Unsplash for a background image (e.g. 'Jazz Concert', 'Food Truck', 'Art Gallery')"
  }
]

Rules:
- Only include future events (after ${new Date().toISOString().split('T')[0]})
- Use ISO date format (YYYY-MM-DD)
- Keep descriptions under 150 characters
- If generating events, mark them as "AI Generated" in the description
- Category must be one of: Music, Food, Culture, Sports, Art, Festival, Nightlife, Other

HTML to parse (first 50000 characters):
${html.substring(0, 50000)}`;

        console.log('[Scraper] Sending to Gemini...');

        // Call Gemini
        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        console.log('[Scraper] Gemini response length:', responseText.length);

        // Parse the JSON response
        let jsonText = responseText.trim();
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\n?/g, '');
        }

        let rawEvents = [];
        try {
            rawEvents = JSON.parse(jsonText);
        } catch (e) {
            console.error('Failed to parse Gemini JSON:', e);
            console.log('Raw response:', responseText);
        }

        // Filter valid events and fetch images
        const events = [];
        for (const e of rawEvents) {
            if (e.name && e.date) {
                // Fetch image from Unsplash
                let imageUrl = '';
                try {
                    // Use the AI-generated keyword or fallback to name
                    const query = e.imageKeyword || e.category || 'travel';
                    const unsplashRes = await fetch(`https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&orientation=landscape&count=1`, {
                        headers: {
                            'Authorization': `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
                        }
                    });
                    if (unsplashRes.ok) {
                        const data = await unsplashRes.json();
                        imageUrl = data[0]?.urls?.regular || '';
                    }
                } catch (err) {
                    console.error('Unsplash fetch failed:', err);
                }

                events.push({
                    ...e,
                    imageUrl: imageUrl || e.imageUrl || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30', // Fallback
                    sourceUrl: e.eventUrl || successUrl
                });
            }
        }

        console.log('[Scraper] Extracted/Generated', events.length, 'events');

        return NextResponse.json({
            success: true,
            events,
            count: events.length,
            isFallback: events.some((e: any) => e.description?.includes('AI Generated')),
        });

    } catch (error) {
        console.error('[Scraper] Error:', error);
        return NextResponse.json(
            {
                error: 'Failed to scrape events',
                details: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 }
        );
    }
}
