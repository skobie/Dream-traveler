"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, DollarSign, Users, TrendingUp } from "lucide-react";
import { Trip } from "@/components/features/dashboard/TripSelectionModal";

interface TripDetailsPanelProps {
    trip: Trip;
    isOpen: boolean;
    onClose: () => void;
}

const MOCK_FRIENDS = [
    { id: "1", name: "Sarah", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" },
    { id: "2", name: "Mike", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop" },
    { id: "3", name: "Jessica", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop" },
    { id: "4", name: "David", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" },
    { id: "5", name: "Emma", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" },
];

export function TripDetailsPanel({ trip, isOpen, onClose }: TripDetailsPanelProps) {
    const budget = trip.budget || 5000;
    const totalContributions = trip.totalContributions || 0;
    const contributions = trip.contributions || [];
    const progressPercentage = budget > 0 ? Math.min((totalContributions / budget) * 100, 100) : 0;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Panel - No backdrop to allow scrolling */}
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        transition={{
                            type: "spring",
                            damping: 30,
                            stiffness: 300,
                            mass: 0.8
                        }}
                        className="fixed right-0 top-0 h-full w-full max-w-md z-[95] p-6 flex items-center pointer-events-none"
                    >
                        <div className="w-full glass rounded-3xl border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh] pointer-events-auto">
                            {/* Header with Trip Image */}
                            <div className="relative h-48 overflow-hidden flex-shrink-0">
                                <img
                                    src={trip.img || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"}
                                    alt={trip.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" />

                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors backdrop-blur-sm z-10"
                                >
                                    <X className="w-5 h-5" />
                                </button>

                                {/* Trip Title */}
                                <div className="absolute bottom-4 left-6 right-6">
                                    <h2 className="text-2xl font-bold text-white mb-1">{trip.title}</h2>
                                    <p className="text-sm text-cyan-400">{trip.location}</p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-6">
                                {/* Date Section */}
                                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                                        <Calendar className="w-6 h-6 text-purple-400" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-400 uppercase tracking-wider">Travel Dates</div>
                                        <div className="text-lg font-bold text-white">{trip.date || "TBD"}</div>
                                    </div>
                                </div>

                                {/* Budget & Contributions Section */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                                            <DollarSign className="w-4 h-4 text-green-400" />
                                            Trip Budget
                                        </h3>
                                        <span className="text-xs text-gray-400">{progressPercentage.toFixed(0)}% funded</span>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="relative h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${progressPercentage}%` }}
                                            transition={{ duration: 1, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-green-500 to-cyan-400 rounded-full"
                                        />
                                    </div>

                                    {/* Budget Numbers */}
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-xs text-gray-400">In the Pot</div>
                                            <div className="text-2xl font-bold text-green-400">
                                                ${totalContributions.toLocaleString()}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-gray-400">Total Budget</div>
                                            <div className="text-2xl font-bold text-white">
                                                ${budget.toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Group Contributions */}
                                <div className="space-y-3">
                                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                                        <Users className="w-4 h-4 text-cyan-400" />
                                        Group Contributions
                                    </h3>

                                    {contributions.length > 0 ? (
                                        <div className="space-y-2">
                                            {contributions.map((contribution: { userId: string; amount: number }) => {
                                                const friend = MOCK_FRIENDS.find(f => f.id === contribution.userId);
                                                if (!friend) return null;

                                                return (
                                                    <div
                                                        key={contribution.userId}
                                                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-400/30 transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <img
                                                                src={friend.avatar}
                                                                alt={friend.name}
                                                                className="w-10 h-10 rounded-full border-2 border-cyan-400/50"
                                                            />
                                                            <span className="font-medium text-white">{friend.name}</span>
                                                        </div>
                                                        <span className="font-bold text-green-400">
                                                            ${contribution.amount.toLocaleString()}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div className="text-center py-6 text-gray-500 text-sm">
                                            No contributions yet
                                        </div>
                                    )}

                                    {/* Invited but not contributed */}
                                    {trip.invitedFriends.length > contributions.length && (
                                        <div className="pt-2 border-t border-white/5">
                                            <div className="text-xs text-gray-500 mb-2">Pending Contributions</div>
                                            <div className="flex flex-wrap gap-2">
                                                {trip.invitedFriends
                                                    .filter(id => !contributions.some((c: { userId: string; amount: number }) => c.userId === id))
                                                    .map(friendId => {
                                                        const friend = MOCK_FRIENDS.find(f => f.id === friendId);
                                                        if (!friend) return null;
                                                        return (
                                                            <div
                                                                key={friendId}
                                                                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5"
                                                            >
                                                                <img
                                                                    src={friend.avatar}
                                                                    alt={friend.name}
                                                                    className="w-6 h-6 rounded-full opacity-50"
                                                                />
                                                                <span className="text-xs text-gray-400">{friend.name}</span>
                                                            </div>
                                                        );
                                                    })}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Status Badge */}
                                <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                                    <TrendingUp className="w-4 h-4 text-cyan-400" />
                                    <span className="text-sm font-medium text-cyan-400">
                                        {trip.status === "planning" ? "Planning Phase" : trip.status === "upcoming" ? "Upcoming Trip" : "Past Trip"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
