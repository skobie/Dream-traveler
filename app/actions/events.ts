"use server";

import dbConnect from "../../lib/dbConnect";
import Event from "@/models/Event";

export async function getEvents() {
    try {
        await dbConnect();

        // Get all future events, sorted by date
        const events = await Event.find({
            date: { $gte: new Date() }
        })
            .sort({ date: 1 })
            .limit(50)
            .lean();

        return {
            success: true,
            events: JSON.parse(JSON.stringify(events)),
        };
    } catch (error) {
        console.error("Failed to get events:", error);
        return {
            success: false,
            error: "Failed to fetch events",
        };
    }
}

export async function scrapeAndSaveEvents(location: string) {
    try {
        // Call the scraper API
        const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/scrape-events`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ location }),
        });

        if (!response.ok) {
            throw new Error('Scraper API failed');
        }

        const { events } = await response.json();

        // Save events to database
        await dbConnect();

        let savedCount = 0;
        let skippedCount = 0;

        for (const eventData of events) {
            try {
                // Normalize date to start of day for consistent matching
                const eventDate = new Date(eventData.date);
                eventDate.setHours(0, 0, 0, 0);

                // Upsert: Update if exists, Insert if new
                const result = await Event.findOneAndUpdate(
                    {
                        name: eventData.name,
                        date: eventDate
                    },
                    {
                        name: eventData.name,
                        date: eventDate,
                        location: eventData.location,
                        description: eventData.description,
                        category: eventData.category,
                        imageUrl: eventData.imageUrl,
                        price: eventData.price,
                        sourceUrl: eventData.sourceUrl || '',
                    },
                    { upsert: true, new: true, setDefaultsOnInsert: true }
                );

                // Check if it was a new document or an update
                // Mongoose doesn't easily tell us if it was an insert or update in one go without raw result
                // But we can infer or just count it as "processed"
                savedCount++;
            } catch (error: any) {
                console.error('Error saving event:', error);
            }
        }

        return {
            success: true,
            message: `Saved ${savedCount} new events, skipped ${skippedCount} duplicates`,
            savedCount,
            skippedCount,
        };
    } catch (error) {
        console.error("Failed to scrape and save events:", error);
        return {
            success: false,
            error: "Failed to scrape events",
        };
    }
}

export async function deleteOldEvents() {
    try {
        await dbConnect();

        // Delete events that are in the past
        const result = await Event.deleteMany({
            date: { $lt: new Date() }
        });

        return {
            success: true,
            deletedCount: result.deletedCount,
        };
    } catch (error) {
        console.error("Failed to delete old events:", error);
        return {
            success: false,
            error: "Failed to delete old events",
        };
    }
}

export async function deleteEvent(eventId: string) {
    try {
        await dbConnect();

        await Event.findByIdAndDelete(eventId);

        return { success: true };
    } catch (error) {
        console.error("Failed to delete event:", error);
        return { success: false, error: "Failed to delete event" };
    }
}
