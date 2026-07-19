"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import * as THREE from "three"; // Import Three.js
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, MapPin, Calendar, Camera, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Dynamically import Globe to avoid SSR issues with window/canvas
const Globe = dynamic(() => import("react-globe.gl"), {
    ssr: false,
    loading: () => (
        <div className="flex items-center justify-center h-full text-cyan-400">
            <Loader2 className="w-8 h-8 animate-spin" />
        </div>
    ),
});

type LocationData = {
    lat: number;
    lng: number;
    address?: string;
    loading: boolean;
};

type Trip = {
    id: number;
    title: string;
    location: string;
    lat: number;
    lng: number;
    date: string;
    image: string;
    stats: string;
};

const pastTrips: Trip[] = [
    {
        id: 1,
        title: "Tokyo Tech Trek",
        location: "Tokyo, Japan",
        lat: 35.6762,
        lng: 139.6503,
        date: "Nov 2029",
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1000&auto=format&fit=crop",
        stats: "+2,400 XP"
    },
    {
        id: 2,
        title: "Parisian Getaway",
        location: "Paris, France",
        lat: 48.8566,
        lng: 2.3522,
        date: "Aug 2028",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop",
        stats: "+1,200 XP"
    },
    {
        id: 3,
        title: "Cabo Relax",
        location: "Cabo San Lucas, Mexico",
        lat: 22.8905,
        lng: -109.9167,
        date: "Jan 2030",
        image: "https://images.unsplash.com/photo-1544526226-d4568090ebf8?q=80&w=1000&auto=format&fit=crop",
        stats: "+800 XP"
    }
];

export function GlobeViz() {
    const [location, setLocation] = useState<LocationData | null>(null);
    const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
    const globeRef = useRef<any>(null);

    const handleGlobeReady = () => {
        if (!globeRef.current) return;

        const globe = globeRef.current;

        // Auto-rotation
        if (globe.controls) {
            globe.controls().autoRotate = true;
            globe.controls().autoRotateSpeed = 0.5;
        }

        // --- REALISM UPGRADES ---

        // Safety check for globeMaterial method
        // Some versions might expose it differently or it might be not ready.
        if (typeof globe.globeMaterial === 'function') {
            const globeMaterial = globe.globeMaterial();
            globeMaterial.bumpScale = 10;

            new THREE.TextureLoader().load('https://unpkg.com/three-globe/example/img/earth-water.png', (texture: THREE.Texture) => {
                globeMaterial.specularMap = texture;
                globeMaterial.specular = new THREE.Color('grey');
                globeMaterial.shininess = 15;
            });
        }

        // 2. Cloud Layer
        const CLOUDS_IMG_URL = 'https://unpkg.com/three-globe/example/img/clouds.png';
        const CLOUDS_ALT = 0.004;
        const CLOUDS_ROTATION_SPEED = -0.006; // deg/frame

        new THREE.TextureLoader().load(CLOUDS_IMG_URL, (cloudsTexture: THREE.Texture) => {
            const cloudsGeometry = new THREE.SphereGeometry(globe.getGlobeRadius() * (1 + CLOUDS_ALT), 75, 75);
            const cloudsMaterial = new THREE.MeshPhongMaterial({ map: cloudsTexture, transparent: true });
            const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);

            // Add clouds to the globe scene
            if (globe.scene) {
                globe.scene().add(clouds);

                // Animate Clouds
                (function rotateClouds() {
                    clouds.rotation.y += CLOUDS_ROTATION_SPEED * Math.PI / 180;
                    requestAnimationFrame(rotateClouds);
                })();
            }
        });
    };

    // We remove the useEffect logic as it is now in handleGlobeReady

    const handleGlobeClick = async ({ lat, lng }: { lat: number; lng: number }) => {
        // If a trip is already selected, unselect it.
        if (selectedTrip) {
            setSelectedTrip(null);
            // Optionally decide if we want to show location for where we just clicked immediately or just reset.
            // Let's just reset to keep it clean.
            return;
        }

        setLocation({ lat, lng, loading: true });

        try {
            // Reverse Geocoding using OpenStreetMap Nominatim API
            // Note: Nominatim is free but has usage limits. For production, consider a paid service or caching.
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
            );
            const data = await response.json();

            setLocation({
                lat,
                lng,
                address: data.display_name || "Unknown Location",
                loading: false,
            });
        } catch (error) {
            console.error("Failed to fetch location:", error);
            setLocation({
                lat,
                lng,
                address: "Could not identify location",
                loading: false,
            });
        }
    };

    const handlePointClick = (point: object) => {
        const trip = point as Trip;
        setSelectedTrip(trip);
        setLocation(null); // Clear generic location if any

        // Point the camera to the trip
        if (globeRef.current) {
            globeRef.current.pointOfView({ lat: trip.lat, lng: trip.lng, altitude: 1.5 }, 1000);
        }
    };

    // Memoize the globe component to prevent unnecessary re-renders
    const globeComponent = useMemo(() => (
        <Globe
            ref={globeRef}
            onGlobeReady={handleGlobeReady}
            globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png"
            backgroundImageUrl="https://unpkg.com/three-globe/example/img/night-sky.png"
            backgroundColor="rgba(0,0,0,0)"
            width={400}
            height={400}
            onGlobeClick={handleGlobeClick}
            atmosphereColor="lightskyblue"
            atmosphereAltitude={0.2}

            // Trip Data (Points)
            pointsData={pastTrips}
            pointLat="lat"
            pointLng="lng"
            pointColor={() => "#fde047"} // Gold
            pointAltitude={0.02}
            pointRadius={0.5} // Visible size
            onPointClick={handlePointClick}

            // Trip Data (Rings/Ripples)
            ringsData={pastTrips}
            ringLat="lat"
            ringLng="lng"
            ringColor={() => "#fde047"}
            ringMaxRadius={3}
            ringPropagationSpeed={2}
            ringRepeatPeriod={800}

            // Labels for Trips
            labelsData={pastTrips}
            labelLat="lat"
            labelLng="lng"
            labelText="title"
            labelSize={1.5}
            labelDotRadius={0.5}
            labelColor={() => "white"}
            labelResolution={2} // Better text quality
        />
    ), []);

    return (
        <div className="relative w-full h-[400px] rounded-full overflow-hidden flex items-center justify-center group cursor-crosshair">
            {/* 3D Globe */}
            <div className="absolute inset-0 flex items-center justify-center">
                {globeComponent}
            </div>

            {/* Grid Overlay for aesthetic */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 rounded-full mix-blend-overlay pointer-events-none" />

            {/* Location Popup (Generic Click) */}
            <AnimatePresence>
                {location && !selectedTrip && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute bottom-8 glass-card p-4 rounded-xl max-w-[80%] z-20 pointer-events-none"
                    >
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-sky-500/20 rounded-full text-sky-400">
                                {location.loading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <MapPin className="w-4 h-4" />
                                )}
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-sky-200 uppercase tracking-wider mb-1">
                                    Selected Location
                                </h4>
                                <p className="text-sm text-white font-medium leading-snug line-clamp-2">
                                    {location.loading ? "Identifying..." : location.address}
                                </p>
                                <div className="text-[10px] text-sky-400/60 font-mono mt-1">
                                    {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Trip Details Card (Selected Trip) */}
            <AnimatePresence>
                {selectedTrip && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="absolute bottom-4 left-4 right-4 z-30 pointer-events-auto"
                    >
                        <div className="glass-card rounded-2xl p-4 flex gap-4 items-center relative overflow-hidden group/card">
                            {/* Background Blur Image hint */}
                            <div className="absolute inset-0">
                                <img src={selectedTrip.image} className="w-full h-full object-cover opacity-10 blur-xl" />
                            </div>

                            {/* Close Button */}
                            <button
                                onClick={(e) => { e.stopPropagation(); setSelectedTrip(null); }}
                                className="absolute top-2 right-2 p-1 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors z-10"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            {/* Trip Image */}
                            <div className="w-20 h-20 rounded-xl overflow-hidden shadow-lg shrink-0 border border-white/10 z-10 relative">
                                <img src={selectedTrip.image} className="w-full h-full object-cover" />
                            </div>

                            {/* Info */}
                            <div className="flex-1 relative z-10">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="text-white font-bold text-lg">{selectedTrip.title}</h3>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold/20 text-gold border border-gold/20">
                                        {selectedTrip.stats}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-sky-200 mb-2">
                                    <MapPin className="w-3 h-3" />
                                    {selectedTrip.location}
                                </div>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> {selectedTrip.date}
                                    </span>
                                    <span className="flex items-center gap-1 hover:text-sky-300 cursor-pointer transition-colors">
                                        <Camera className="w-3 h-3" /> View Photos
                                    </span>
                                </div>
                            </div>

                            {/* Action */}
                            <Button size="icon" variant="ghost" className="shrink-0 hover:bg-gold/10 hover:text-gold z-10">
                                <MapPin className="w-5 h-5" />
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
