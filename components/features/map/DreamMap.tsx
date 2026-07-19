"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Sparkles, Navigation, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

type Pin = {
    id: number;
    x: number;
    y: number;
    title: string;
    type: "deal" | "event" | "hotel";
};

const pins: Pin[] = [
    { id: 1, x: 30, y: 40, title: "Hidden Waterfall Villa", type: "deal" },
    { id: 2, x: 55, y: 25, title: "Tomorrowland Main Stage", type: "event" },
    { id: 3, x: 65, y: 60, title: "Eco-Resort Zone", type: "hotel" },
];

export function DreamMap() {
    const [selectedPin, setSelectedPin] = useState<Pin | null>(null);

    return (
        <div className="relative w-full h-[80vh] bg-midnight overflow-hidden rounded-3xl border border-white/10 group">
            {/* Map Background Placeholder */}
            <div
                className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Map Grid Overlay */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />

            {/* Pins */}
            {pins.map((pin) => (
                <button
                    key={pin.id}
                    onClick={() => setSelectedPin(pin)}
                    className="absolute z-10 group/pin"
                    style={{ top: `${pin.y}%`, left: `${pin.x}%` }}
                >
                    <div className="relative flex items-center justify-center">
                        {/* Pulse Effect */}
                        <div className="absolute w-12 h-12 bg-gold/20 rounded-full animate-ping" />
                        <div className="relative z-10 w-8 h-8 bg-gold rounded-full flex items-center justify-center text-midnight shadow-[0_0_20px_rgba(212,175,55,0.6)] group-hover/pin:scale-110 transition-transform">
                            {pin.type === "deal" && <Sparkles className="w-4 h-4" />}
                            {pin.type === "event" && <Sparkles className="w-4 h-4" />}
                            {pin.type === "hotel" && <MapPin className="w-4 h-4" />}
                        </div>

                        {/* Label on Hover */}
                        <div className="absolute left-10 opacity-0 group-hover/pin:opacity-100 transition-opacity bg-black/80 text-white text-xs px-2 py-1 rounded backdrop-blur-md whitespace-nowrap">
                            {pin.title}
                        </div>
                    </div>
                </button>
            ))}

            {/* Selected Pin Modal */}
            <AnimatePresence>
                {selectedPin && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="absolute bottom-8 left-8 right-8 md:right-auto md:w-96 glass-card p-6 rounded-2xl z-20"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-white">{selectedPin.title}</h3>
                                <p className="text-sm text-gold capitalize">{selectedPin.type}</p>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); setSelectedPin(null); }}
                                className="text-gray-400 hover:text-white"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <p className="text-sm text-muted-foreground mb-6">
                            Exclusive rate found via Dream Traveler. 50% less than public booking sites.
                        </p>

                        <div className="flex gap-3">
                            <Button size="sm" variant="gold" className="w-full">
                                View Details
                            </Button>
                            <Button size="sm" variant="ghost" className="w-full">
                                <Navigation className="w-4 h-4 mr-2" /> Navigate
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Map Controls */}
            <div className="absolute top-8 right-8 flex flex-col gap-2">
                <Button variant="outline" size="icon" className="bg-black/50 border-white/10 text-white">
                    <Navigation className="w-4 h-4" />
                </Button>
                {/* Zoom controls could go here */}
            </div>
        </div>
    );
}
