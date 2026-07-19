"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { MapPin, Calendar, Award, Globe, Plane, Camera, Hash, Users, UserPlus, Check } from "lucide-react";
import { TierProgress } from "@/components/features/gamification/TierProgress";
import { useAuthContext } from "@/contexts/AuthProvider";

import { Trip } from "@/types/trip";

export default function ProfilePage() {
    const { user } = useAuthContext();
    const [trips, setTrips] = useState<Trip[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSearching, setIsSearching] = useState(false);

    // Fetch trips for profile history
    useEffect(() => {
        const loadTrips = async () => {
            try {
                const { getTrips } = await import("@/app/actions/trips");
                const result = await getTrips();
                if (result.success && result.trips) {
                    setTrips(result.trips as Trip[]);
                }
            } catch (error) {
                console.error("Failed to load profile trips", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadTrips();
    }, []);

    // ... keeping friends/suggestions state for now ...
    const [friends, setFriends] = useState([
        { id: 1, name: "Sarah M.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
        { id: 2, name: "Mike T.", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36" },
        { id: 3, name: "Jessica L.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956" },
        { id: 4, name: "David C.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
    ]);

    const [suggestions, setSuggestions] = useState([
        { id: 101, name: "Sofia Davis", role: "Photographer", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb" },
        { id: 102, name: "Lucas Chen", role: "Backpacker", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
        { id: 103, name: "Emma Wilson", role: "Digital Nomad", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9" },
    ]);

    const handleAddFriend = (newFriend: any) => {
        setFriends([...friends, { id: newFriend.id, name: newFriend.name, avatar: newFriend.avatar }]);
        setSuggestions(suggestions.filter(s => s.id !== newFriend.id));
    };

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden glass border border-white/10">
                {/* Cover Image */}
                <div className="h-48 bg-gradient-to-r from-cyan-900 to-blue-900 relative">
                    <img
                        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600&auto=format&fit=crop"
                        alt="Cover"
                        className="w-full h-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>

                <div className="px-8 pb-8 relative -mt-16 flex items-end justify-between">
                    <div className="flex items-end gap-6">
                        {/* Avatar */}
                        <div className="w-32 h-32 rounded-full border-4 border-black bg-gradient-to-br from-gold to-yellow-600 p-[2px] shadow-2xl flex items-center justify-center text-4xl font-bold text-white bg-black">
                            {user?.name ? user.name.charAt(0).toUpperCase() : "T"}
                        </div>

                        {/* Info */}
                        <div className="mb-2">
                            <h1 className="text-3xl font-bold text-white mb-1">{user?.name || "Traveler"}</h1>
                            <p className="text-cyan-400 font-medium flex items-center gap-2">
                                <Award className="w-4 h-4" /> Gold Tier Member
                            </p>
                        </div>
                    </div>

                    <div className="hidden md:flex gap-4 mb-2">
                        <div className="text-center px-6 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                            <div className="text-2xl font-bold text-white">{trips.length}</div>
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">Trips</div>
                        </div>
                        <div className="text-center px-6 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                            <div className="text-2xl font-bold text-gold">0</div>
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">Miles</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Stats & Badges */}
                <div className="space-y-8">
                    {/* Tier Progress */}
                    <div className="glass p-6 rounded-2xl border border-white/10">
                        <h3 className="text-lg font-bold text-white mb-6">Current Status</h3>
                        <TierProgress />
                    </div>

                    {/* Badges */}
                    <div className="glass p-6 rounded-2xl border border-white/10">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
                            Achievements
                            <span className="text-xs text-cyan-400 cursor-pointer hover:underline">View All</span>
                        </h3>
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { icon: Globe, label: "Explorer", color: "text-blue-400" },
                                { icon: Plane, label: "Jetsetter", color: "text-purple-400" },
                                { icon: Camera, label: "Photog", color: "text-pink-400" },
                                { icon: Hash, label: "Social", color: "text-green-400" },
                                { icon: Award, label: "Elite", color: "text-gold" },
                            ].map((badge, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                                    <badge.icon className={`w-8 h-8 ${badge.color} group-hover:scale-110 transition-transform`} />
                                    <span className="text-[10px] text-gray-400 font-medium">{badge.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Travel Network */}
                    <div className="glass p-6 rounded-2xl border border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Users className="w-5 h-5 text-cyan-400" /> Network
                            </h3>
                            <button
                                onClick={() => setIsSearching(!isSearching)}
                                className={`p-2 rounded-lg transition-colors ${isSearching ? "bg-cyan-500/20 text-cyan-400" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
                            >
                                <UserPlus className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Current Friends Grid */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {friends.map((friend) => (
                                <motion.div
                                    layout
                                    key={friend.id}
                                    className="relative w-10 h-10 rounded-full border border-white/10 overflow-hidden cursor-pointer hover:border-cyan-400 transition-colors"
                                    title={friend.name}
                                >
                                    <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                                </motion.div>
                            ))}
                        </div>

                        {/* Suggestions Panel */}
                        <AnimatePresence>
                            {isSearching && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="pt-4 border-t border-white/10 space-y-3">
                                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Suggested Travelers</h4>
                                        {suggestions.map((suggestion) => (
                                            <div key={suggestion.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full overflow-hidden">
                                                        <img src={suggestion.avatar} alt={suggestion.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-white">{suggestion.name}</div>
                                                        <div className="text-[10px] text-gray-400">{suggestion.role}</div>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleAddFriend(suggestion)}
                                                    className="p-1.5 rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-colors"
                                                    title="Connect"
                                                >
                                                    <UserPlus className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ))}
                                        {suggestions.length === 0 && (
                                            <div className="text-center text-xs text-gray-500 py-2">No more suggestions</div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right Column: Activity History */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold text-white">Travel History</h3>
                    <div className="space-y-4">
                        {trips.length > 0 ? trips.map((trip, i) => (
                            <motion.div
                                key={trip.id || i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-cyan-500/30 transition-all cursor-pointer"
                            >
                                <div className="w-32 h-20 rounded-xl overflow-hidden shadow-lg">
                                    <img src={trip.img || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"} alt={trip.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{trip.title}</h4>
                                    <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {trip.location}</span>
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {trip.date}</span>
                                    </div>
                                </div>
                                <div className="text-right px-4">
                                    <div className="text-xl font-bold text-gold">{trip.balance || "+ 0 XP"}</div>
                                    <div className="text-xs text-muted-foreground">Status: {trip.status}</div>
                                </div>
                            </motion.div>
                        )) : (
                            <div className="text-center py-12 text-gray-500 glass rounded-2xl border border-white/5">
                                <Plane className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p>No trips yet. Time to plan an adventure!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
