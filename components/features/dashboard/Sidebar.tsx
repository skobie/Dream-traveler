"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Compass, CreditCard, Users, Settings, LogOut, Sparkles, MapPin, MessageCircle, X } from "lucide-react";

const navItems = [
    { name: "Plan", href: "/dashboard", icon: Compass },
    { name: "Map", href: "/dashboard/map", icon: MapPin },
    { name: "Events", href: "/dashboard/gems", icon: Sparkles },
    { name: "Chat", href: "/dashboard/chat", icon: MessageCircle },
    { name: "My Wallet", href: "/dashboard/wallet", icon: CreditCard },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter(); // Import useRouter

    const handleSignOut = () => {
        router.push("/");
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] md:hidden" 
                    onClick={onClose}
                />
            )}
            
            <aside className={cn(
                "fixed left-0 top-0 h-full w-64 glass-panel-3d flex flex-col z-[100] transition-transform duration-300 ease-in-out md:translate-x-0",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-violet-400">
                            <Sparkles className="w-6 h-6" />
                            <h1 className="text-xl font-bold tracking-tight text-white">Dream Traveler</h1>
                        </div>
                        {/* Mobile Close Button */}
                        <button 
                            onClick={onClose}
                            className="md:hidden text-gray-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <nav className="space-y-2">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => {
                                        if (onClose) onClose();
                                    }}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                                        isActive
                                            ? "bg-violet-400/10 text-violet-400 border border-violet-400/20 shadow-[0_0_15px_rgba(167,139,250,0.3)]"
                                            : "text-muted-foreground hover:text-white hover:bg-white/5 hover:shadow-[0_0_15px_rgba(167,139,250,0.4)] hover:border-violet-400/30 hover:border"
                                    )}
                                >
                                    <item.icon className="w-5 h-5" />
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="mt-auto p-8 border-t border-white/5">
                    <button
                        onClick={handleSignOut}
                        className="flex items-center gap-3 text-muted-foreground hover:text-red-400 transition-colors w-full px-4 py-2"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
