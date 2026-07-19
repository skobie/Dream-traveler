"use client";

import { VotingBoard } from "@/components/features/groups/VotingBoard";
import { Button } from "@/components/ui/Button";
import { MapPin, Calendar, Share2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/* eslint-disable @typescript-eslint/no-unused-vars */
// Mock data derived from ID
const tripData = {
    title: "Tomorrowland 2026",
    location: "Boom, Belgium",
    dates: "July 24 - 27, 2026",
    cover: "https://images.unsplash.com/photo-1571275306634-111f18074d2b?q=80&w=1000&auto=format&fit=crop",
};
/* eslint-enable @typescript-eslint/no-unused-vars */

export default function TripDetailPage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState("voting");

    return (
        <div className="space-y-8">
            {/* Hero Header */}
            <div className="relative h-[300px] rounded-3xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent z-10" />
                <img
                    src={tripData.cover}
                    alt={tripData.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 z-20 p-8 w-full flex items-end justify-between">
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-2">{tripData.title}</h1>
                        <div className="flex items-center gap-4 text-white/80">
                            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {tripData.location}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {tripData.dates}</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="text-white border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-md">
                            <Share2 className="w-4 h-4 mr-2" /> Invite
                        </Button>
                        <Button variant="gold">
                            Finalize Booking
                        </Button>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/10">
                {["Overview", "Itinerary", "Voting", "Chat"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab.toLowerCase())}
                        className={cn(
                            "px-6 py-3 text-sm font-medium transition-colors relative",
                            activeTab === tab.toLowerCase()
                                ? "text-gold"
                                : "text-muted-foreground hover:text-white"
                        )}
                    >
                        {tab}
                        {activeTab === tab.toLowerCase() && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gold" />
                        )}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
                {activeTab === "voting" ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">
                            <VotingBoard />

                            {/* Another Voting Section Example */}
                            {/* ... could duplicate for 'Activities' ... */}
                        </div>
                        <div className="glass-card p-6 rounded-2xl h-fit">
                            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                <MessageCircle className="w-4 h-4" /> Group Activity
                            </h3>
                            <div className="space-y-4">
                                <div className="text-sm text-gray-400">
                                    <span className="font-bold text-white">Sarah</span> voted for <span className="text-gold">Airbnb Villa</span>
                                </div>
                                <div className="text-sm text-gray-400">
                                    <span className="font-bold text-white">Mike</span> added <span className="text-gold">Helicopter Transfer</span> to suggestions
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-[200px] text-muted-foreground">
                        {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} content coming soon.
                    </div>
                )}
            </div>
        </div>
    );
}
