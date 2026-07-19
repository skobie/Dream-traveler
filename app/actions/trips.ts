"use server";

import dbConnect from "@/lib/mongodb";
import Trip, { ITrip } from "@/models/Trip";
import { getSession } from "./auth";

// Type definition for Client-side usage (matching the UI)
export interface TripData {
    id: string;
    title: string;
    location: string;
    date: string;
    status: "planning" | "upcoming" | "past";
    invitedFriends: string[];
    img?: string;
    balance?: string;
    time?: string;
    budget: number;
    contributions: { userId: string; amount: number }[];
    totalContributions: number;
}

export async function createTrip(tripData: Partial<TripData>) {
    try {
        await dbConnect();
        const user = await getSession();
        if (!user) {
            return { success: false, error: "Unauthorized" };
        }

        const newTrip = await Trip.create({
            ...tripData,
            owner: user.id,
            status: tripData.status || 'planning',
            invitedFriends: tripData.invitedFriends || [],
        });

        return { success: true, trip: mapTripToType(newTrip) };
    } catch (error: any) {
        console.error("Create trip error:", error);
        return { success: false, error: error.message };
    }
}

export async function getTrips() {
    try {
        await dbConnect();
        const user = await getSession();
        if (!user) {
            return { success: false, error: "Unauthorized" };
        }

        // Fetch trips where user is owner OR user is invited (logic for invited to be added later if using user IDs)
        // For now, simple owner check
        const trips = await Trip.find({ owner: user.id }).sort({ createdAt: -1 });

        return { success: true, trips: trips.map(mapTripToType) };
    } catch (error: any) {
        console.error("Get trips error:", error);
        return { success: false, error: error.message };
    }
}

function mapTripToType(mongoTrip: ITrip): TripData {
    return {
        id: mongoTrip._id.toString(),
        title: mongoTrip.title,
        location: mongoTrip.location,
        date: mongoTrip.date,
        status: mongoTrip.status,
        invitedFriends: mongoTrip.invitedFriends,
        img: mongoTrip.img,
        balance: "+ 0", // Placeholder implementation for now
        time: mongoTrip.date, // Simplification
        budget: mongoTrip.budget,
        contributions: [], // Placeholder
        totalContributions: 0 // Placeholder
    };
}
