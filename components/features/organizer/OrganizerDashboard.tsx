"use client";

import { motion } from "framer-motion";
import { Play, Plus, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { GroupDetailsPanel } from "./GroupDetailsPanel";
import { DashboardHeader } from "@/components/features/dashboard/DashboardHeader";
import { RadialHub } from "@/components/features/gamification/RadialHub";
import { useAuth } from "@/hooks/useAuth";
import { Trip } from "@/types/trip";

export function OrganizerDashboard() {
  const [selectedGroup, setSelectedGroup] = useState<Trip | null>(null);
  
  // Real Trip Data State (from old dashboard)
  const [trips, setTrips] = useState<Trip[]>([]);
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const hasLoadedFresh = useRef(false);
  
  const { user, isLoading } = useAuth();
  
  const getCacheKey = (key: string) => (user?.id ? `${key}_${user.id}` : null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Fetch Trips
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
          
          if (loadedTrips.length > 0) {
              setActiveTrip(loadedTrips[0]);
          }
        }
      } catch (error) {
        console.error("Failed to load trips", error);
      }
    };

    if (isHydrated) {
      loadTrips();
    }
  }, [isHydrated, user?.id]);

  const handleCreateTrip = async (newTripData: Trip) => {
      // Opt. Update
      const tempTrip = { ...newTripData, id: "temp-" + Date.now() };
      setTrips(prev => [tempTrip, ...prev]);
      setActiveTrip(tempTrip);
  };

  const handleSelectTrip = (trip: Trip) => {
      setActiveTrip(trip);
  };

  if (selectedGroup) {
    return <GroupDetailsPanel onBack={() => setSelectedGroup(null)} group={selectedGroup} />;
  }

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-200 p-6 md:p-12 font-sans overflow-x-hidden relative">
        <div className="absolute inset-0 bg-[url('/images/sequence background/ezgif-frame-001.jpg')] bg-cover bg-center opacity-10 pointer-events-none" />
      
      {/* Header with real user profile support */}
      <div className="relative z-10 mb-8">
          <DashboardHeader />
      </div>

      {/* Hero / Organize Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden mb-16 border border-white/10 group z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-blue-900/40" />
        <div 
          className="absolute inset-0 opacity-50 mix-blend-overlay"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3 bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-full text-white font-semibold shadow-2xl hover:bg-white/20 transition-all"
            onClick={() => activeTrip && setSelectedGroup(activeTrip)}
          >
            <Play className="w-5 h-5 fill-current" />
            <span>ORGANIZE {activeTrip?.title}</span>
          </motion.button>
        </div>
      </motion.section>

      {/* Trips Section */}
      <section className="mb-20 relative z-10">
        <div className="flex items-center justify-center mb-10">
          <div className="relative">
            <h2 className="text-3xl font-light tracking-widest uppercase text-white">My Trips</h2>
            <svg className="absolute -bottom-3 left-0 w-full h-3 text-blue-500/50" viewBox="0 0 100 12" preserveAspectRatio="none">
              <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {isLoading && (
                <div className="col-span-full flex justify-center py-12">
                    <Loader2 className="w-8 h-8 text-violet-400 animate-spin" />
                </div>
            )}
            
            {trips.map((trip) => (
                <div
                    key={trip.id}
                    onClick={() => handleSelectTrip(trip)}
                    className={`flex items-center p-4 rounded-2xl border transition-all cursor-pointer group backdrop-blur-sm ${
                        activeTrip?.id === trip.id
                        ? "bg-violet-500/20 border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                >
                    <div className="w-16 h-16 rounded-xl overflow-hidden mr-4 border border-white/10">
                        <img src={trip.img || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-white group-hover:text-violet-300 transition-colors">{trip.title}</h4>
                        <p className="text-sm text-gray-400">{trip.location}</p>
                    </div>
                </div>
            ))}
            
            <button className="flex items-center p-4 rounded-2xl border border-dashed border-white/20 bg-white/5 hover:bg-white/10 transition-all cursor-pointer text-slate-300 group justify-center h-[98px]">
                <Plus className="w-6 h-6 mr-2 group-hover:text-violet-400 transition-colors" />
                <span className="font-medium group-hover:text-white transition-colors">Create Trip</span>
            </button>
        </div>
      </section>

      {/* My Group / Mind Map Section (Using RadialHub) */}
      <section className="relative rounded-3xl bg-white/5 border border-white/10 p-4 md:p-10 overflow-hidden z-10 backdrop-blur-md">
        <h3 className="text-2xl font-light tracking-wide mb-8 text-center text-white">IMAGE MY GROUP</h3>
        
        <div className="relative min-h-[400px] flex items-center justify-center">
            {/* The RadialHub represents the mind-map of the trip */}
            <RadialHub
                activeTrip={activeTrip}
                trips={trips}
                onCreateTrip={handleCreateTrip}
                onSelectTrip={(trip) => {
                    handleSelectTrip(trip);
                    setSelectedGroup(trip); // Go directly to bucket on map click
                }}
            />
        </div>
      </section>
    </div>
  );
}
