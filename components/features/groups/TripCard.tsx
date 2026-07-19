"use client";

import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface TripCardProps {
    id: string;
    title: string;
    location: string;
    date: string;
    members: number;
    image: string;
    status: "planning" | "booked" | "past";
}

export function TripCard({ id, title, location, date, members, image, status }: TripCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-midnight-light"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent z-10" />
                <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            </div>

            <div className="relative z-20 p-6 flex flex-col h-[300px] justify-end space-y-3">
                {status === "planning" && (
                    <span className="absolute top-4 right-4 bg-gold text-midnight text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Planning Phase
                    </span>
                )}

                <div>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-gold transition-colors">{title}</h3>
                    <p className="text-gray-300 flex items-center gap-1.5 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                        {location}
                    </p>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" />
                        <span>{members} Travelers</span>
                    </div>
                </div>

                <div className="pt-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <Link href={`/dashboard/groups/${id}`}>
                        <Button className="w-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10">
                            View Dashboard <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
