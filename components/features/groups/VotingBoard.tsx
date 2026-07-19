"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface Option {
    id: string;
    title: string;
    description: string;
    price: string;
    votes: number;
    image: string;
}

const initialOptions: Option[] = [
    {
        id: "1",
        title: "Le Meridien Beach Plaza",
        description: "Private beach access, 5-star luxury.",
        price: "$450/night",
        votes: 3,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop",
    },
    {
        id: "2",
        title: "Airbnb Villa - Monte Carlo",
        description: "Entire home with infinity pool, sleeps 8.",
        price: "$1,200/night (Total)",
        votes: 5,
        image: "https://images.unsplash.com/photo-1613490493576-2f50331579aa?q=80&w=1000&auto=format&fit=crop",
    },
];

export function VotingBoard() {
    const [options, setOptions] = useState<Option[]>(initialOptions);

    const handleVote = (id: string) => {
        setOptions((prev) =>
            prev.map((opt) =>
                opt.id === id ? { ...opt, votes: opt.votes + 1 } : opt
            )
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Accommodation Vote</h3>
                <span className="text-sm text-muted-foreground">8/8 Voted • Consensus Reached</span>
            </div>

            <div className="grid gap-4">
                {options.map((option) => (
                    <motion.div
                        key={option.id}
                        layout
                        className={cn(
                            "relative overflow-hidden rounded-xl border p-4 flex gap-4 transition-colors",
                            option.votes >= 5
                                ? "bg-gold/10 border-gold/50"
                                : "bg-white/5 border-white/10"
                        )}
                    >
                        {/* Image */}
                        <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                            <img src={option.image} alt={option.title} className="w-full h-full object-cover" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 flex flex-col justify-center">
                            <h4 className="text-white font-bold">{option.title}</h4>
                            <p className="text-sm text-gray-400">{option.description}</p>
                            <p className="text-sm text-gold mt-1">{option.price}</p>
                        </div>

                        {/* Voting Mechanism */}
                        <div className="flex flex-col items-center justify-center gap-2 border-l border-white/10 pl-4">
                            <button
                                onClick={() => handleVote(option.id)}
                                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            >
                                <ThumbsUp className="w-5 h-5" />
                            </button>
                            <span className="text-lg font-bold text-white">{option.votes}</span>
                            <div className="flex -space-x-2">
                                {[...Array(Math.min(option.votes, 3))].map((_, i) => (
                                    <div key={i} className="w-6 h-6 rounded-full bg-gray-700 border border-black flex items-center justify-center text-[10px] text-white">
                                        <User className="w-3 h-3" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Progress Bar Background */}
                        <div
                            className="absolute bottom-0 left-0 h-1 bg-gold transition-all duration-500"
                            style={{ width: `${(option.votes / 8) * 100}%` }}
                        />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
