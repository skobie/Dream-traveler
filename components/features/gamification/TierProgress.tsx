"use client";

import { motion } from "framer-motion";
import { Diamond } from "lucide-react";

export function TierProgress() {
    const progress = 75; // Mock progress

    return (
        <div className="bg-midnight-light/50 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest">Rewards Earned</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-2xl font-bold text-white">12</span>
                        <span className="text-sm text-muted-foreground">Hidden Gems</span>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-xs text-muted-foreground">Total Trips</div>
                    <div className="text-xl font-bold text-cyan-400">15,000 km</div>
                </div>
            </div>

            <div className="relative pt-4">
                <div className="flex justify-between text-xs text-gray-400 mb-2 font-medium">
                    <span>Gold Tier</span>
                    <span className="text-white">Platinum Tier</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-gold to-cyan-400"
                    />
                </div>
                <div className="mt-2 text-right text-xs text-cyan-400">
                    1,250 points to upgrade
                </div>
            </div>
        </div>
    );
}
