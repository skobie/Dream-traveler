export interface Trip {
    id: string;
    title: string;
    location: string;
    date: string;
    status: "upcoming" | "planning" | "past";
    invitedFriends: string[];
    img?: string;
    balance?: string;
    time?: string;
    budget?: number;
    contributions?: { userId: string; amount: number }[];
    totalContributions?: number;
}
