"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const addons = [
    { id: 1, title: "Private Chef Dinner", cost: "$150/pp", votes: 4, myVote: "yes" },
    { id: 2, title: "VIP Festival Shuttle", cost: "$80/pp", votes: 2, myVote: null },
    { id: 3, title: "Sunset Yacht Cruise", cost: "$200/pp", votes: 5, myVote: "yes" },
];

export function AddOnSelector() {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest">Active Decisions</h3>
                <span className="text-xs text-cyan-400">2 Pending</span>
            </div>

            {addons.map((item) => (
                <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.02 }}
                    className="relative overflow-hidden p-4 rounded-xl bg-gradient-to-r from-midnight-light to-white/5 border border-white/5 group"
                >
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h4 className="text-white font-bold">{item.title}</h4>
                            <p className="text-gold text-xs font-mono">{item.cost}</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-400 bg-black/20 px-2 py-1 rounded">
                            {item.votes} / 8 Voted
                        </div>
                    </div>

                    {/* Voting Actions */}
                    <div className="flex gap-2 mt-3">
                        <Button
                            size="sm"
                            className={`flex-1 h-8 text-xs gap-1 ${item.myVote === "yes" ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50" : "bg-white/5 text-gray-400 hover:text-white"}`}
                        >
                            <Check className="w-3 h-3" /> Yes
                        </Button>
                        <Button
                            size="sm"
                            className={`flex-1 h-8 text-xs gap-1 ${item.myVote === "no" ? "bg-red-500/20 text-red-400 border border-red-500/50" : "bg-white/5 text-gray-400 hover:text-white"}`}
                        >
                            <X className="w-3 h-3" /> No
                        </Button>
                    </div>

                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 h-0.5 bg-cyan-400/50" style={{ width: `${(item.votes / 8) * 100}%` }} />
                </motion.div>
            ))}
        </div>
    );
}
