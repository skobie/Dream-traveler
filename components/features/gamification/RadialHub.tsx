"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, FolderOpen, Info } from "lucide-react";
import { useState, useRef, useEffect, useMemo, useCallback, memo } from "react";
import { TripSelectionModal } from "@/components/features/dashboard/TripSelectionModal";
import { TripDetailsPanel } from "@/components/features/gamification/TripDetailsPanel";
import { Trip } from "@/types/trip";

interface Friend {
    id: string;
    name: string;
    avatar: string;
    status: "active" | "pending";
}

const MOCK_FRIENDS: Friend[] = [
    { id: "1", name: "Sarah", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop", status: "active" },
    { id: "2", name: "Mike", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop", status: "active" },
    { id: "3", name: "Jessica", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop", status: "pending" },
    { id: "4", name: "David", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop", status: "active" },
    { id: "5", name: "Emma", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop", status: "active" },
];

interface RadialHubProps {
    activeTrip?: Trip | null;
    trips?: Trip[];
    onCreateTrip?: (trip: Trip) => void;
    onSelectTrip?: (trip: Trip) => void;
}

function RadialHubComponent({ activeTrip, trips, onCreateTrip, onSelectTrip }: RadialHubProps) {
    const [hovered, setHovered] = useState<string | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showTripDetails, setShowTripDetails] = useState(false);
    const [modalConfig, setModalConfig] = useState<{ open: boolean; mode: "create" | "select" }>({
        open: false,
        mode: "create"
    });

    // Close menu when clicking outside
    const menuRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleOptionSelect = (mode: "create" | "select") => {
        setModalConfig({ open: true, mode });
        setIsMenuOpen(false);
    };

    const handleDetailsClick = () => {
        setShowTripDetails(true);
        setIsMenuOpen(false);
    };

    const RADIUS = 180;

    // Preload active trip image for smooth rendering
    useEffect(() => {
        if (activeTrip?.img) {
            const img = new Image();
            img.src = activeTrip.img;
        }
    }, [activeTrip?.img]);

    // Memoize friend node calculations to prevent recalculation on every render
    const friendNodes = useMemo(() => {
        const DISPLAY_FRIENDS = activeTrip
            ? MOCK_FRIENDS.filter(f => activeTrip.invitedFriends.includes(f.id))
            : MOCK_FRIENDS.slice(0, 3);

        return DISPLAY_FRIENDS.map((friend, index) => {
            const count = DISPLAY_FRIENDS.length;
            const angleDeg = (360 / count) * index - 90;
            const angleRad = (angleDeg * Math.PI) / 180;
            const x = RADIUS * Math.cos(angleRad);
            const y = RADIUS * Math.sin(angleRad);

            return {
                ...friend,
                angle: angleDeg,
                x,
                y
            };
        });
    }, [activeTrip?.invitedFriends]);

    // Memoize event handlers to prevent recreation on every render
    const handleFriendMouseEnter = useCallback((friendId: string) => {
        setHovered(friendId);
    }, []);

    const handleFriendMouseLeave = useCallback(() => {
        setHovered(null);
    }, []);

    return (
        <div className="relative w-[500px] h-[500px] flex items-center justify-center z-10">
            {/* Central Rings */}
            <div className="absolute inset-0 border border-violet-500/20 rounded-full scale-100 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-0 border border-violet-500/10 rounded-full scale-75" />
            <div className="absolute inset-0 border border-violet-500/30 rounded-full scale-50" />

            {/* Center Button Area */}
            <div className="relative z-30" ref={menuRef}>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="relative z-20 w-32 h-32 rounded-full bg-midnight border-2 border-violet-400 shadow-[0_0_30px_rgba(167,139,250,0.4)] flex flex-col items-center justify-center gap-1 group overflow-hidden cursor-pointer"
                >
                    {activeTrip ? (
                        <>
                            {/* Trip Image Background */}
                            <img
                                src={activeTrip.img || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"}
                                alt={activeTrip.title}
                                className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ${isMenuOpen ? 'scale-110 blur-sm brightness-50' : 'group-hover:scale-110 group-hover:brightness-75 brightness-90'}`}
                            />

                            {/* Overlay Content */}
                            <div className="relative z-10 flex flex-col items-center justify-center text-center px-1">
                                {isMenuOpen ? (
                                    <>
                                        <div className="text-xs font-bold text-violet-400 tracking-widest">CLOSE</div>
                                        <div className="text-xl font-bold text-white tracking-tighter">MENU</div>
                                    </>
                                ) : (
                                    <>
                                        <div className="text-[10px] font-bold text-violet-400 uppercase tracking-wider mb-0.5">Current Trip</div>
                                        <div className="text-sm font-bold text-white leading-tight drop-shadow-md">
                                            {activeTrip.title}
                                        </div>
                                    </>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="text-xs font-bold text-violet-400 tracking-widest group-hover:text-white transition-colors">
                                {isMenuOpen ? "CLOSE" : "START"}
                            </div>
                            <div className="text-xl font-bold text-white tracking-tighter">
                                {isMenuOpen ? "MENU" : "TRIP"}
                            </div>
                        </>
                    )}

                    {/* Ripple effect overlay */}
                    {isMenuOpen && (
                        <motion.div
                            layoutId="menu-bg"
                            className="absolute inset-0 bg-violet-900/30"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        />
                    )}
                </motion.button>

                {/* Pop-out Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <>
                            {/* Details Option - Top */}
                            {activeTrip && (
                                <motion.button
                                    initial={{ opacity: 0, y: 50, x: "-50%", scale: 0.5 }}
                                    animate={{ opacity: 1, y: -140, x: "-50%", scale: 1 }}
                                    exit={{ opacity: 0, y: 50, x: "-50%", scale: 0.5 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
                                    onClick={handleDetailsClick}
                                    className="absolute top-1/2 left-1/2 -ml-8 w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 border border-white/20 shadow-lg flex flex-col items-center justify-center z-10 hover:scale-110 transition-transform"
                                    title="Trip Details"
                                >
                                    <Info className="w-6 h-6 text-white mb-1" />
                                    <span className="text-[10px] font-bold text-white/90">DETAILS</span>
                                </motion.button>
                            )}

                            {/* New Trip Option - Left */}
                            <motion.button
                                initial={{ opacity: 0, x: -50, y: "-50%", scale: 0.5 }}
                                animate={{ opacity: 1, x: -140, y: "-50%", scale: 1 }}
                                exit={{ opacity: 0, x: -50, y: "-50%", scale: 0.5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
                                onClick={() => handleOptionSelect("create")}
                                className="absolute top-1/2 left-1/2 -ml-8 w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 border border-white/20 shadow-lg flex flex-col items-center justify-center z-10 hover:scale-110 transition-transform"
                                title="New Trip"
                            >
                                <Plus className="w-6 h-6 text-white mb-1" />
                                <span className="text-[10px] font-bold text-white/90">NEW</span>
                            </motion.button>

                            {/* Select Trip Option - Right */}
                            <motion.button
                                initial={{ opacity: 0, x: 50, y: "-50%", scale: 0.5 }}
                                animate={{ opacity: 1, x: 140, y: "-50%", scale: 1 }}
                                exit={{ opacity: 0, x: 50, y: "-50%", scale: 0.5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 25, mass: 0.8 }}
                                onClick={() => handleOptionSelect("select")}
                                className="absolute top-1/2 left-1/2 -ml-8 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 border border-white/20 shadow-lg flex flex-col items-center justify-center z-10 hover:scale-110 transition-transform"
                                title="Select Existing"
                            >
                                <FolderOpen className="w-6 h-6 text-white mb-1" />
                                <span className="text-[10px] font-bold text-white/90">OPEN</span>
                            </motion.button>
                        </>
                    )}
                </AnimatePresence>
            </div>

            {/* Orbiting Friend Nodes */}
            {friendNodes.map((friend) => (
                <div
                    key={friend.id}
                    className={`absolute flex flex-col items-center text-center cursor-pointer transition-all duration-300 z-40 ${isMenuOpen ? "opacity-30 blur-[2px]" : "opacity-100"}`}
                    style={{
                        left: '50%',
                        top: '50%',
                        transform: `translate(${friend.x}px, ${friend.y}px) translate(-24px, -30px)`,
                    }}
                    onMouseEnter={() => handleFriendMouseEnter(friend.id)}
                    onMouseLeave={handleFriendMouseLeave}
                >
                    {/* Avatar Circle */}
                    <div className={`relative w-12 h-12 rounded-full p-[2px] mb-2 ${friend.status === 'active' ? 'bg-violet-400 shadow-[0_0_15px_rgba(167,139,250,0.5)]' : 'bg-white/20'
                        }`}>
                        <img
                            src={friend.avatar}
                            alt={friend.name}
                            className="w-full h-full rounded-full object-cover border-2 border-midnight"
                        />
                        {/* Status Indicator */}
                        <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-midnight ${friend.status === 'active' ? 'bg-green-400' : 'bg-yellow-400'
                            }`} />
                    </div>

                    <h4 className="text-xs font-bold text-white shadow-black drop-shadow-md bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm whitespace-nowrap">
                        {friend.name}
                    </h4>

                    {/* Connector Line - Now calculated from center */}
                    <div className="absolute top-6 left-1/2 h-[1px] bg-gradient-to-l from-violet-500/30 to-transparent -z-10 origin-right"
                        style={{
                            width: `${RADIUS}px`,
                            transform: `rotate(${friend.angle + 180}deg)`,
                            // Position line starting from avatar center pointing inwards
                            right: '50%',
                            transformOrigin: '100% 50%' // Rotate from the right end (which touches avatar)
                        }}
                    />
                </div>
            ))}

            <TripSelectionModal
                isOpen={modalConfig.open}
                onClose={() => setModalConfig({ ...modalConfig, open: false })}
                mode={modalConfig.mode}
                trips={trips}
                onCreateTrip={onCreateTrip}
                onSelectTrip={onSelectTrip}
            />

            {/* Trip Details Panel */}
            {activeTrip && (
                <TripDetailsPanel
                    trip={activeTrip}
                    isOpen={showTripDetails}
                    onClose={() => setShowTripDetails(false)}
                />
            )}
        </div>
    );
}

// Wrap component in React.memo for performance optimization
export const RadialHub = memo(RadialHubComponent, (prevProps, nextProps) => {
    // Return true if props are equal (skip re-render)
    return (
        prevProps.activeTrip?.id === nextProps.activeTrip?.id &&
        prevProps.trips?.length === nextProps.trips?.length
    );
});
