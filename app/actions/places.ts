"use server";

/**
 * Fetch a location image from Google Places API (Alternative/Fallback)
 * @param location - The destination name (e.g., "Paris", "Tokyo", "Bali")
 * @returns Image URL or null if not found
 */
export async function fetchPlacesImage(location: string): Promise<string | null> {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;

    if (!apiKey) {
        console.error("GOOGLE_PLACES_API_KEY not found in environment variables");
        return null;
    }

    try {
        // Step 1: Find the place using Places API Text Search
        const searchUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(location)}&inputtype=textquery&fields=place_id,photos&key=${apiKey}`;

        const searchResponse = await fetch(searchUrl);
        const searchData = await searchResponse.json();

        if (!searchData.candidates || searchData.candidates.length === 0) {
            return null;
        }

        const place = searchData.candidates[0];

        // Step 2: Get photo reference
        if (!place.photos || place.photos.length === 0) {
            return null;
        }

        const photoReference = place.photos[0].photo_reference;

        // Step 3: Construct photo URL
        const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${photoReference}&key=${apiKey}`;

        return photoUrl;
    } catch (error) {
        console.error("Error fetching image from Google Places:", error);
        return null;
    }
}
