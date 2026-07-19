"use client";

import { RadialHub } from "@/components/features/gamification/RadialHub";
import { TierProgress } from "@/components/features/gamification/TierProgress";
import { DashboardHeader } from "@/components/features/dashboard/DashboardHeader";
import { Button } from "@/components/ui/Button";
import { Plus, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Trip } from "@/types/trip";
import { useAuth } from "@/hooks/useAuth";
import { DreamWallet } from "@/components/features/dashboard/DreamWallet"; // Keeping explicit import if needed, but we might want to hide it for now or put it in a tab
import dynamic from "next/dynamic";

const GlobeViz = dynamic(() => import("@/components/features/gamification/GlobeViz").then(mod => mod.GlobeViz), {
    ssr: false,
    loading: () => (
        <div className="w-full h-[400px] flex items-center justify-center">
            <div className="w-64 h-64 rounded-full bg-violet-500/10 animate-pulse border border-violet-500/20" />
        </div>
    )
});

export default function DashboardPage() {
    // Initialize with empty state to avoid hydration mismatch
    const [trips, setTrips] = useState<Trip[]>([]);
    const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
    const [isHydrated, setIsHydrated] = useState(false);
    const hasLoadedCache = useRef(false);
    const hasLoadedFresh = useRef(false);
    const lastUserId = useRef<string | null>(null);

    const { user } = useAuth();
    const { isLoading } = useAuth();

    // Helper to get user-specific cache keys
    const getCacheKey = (key: string) => {
        return user?.id ? `${key}_${user.id}` : null;
    };

    // Track hydration state
    useEffect(() => {
        setIsHydrated(true);
    }, []);

    // Clear cache if user changed
    useEffect(() => {
        if (user?.id && lastUserId.current && lastUserId.current !== user.id) {
            // User changed, clear state
            setTrips([]);
            setActiveTrip(null);
            hasLoadedCache.current = false;
            hasLoadedFresh.current = false;
        }
        lastUserId.current = user?.id || null;
    }, [user?.id]);

    // Load cached data after hydration to avoid SSR mismatch
    useEffect(() => {
        if (!user?.id) {
            console.log('[Dashboard] Waiting for user ID to load cache');
            return; // Wait for user to be loaded
        }

        console.log('[Dashboard] User ID available, loading cache for user:', user.id);

        const cacheKey = getCacheKey('cachedTrips');
        const tripIdKey = getCacheKey('lastActiveTripId');

        if (!cacheKey || !tripIdKey) return;

        const cached = localStorage.getItem(cacheKey);
        const savedTripId = localStorage.getItem(tripIdKey);

        console.log('[Dashboard] Cache key:', cacheKey);
        console.log('[Dashboard] Cached trips:', cached ? 'Found' : 'Not found');
        console.log('[Dashboard] Saved trip ID:', savedTripId);

        if (cached) {
            try {
                const cachedTrips = JSON.parse(cached);
                console.log('[Dashboard] Restoring', cachedTrips.length, 'trips from cache');
                setTrips(cachedTrips);

                if (savedTripId) {
                    const restoredTrip = cachedTrips.find((t: Trip) => t.id === savedTripId);
                    if (restoredTrip) {
                        console.log('[Dashboard] Restoring active trip:', restoredTrip.title);
                        setActiveTrip(restoredTrip);
                    } else {
                        console.log('[Dashboard] Saved trip ID not found in cached trips');
                    }
                }
            } catch (e) {
                console.error('[Dashboard] Failed to parse cached trips', e);
            }
        }
    }, [user?.id]);

    useEffect(() => {
        if (hasLoadedFresh.current || !user?.id) return;
        hasLoadedFresh.current = true;

        const loadTrips = async () => {
            try {
                const { getTrips } = await import("@/app/actions/trips");
                const result = await getTrips();
                if (result.success && result.trips) {
                    const loadedTrips = result.trips as Trip[];
                    setTrips(loadedTrips);

                    // Cache trips for next visit with user-specific key
                    const cacheKey = getCacheKey('cachedTrips');
                    if (cacheKey) {
                        localStorage.setItem(cacheKey, JSON.stringify(loadedTrips));
                    }

                    // Restore or set active trip
                    const tripIdKey = getCacheKey('lastActiveTripId');
                    const savedTripId = tripIdKey ? localStorage.getItem(tripIdKey) : null;
                    const restoredTrip = savedTripId ? loadedTrips.find(t => t.id === savedTripId) : null;

                    if (restoredTrip) {
                        setActiveTrip(restoredTrip);
                    } else if (loadedTrips.length > 0 && !activeTrip) {
                        // Only set first trip if we don't already have an active trip from cache
                        setActiveTrip(loadedTrips[0]);
                    }
                }
            } catch (error) {
                console.error("Failed to load trips", error);
            }
        };

        // Only fetch if hydrated
        if (isHydrated) {
            loadTrips();
        }
    }, [isHydrated]);

    const handleCreateTrip = async (newTripData: Trip) => {
        // Optimistic update
        const tempTrip = { ...newTripData, id: "temp-" + Date.now() };
        setTrips(prev => [tempTrip, ...prev]);
        setActiveTrip(tempTrip);

        const tripIdKey = getCacheKey('lastActiveTripId');
        if (tripIdKey) {
            localStorage.setItem(tripIdKey, tempTrip.id);
        }

        try {
            const { createTrip } = await import("@/app/actions/trips");
            const result = await createTrip(newTripData);

            if (result.success && result.trip) {
                // Replace temp trip with real trip
                const newTrip = result.trip as Trip;
                setTrips(prev => [newTrip, ...prev.filter(t => t.id !== tempTrip.id)]);
                setActiveTrip(newTrip);

                if (tripIdKey) {
                    localStorage.setItem(tripIdKey, newTrip.id);
                }
            } else {
                // Revert
                setTrips(prev => prev.filter(t => t.id !== tempTrip.id));
                console.error("Failed to create trip", result.error);
            }
        } catch (error) {
            setTrips(prev => prev.filter(t => t.id !== tempTrip.id));
            console.error("Error creating trip", error);
        }
    };

    const handleSelectTrip = (trip: Trip) => {
        console.log('[Dashboard] Selecting trip:', trip.title, 'ID:', trip.id);
        setActiveTrip(trip);

        const tripIdKey = getCacheKey('lastActiveTripId');
        console.log('[Dashboard] Trip ID key:', tripIdKey);
        if (tripIdKey) {
            localStorage.setItem(tripIdKey, trip.id);
            console.log('[Dashboard] Saved trip ID to localStorage:', trip.id);
        } else {
            console.warn('[Dashboard] Could not save trip ID - no cache key (user not loaded?)');
        }
    };



    return (
        <div className="space-y-4 overflow-x-hidden">
            <DashboardHeader />

            {/* Top Section: Globe & Hub */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[500px]">
                {/* Left: Globe Visualization */}
                <div className="relative flex flex-col items-center justify-center p-8 overflow-hidden min-h-[500px]">
                    <h2 className="absolute top-0 left-0 text-sm font-bold text-gray-500 tracking-[0.2em]">WORLD VIEW</h2>
                    <GlobeViz />

                    {/* Loading Overlay for Globe */}
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50">
                            <Loader2 className="w-12 h-12 text-violet-400 animate-spin" />
                        </div>
                    )}

                    <div className="absolute bottom-4 left-4 flex gap-2">
                        <div className="w-12 h-12 rounded-full border border-white/20 overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" />
                        </div>
                        <div className="w-12 h-12 rounded-full border border-white/20 overflow-hidden -ml-6 z-10">
                            <img src="https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <Button variant="outline" className="hidden absolute bottom-4 right-4 gap-2 border-violet-500/50 text-violet-400 hover:bg-violet-500/10">
                        <Plus className="w-4 h-4" /> Add New Trip
                    </Button>
                </div>

                {/* Right: Radial Hub */}
                <div className="relative flex flex-col items-center justify-center min-h-[500px]">
                    <RadialHub
                        activeTrip={activeTrip}
                        trips={trips}
                        onCreateTrip={handleCreateTrip}
                        onSelectTrip={handleSelectTrip}
                    />

                    {/* Loading Overlay for RadialHub */}
                    {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50 rounded-2xl">
                            <Loader2 className="w-12 h-12 text-violet-400 animate-spin" />
                        </div>
                    )}

                    {/* Active Trip Indicator */}
                    {activeTrip && (
                        <div className="mt-8 text-center animate-in fade-in slide-in-from-top-4">
                            <h3 className="text-xl font-bold text-white mb-1">{activeTrip.title}</h3>
                            <p className="text-sm text-violet-400">{activeTrip.date}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Section: Progress & Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8 border-t border-white/5">
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-lg font-bold text-white mb-4">My Trips</h3>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {trips.map((trip) => (
                            <div
                                key={trip.id}
                                onClick={() => handleSelectTrip(trip)}
                                className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group ${activeTrip?.id === trip.id
                                    ? "bg-violet-500/10 border-violet-500/50 shadow-inner"
                                    : "bg-white/5 border-white/5 hover:bg-white/10"
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-gray-800 overflow-hidden">
                                        <img src={trip.img || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <div className={`font-bold transition-colors ${activeTrip?.id === trip.id ? "text-violet-400" : "text-white group-hover:text-violet-400"}`}>
                                            {trip.title}
                                        </div>
                                        <div className="text-xs text-gray-500">{trip.location}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-gray-400">{trip.balance || "+ 0 XP"}</div>
                                    <div className="text-xs text-gray-600 font-mono">{trip.time || trip.date}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-bold text-white mb-4">Your Tier Progress</h3>
                    <TierProgress />
                </div>
            </div>
        </div>
    );
}
