export type Tier = "Dreamer" | "Silver" | "Gold" | "Platinum" | "Diamond" | "Vagabond";

export interface User {
    id: string;
    username: string;
    email: string;
    tier: Tier;
    points: number;
    totalDistanceKm: number;
    hiddenGemsFound: number;
    tripsReferred: number;
    joinedAt: Date;
}

export type TripStatus = "planning" | "active" | "completed";

export interface Trip {
    id: string;
    title: string;
    destination: string;
    startDate: Date;
    endDate: Date;
    status: TripStatus;
    leaderId: string;
    members: string[]; // User IDs
    budget: number;
    currency: string;
    coverImage: string;
}

export type RewardType = "distance_milestone" | "hidden_gem" | "trip_leader" | "social_connect";

export interface Reward {
    id: string;
    userId: string;
    tripId?: string;
    type: RewardType;
    points: number;
    description: string;
    earnedAt: Date;
}

export interface ChatMessage {
    id: string;
    tripId: string;
    userId: string;
    content: string;
    type: "text" | "image" | "system";
    createdAt: Date;
}

export interface Poll {
    id: string;
    tripId: string;
    title: string;
    options: {
        id: string;
        label: string;
        votes: number; // Count
    }[];
    createdBy: string;
    status: "open" | "closed";
}
