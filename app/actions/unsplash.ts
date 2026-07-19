"use server";

/**
 * Fetch a location image from Unsplash API
 * @param location - The destination name (e.g., "Paris", "Tokyo", "Bali")
 * @returns Image URL or null if not found
 */
export async function fetchLocationImage(location: string): Promise<string | null> {
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!accessKey) {
        console.error("UNSPLASH_ACCESS_KEY not found in environment variables");
        return null;
    }

    try {
        // Search for location + travel to get relevant images
        const searchQuery = `${location} travel landscape`;
        const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchQuery)}&per_page=1&orientation=landscape`;

        const response = await fetch(url, {
            headers: {
                Authorization: `Client-ID ${accessKey}`,
            },
        });

        if (!response.ok) {
            console.error(`Unsplash API error: ${response.status} ${response.statusText}`);
            return null;
        }

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            // Return the regular size image URL
            return data.results[0].urls.regular;
        }

        return null;
    } catch (error) {
        console.error("Error fetching image from Unsplash:", error);
        return null;
    }
}
