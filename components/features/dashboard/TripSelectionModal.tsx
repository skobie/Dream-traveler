"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plane, MapPin, Calendar, Plus, ArrowRight, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { fetchLocationImage } from "@/app/actions/unsplash";

import { Trip } from "@/types/trip";

interface TripSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    mode: "create" | "select";
    trips?: Trip[];
    onCreateTrip?: (trip: Trip) => void;
    onSelectTrip?: (trip: Trip) => void;
}

export function TripSelectionModal({ isOpen, onClose, mode, trips = [], onCreateTrip, onSelectTrip }: TripSelectionModalProps) {
    const [step, setStep] = useState(1);

    // Trip Wizard State
    const [tripData, setTripData] = useState({
        destination: "",
        dates: "",
        invitedFriends: [] as string[],
        imageUrl: "" as string
    });

    const [isLoadingImage, setIsLoadingImage] = useState(false);

    // Fetch location image when destination changes
    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        if (tripData.destination.trim().length > 2) {
            // Debounce the API call
            timeoutId = setTimeout(async () => {
                setIsLoadingImage(true);
                const imageUrl = await fetchLocationImage(tripData.destination);
                setTripData(prev => ({
                    ...prev,
                    imageUrl: imageUrl || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"
                }));
                setIsLoadingImage(false);
            }, 800); // Wait 800ms after user stops typing
        }

        return () => clearTimeout(timeoutId);
    }, [tripData.destination]);

    const MOCK_FRIENDS_SELECT = [
        { id: "1", name: "Sarah M.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
        { id: "2", name: "Mike T.", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36" },
        { id: "3", name: "Jessica L.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956" },
        { id: "4", name: "David C.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
        { id: "5", name: "Emma W.", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2" },
    ];

    const toggleFriend = (id: string) => {
        setTripData(prev => ({
            ...prev,
            invitedFriends: prev.invitedFriends.includes(id)
                ? prev.invitedFriends.filter(f => f !== id)
                : [...prev.invitedFriends, id]
        }));
    };

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const handleLaunch = () => {
        if (onCreateTrip) {
            // Use timestamp + counter for stable ID generation (avoids hydration errors)
            const timestamp = Date.now().toString(36);
            const randomPart = Math.floor(Math.random() * 1000000).toString(36);

            const newTrip: Trip = {
                id: `trip_${timestamp}_${randomPart}`,
                title: tripData.destination,
                location: tripData.destination,
                date: tripData.dates,
                status: "planning",
                invitedFriends: tripData.invitedFriends,
                img: tripData.imageUrl || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800",
                balance: "+ 0.000",
                time: "Just now",
                budget: 5000,
                contributions: [],
                totalContributions: 0
            };
            onCreateTrip(newTrip);
        }
        onClose();
        setStep(1);
        setTripData({ destination: "", dates: "", invitedFriends: [], imageUrl: "" });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-[101]"
                    >
                        <div className="mx-4 glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-sans min-h-[500px] flex flex-col">
                            {/* Header */}
                            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    {mode === "create" ? (
                                        <>
                                            <Plus className="w-5 h-5 text-violet-400" />
                                            Plan New Adventure
                                        </>
                                    ) : (
                                        <>
                                            <MapPin className="w-5 h-5 text-gold" />
                                            Select Your Journey
                                        </>
                                    )}
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/5 rounded-full text-muted-foreground hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                {mode === "create" ? (
                                    <div className="flex-1 flex flex-col justify-between">
                                        {/* Progress Bar for Steps 1-3 only */}
                                        {step < 4 && (
                                            <div className="flex items-center justify-center gap-4 mb-8">
                                                {[1, 2, 3].map((s) => (
                                                    <div
                                                        key={s}
                                                        className={`w-3 h-3 rounded-full transition-colors ${step >= s ? "bg-violet-400" : "bg-white/10"
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        )}

                                        {/* Wizard Content */}
                                        <div className="flex-1">
                                            {/* STEP 1: DESTINATION */}
                                            {step === 1 && (
                                                <div className="text-center space-y-4 pt-4">
                                                    <div className="w-20 h-20 rounded-full bg-violet-400/10 flex items-center justify-center mx-auto mb-6 animate-pulse">
                                                        <Plane className="w-10 h-10 text-violet-400" />
                                                    </div>
                                                    <h3 className="text-2xl font-bold text-white">Where to next?</h3>
                                                    <p className="text-muted-foreground">Let's start by picking a dream destination.</p>

                                                    <input
                                                        type="text"
                                                        value={tripData.destination}
                                                        onChange={(e) => setTripData({ ...tripData, destination: e.target.value })}
                                                        placeholder="e.g. Reykjavik, Iceland"
                                                        className="w-full max-w-md mx-auto bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400/50 transition-colors text-center text-lg placeholder:text-gray-600"
                                                        autoFocus
                                                    />
                                                </div>
                                            )}

                                            {/* STEP 2: DATES */}
                                            {step === 2 && (
                                                <div className="text-center space-y-4 pt-4">
                                                    <div className="w-20 h-20 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-6">
                                                        <Calendar className="w-10 h-10 text-purple-400" />
                                                    </div>
                                                    <h3 className="text-2xl font-bold text-white">When are we going?</h3>
                                                    <p className="text-muted-foreground">Rough dates are fine for now.</p>

                                                    <input
                                                        type="text"
                                                        value={tripData.dates}
                                                        onChange={(e) => setTripData({ ...tripData, dates: e.target.value })}
                                                        placeholder="e.g. Summer 2026, or Nov 12-20"
                                                        className="w-full max-w-md mx-auto bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400/50 transition-colors text-center text-lg placeholder:text-gray-600"
                                                        autoFocus
                                                    />
                                                </div>
                                            )}

                                            {/* STEP 3: FRIENDS */}
                                            {step === 3 && (
                                                <div className="text-center space-y-4">
                                                    <h3 className="text-xl font-bold text-white mb-6">Who's invited?</h3>
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto px-2">
                                                        {MOCK_FRIENDS_SELECT.map(friend => (
                                                            <div
                                                                key={friend.id}
                                                                onClick={() => toggleFriend(String(friend.id))}
                                                                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${tripData.invitedFriends.includes(String(friend.id))
                                                                    ? "bg-violet-500/20 border-violet-500/50"
                                                                    : "bg-white/5 border-white/5 hover:bg-white/10"
                                                                    }`}
                                                            >
                                                                <img src={friend.avatar} className="w-10 h-10 rounded-full object-cover" />
                                                                <span className="font-bold text-white flex-1 text-left">{friend.name}</span>
                                                                {tripData.invitedFriends.includes(String(friend.id)) && (
                                                                    <div className="w-6 h-6 rounded-full bg-violet-400 flex items-center justify-center">
                                                                        <Plus className="w-4 h-4 text-black rotate-45" />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* STEP 4: SUMMARY */}
                                            {step === 4 && (
                                                <div className="text-center space-y-6 pt-2">
                                                    <h3 className="text-2xl font-bold text-white">Ready for take off? 🚀</h3>

                                                    {/* Image Preview */}
                                                    <div className="w-full max-w-sm mx-auto h-48 rounded-2xl overflow-hidden border border-white/10 bg-black/20">
                                                        {isLoadingImage ? (
                                                            <div className="w-full h-full flex items-center justify-center">
                                                                <Loader2 className="w-8 h-8 text-violet-400 animate-spin" />
                                                                <span className="ml-2 text-sm text-gray-400">Finding perfect image...</span>
                                                            </div>
                                                        ) : tripData.imageUrl ? (
                                                            <img
                                                                src={tripData.imageUrl}
                                                                alt={tripData.destination}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-gray-500">
                                                                <Plane className="w-12 h-12 opacity-20" />
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-sm mx-auto space-y-4">
                                                        <div>
                                                            <div className="text-xs text-gray-500 uppercase tracking-widest">Destination</div>
                                                            <div className="text-xl font-bold text-violet-400">{tripData.destination || "Unknown Destination"}</div>
                                                        </div>
                                                        <div>
                                                            <div className="text-xs text-gray-500 uppercase tracking-widest">Dates</div>
                                                            <div className="text-lg font-medium text-white">{tripData.dates || "TBD"}</div>
                                                        </div>
                                                        <div>
                                                            <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Squad ({tripData.invitedFriends.length})</div>
                                                            <div className="flex justify-center -space-x-2">
                                                                {tripData.invitedFriends.map(fid => {
                                                                    const f = MOCK_FRIENDS_SELECT.find(mf => String(mf.id) === fid);
                                                                    return f ? (
                                                                        <img key={fid} src={f.avatar} className="w-8 h-8 rounded-full border-2 border-midnight" title={f.name} />
                                                                    ) : null;
                                                                })}
                                                                {tripData.invitedFriends.length === 0 && <span className="text-sm text-gray-600 italic">Solo trip</span>}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Navigation Buttons */}
                                        <div className="flex justify-between pt-8 border-t border-white/5 mt-6">
                                            {step > 1 ? (
                                                <button
                                                    onClick={handleBack}
                                                    className="text-gray-400 hover:text-white px-4 py-2 text-sm font-medium"
                                                >
                                                    Back
                                                </button>
                                            ) : <div></div>}

                                            {step < 4 ? (
                                                <Button
                                                    onClick={handleNext}
                                                    className="bg-violet-500 hover:bg-violet-400 text-black font-bold"
                                                    disabled={step === 1 && !tripData.destination}
                                                >
                                                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                                                </Button>
                                            ) : (
                                                <Button
                                                    onClick={handleLaunch}
                                                    className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                                                >
                                                    Launch Trip <Plane className="w-4 h-4 ml-2" />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-4">
                                        {trips.length > 0 ? trips.map((trip) => (
                                            <button
                                                key={trip.id}
                                                onClick={() => {
                                                    if (onSelectTrip) onSelectTrip(trip);
                                                    onClose();
                                                }}
                                                className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-violet-400/30 transition-all group text-left"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${trip.status === "past" ? "bg-gold/10 text-gold" : "bg-violet-400/10 text-violet-400"
                                                        }`}>
                                                        <MapPin className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-white group-hover:text-violet-400 transition-colors">{trip.title}</h4>
                                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                            <span>{trip.location}</span>
                                                            <span>•</span>
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="w-3 h-3" />
                                                                {trip.date}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                            </button>
                                        )) : (
                                            <div className="text-center py-8 text-muted-foreground">
                                                No trips yet. Create one!
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
