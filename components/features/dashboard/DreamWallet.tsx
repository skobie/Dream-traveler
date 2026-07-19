"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus, Wallet, TrendingUp } from "lucide-react";
import { ImpactToggle } from "@/components/features/impact/ImpactToggle";

export function DreamWallet() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Total Balance Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6 rounded-2xl relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Wallet className="w-24 h-24 text-gold" />
                    </div>

                    <div className="relative z-10 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Dream Balance</h3>
                            <span className="bg-green-500/10 text-green-400 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" /> +12% this mo.
                            </span>
                        </div>
                        <div className="text-4xl font-bold text-white">$2,450.00</div>
                        <p className="text-sm text-muted-foreground">Available for booking</p>

                        <div className="pt-4 flex gap-3">
                            <Button size="sm" variant="gold" className="w-full">
                                Top Up
                            </Button>
                        </div>
                    </div>
                </motion.div>

                {/* Next Trip Fund */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass border border-white/5 p-6 rounded-2xl"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-white font-medium">Tomorrowland 2026</h3>
                        <span className="text-gold text-sm font-bold">Goal: $3,500</span>
                    </div>

                    <div className="space-y-2 mb-6">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Progress</span>
                            <span>70%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-gold w-[70%]" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                            $180/mo contribution active
                        </p>
                    </div>

                    <Button variant="outline" size="sm" className="w-full border-white/10 text-white hover:bg-white/5 hover:text-gold">
                        Adjust Contribution
                    </Button>
                </motion.div>

                {/* Add New Goal */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="border border-dashed border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:bg-white/5 transition-colors cursor-pointer group"
                >
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Plus className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                        <h3 className="text-white font-medium">New Trip Goal</h3>
                        <p className="text-sm text-muted-foreground">Start saving for your next adventure</p>
                    </div>
                </motion.div>
            </div>

            {/* Transaction History / Recent Activity */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass p-6 rounded-2xl border border-white/5"
            >
                <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/[0.07] transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="p-2 rounded-full bg-gold/10 text-gold">
                                    <ArrowUpRight className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-white font-medium">Monthly Contribution</div>
                                    <div className="text-xs text-muted-foreground">Tomorrowland Fund • Oct 24</div>
                                </div>
                            </div>
                            <div className="text-white font-bold">+$180.00</div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Impact Toggle Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <ImpactToggle />
            </motion.div>
        </div>
    );
}
