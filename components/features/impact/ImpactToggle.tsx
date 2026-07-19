"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TreePine, Waves, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

type ImpactType = "ocean" | "forest" | "community";

export function ImpactToggle() {
    const [selected, setSelected] = useState<ImpactType>("ocean");

    const options = [
        { id: "ocean", label: "Ocean Cleanup", icon: Waves, color: "text-blue-400" },
        { id: "forest", label: "Reforestation", icon: TreePine, color: "text-green-400" },
        { id: "community", label: "Local Community", icon: Heart, color: "text-red-400" },
    ];

    return (
        <div className="bg-midnight-light border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-white font-bold text-lg">Your Impact</h3>
                <span className="text-xs text-brand-gold bg-gold/10 px-2 py-1 rounded border border-gold/20">
                    5% of trip cost
                </span>
            </div>

            <p className="text-sm text-muted-foreground">
                Choose where your "Dream Fund" contribution makes a difference this month.
            </p>

            <div className="grid grid-cols-3 gap-3">
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        onClick={() => setSelected(opt.id as ImpactType)}
                        className={cn(
                            "relative flex flex-col items-center gap-3 p-4 rounded-xl border transition-all",
                            selected === opt.id
                                ? "bg-white/10 border-gold/50"
                                : "bg-white/5 border-transparent hover:bg-white/[0.07]"
                        )}
                    >
                        <div className={cn("p-2 rounded-full bg-white/5", selected === opt.id && "bg-gold/20")}>
                            <opt.icon className={cn("w-6 h-6", opt.color)} />
                        </div>
                        <span className={cn("text-xs font-medium text-center", selected === opt.id ? "text-white" : "text-gray-400")}>
                            {opt.label}
                        </span>

                        {selected === opt.id && (
                            <motion.div
                                layoutId="active-ring"
                                className="absolute inset-0 border-2 border-gold rounded-xl pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
