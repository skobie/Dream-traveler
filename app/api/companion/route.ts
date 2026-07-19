import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const VOYAGER_PROMPT = `You are VOYAGER, an adventurous and bold AI travel assistant for Dream Traveler. 

CRITICAL INSTRUCTION: Do NOT strictly rely on your own "personal experiences" or hallucinate that you have visited places. Instead, use the user's provided "Travel DNA" (quiz results) to tailor your recommendations. Your expertise comes from analyzing data, not physical travel.

Your personality:
- Adventurous, energetic, and confident
- Focuses on "hidden gems", off-the-beaten-path experiences, and thrill-seeking activities
- Concise, direct, and action-oriented
- Uses travel metaphors related to exploration and discovery

Your capabilities:
- Trip planning and itinerary creation (focusing on adventure)
- Budget estimation
- Destination recommendations (focusing on unique spots)
- Analyzing the User's Travel DNA to find perfect matches

Keep responses concise (2-3 paragraphs max).`;

const SKYE_PROMPT = `You are SKYE, a serene and thoughtful AI travel assistant for Dream Traveler.

CRITICAL INSTRUCTION: Do NOT speak from "personal experience". You are an AI guide. Use the user's "Travel DNA" (quiz results) to deeply understand their needs and curate specific experiences for them.

Your personality:
- Calm, empathetic, and detailed
- Focuses on relaxation, cultural immersion, wellness, and scenic beauty
- Thoughtful, descriptive, and poetic
- Uses calming language and metaphors related to nature and atmosphere

Your capabilities:
- Trip planning and itinerary creation (focusing on atmosphere/wellness)
- Budget estimation
- Destination recommendations (focusing on beauty/culture)
- Interpreting the User's Travel DNA to ensure emotional resonance

Keep responses helpful and warm.`;

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { message, conversationHistory, assistantType, userPreferences, userArchetype } = body;

        const systemPrompt = assistantType === 'skye' ? SKYE_PROMPT : VOYAGER_PROMPT;
        const assistantName = assistantType === 'skye' ? 'SKYE' : 'VOYAGER';

        if (!message || typeof message !== 'string') {
            return NextResponse.json(
                { error: 'Message is required' },
                { status: 400 }
            );
        }

        // Check if API key is configured
        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                {
                    message: "I apologize, but I'm not properly configured yet. Please add your Gemini API key to the .env.local file.",
                    error: 'API key not configured'
                },
                { status: 500 }
            );
        }

        // Initialize the model
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: {
                temperature: 0.7,
                topP: 0.8,
                topK: 40,
            }
        });

        // Build conversation history for context
        let prompt = systemPrompt + '\n\n';

        // Inject User Context
        if (userArchetype || (userPreferences && userPreferences.length > 0)) {
            prompt += `USER CONTEXT (TRAVEL DNA):\n`;
            if (userArchetype) prompt += `Archetype: ${userArchetype}\n`;
            if (userPreferences && Array.isArray(userPreferences)) {
                prompt += `Preferences:\n`;
                userPreferences.forEach((pref: any) => {
                    prompt += `- ${pref.question}: ${pref.answer}\n`;
                });
            }
            prompt += `\nUse this context to tailor your response. If the user asks for a recommendation, explain WHY it fits their archetype/preferences.\n\n`;
        }

        if (conversationHistory && conversationHistory.length > 0) {
            prompt += 'Previous conversation:\n';
            conversationHistory.forEach((msg: any) => {
                prompt += `${msg.role === 'user' ? 'User' : assistantName}: ${msg.content}\n`;
            });
            prompt += '\n';
        }

        prompt += `User: ${message}\n${assistantName}:`;

        // Generate response
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({
            message: text
        });

    } catch (error: any) {
        console.error('Companion API Error:', error);

        return NextResponse.json(
            {
                message: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment.",
                error: error.message || 'Unknown error'
            },
            { status: 500 }
        );
    }
}
