"use client";

import { useRef, useEffect } from "react";
import { Sidebar } from "@/components/features/dashboard/Sidebar";
import { ProfileModal } from "@/components/features/dashboard/ProfileModal";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { User, Settings, LogOut, Menu } from "lucide-react";
import { useAuthContext } from "@/contexts/AuthProvider";

import { ScrollSequence } from "@/components/ui/ScrollSequence";
import { Footer } from "@/components/features/dashboard/Footer";
import { AnimatedText } from "@/components/ui/AnimatedText";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const { user, logout, updateUser, isLoading } = useAuthContext();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const mainRef = useRef<HTMLElement>(null); // Ref for the scrolling container

    // Dynamic Title Logic
    const getPageTitle = (path: string) => {
        if (path === '/dashboard') return 'Dashboard';
        if (path.includes('/profile')) return 'Profile';
        if (path.includes('/map')) return 'World Map';
        if (path.includes('/gems')) return 'Hidden Gems';
        if (path.includes('/chat')) return 'AI Companion';
        if (path.includes('/wallet')) return 'Dream Wallet';
        return 'Dashboard';
    };

    const pageTitle = getPageTitle(pathname);

    // Derive profile from auth user - don't use fallbacks while loading
    const userProfile = {
        name: user?.name || "",
        bio: user?.bio || "",
        initial: user?.name ? user.name.charAt(0).toUpperCase() : ""
    };

    const handleSaveProfile = (updatedData: { name: string; bio: string }) => {
        updateUser(updatedData);
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSignOut = () => {
        logout();
        router.push("/");
    };

    return (
        <div className="min-h-screen relative overflow-hidden font-sans">
            {/* Background Scroll Sequence */}
            {/* Assumes 50 frames, adjust as needed based on actual file count */}
            <ScrollSequence
                frameCount={120}
                path="/images/sequence background"
                filenamePrefix="ezgif-frame-"
                extension="jpg"
                className=""
                containerRef={mainRef}
            />

            <div className="flex relative z-10">
                <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
                <main ref={mainRef} className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto h-screen">
                    <div className="max-w-6xl mx-auto space-y-8 flex flex-col min-h-full">

                        {/* Title Section (Transparent to show background) */}
                        <div className="relative mb-8 pt-4">
                            {/* Animated Title with Gradient */}
                            <AnimatedText
                                key={pathname} // Re-animate on path change
                                text={pageTitle}
                                className="text-4xl md:text-5xl font-black relative z-10 drop-shadow-lg tracking-tight"
                                gradientClass="bg-gradient-to-r from-white via-violet-200 to-violet-400"
                            />
                            <div className="h-1 w-24 bg-gradient-to-r from-violet-500 to-transparent mt-2 rounded-full" />
                        </div>

                        {/* Header (Glass) */}
                        <header className="flex items-center justify-between mb-8 relative z-50 glass p-4 rounded-2xl border border-white/10 shadow-lg">
                            {isLoading ? (
                                // Loading skeleton
                                <>
                                    <div className="flex items-center gap-4">
                                        <div className="h-7 w-48 bg-white/10 rounded animate-pulse mb-2" />
                                        <div className="h-4 w-64 bg-white/5 rounded animate-pulse" />
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-400/50 animate-pulse" />
                                </>
                            ) : (
                                <>
                                    <div className="flex items-center gap-4">
                                        <button 
                                            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
                                            onClick={() => setIsMobileMenuOpen(true)}
                                        >
                                            <Menu className="w-6 h-6" />
                                        </button>
                                        <div>
                                            <h2 className="text-xl font-bold text-white">Welcome back, {userProfile.name}</h2>
                                            <p className="text-sm text-muted-foreground max-w-md truncate hidden sm:block">{userProfile.bio}</p>
                                        </div>
                                    </div>

                                    {/* Profile Menu Container */}
                                    <div className="relative" ref={menuRef}>
                                        <button
                                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                                            className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-400 text-violet-300 flex items-center justify-center font-bold transition-all cursor-pointer hover:bg-violet-500/40 hover:scale-110 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]"
                                        >
                                            {userProfile.initial}
                                        </button>

                                        {/* Dropdown Menu */}
                                        <AnimatePresence>
                                            {isMenuOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    className="absolute right-0 top-12 w-48 bg-midnight border border-white/10 rounded-xl shadow-xl overflow-hidden z-50"
                                                >
                                                    <button
                                                        onClick={() => {
                                                            router.push("/dashboard/profile");
                                                            setIsMenuOpen(false);
                                                        }}
                                                        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-2 hover:text-violet-300 transition-colors"
                                                    >
                                                        <User className="w-4 h-4" /> View Profile
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            setIsProfileOpen(true);
                                                            setIsMenuOpen(false);
                                                        }}
                                                        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-2 border-b border-white/5 hover:text-violet-300 transition-colors"
                                                    >
                                                        <Settings className="w-4 h-4" /> Quick Edit
                                                    </button>
                                                    <button
                                                        onClick={handleSignOut}
                                                        className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2"
                                                    >
                                                        <LogOut className="w-4 h-4" /> Sign Out
                                                    </button>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </>
                            )}
                        </header>

                        {/* Main Board Content (Lavender Dusk Tint) - With Entry Animation */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="bg-violet-950/70 backdrop-blur-xl border border-violet-400/30 rounded-3xl p-6 shadow-[0_0_50px_-12px_rgba(167,139,250,0.2)] flex-1 relative overflow-hidden"
                        >
                            {/* Glossy sheen effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-400/10 to-transparent pointer-events-none" />
                            <div className="relative z-10 h-full">
                                {children}
                            </div>
                        </motion.div>

                        {/* Footer (Transparent/Glass) */}
                        <Footer />
                    </div>

                    <ProfileModal
                        isOpen={isProfileOpen}
                        onClose={() => setIsProfileOpen(false)}
                        user={userProfile}
                        onSave={handleSaveProfile}
                    />
                </main>
            </div>
        </div>
    );
}
