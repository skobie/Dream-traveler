"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { UserTypeModal } from "./UserTypeModal";
import { IntroVideo } from "./IntroVideo";
import { AuthModal } from "../auth/AuthModal";
import { User } from "@/types/users";

export function Hero3D() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showIntroVideo, setShowIntroVideo] = useState(false);
    const [selectedAssistant, setSelectedAssistant] = useState<'voyager' | 'skye' | null>(null);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const router = useRouter();

    const handleAssistantSelect = (type: 'voyager' | 'skye') => {
        setSelectedAssistant(type);
        setShowIntroVideo(true);
    };

    const handleVideoComplete = () => {
        router.push('/dashboard');
    };

    const handleAuthSuccess = (user: User) => {
        setShowAuthModal(false);

        // Check if user has selected an assistant
        const savedAssistant = localStorage.getItem('selectedAssistant');

        if (savedAssistant && (savedAssistant === 'voyager' || savedAssistant === 'skye')) {
            // User already has an assistant, go to dashboard
            router.push('/dashboard');
        } else {
            // User needs to select an assistant
            setIsModalOpen(true);
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const item = {
        hidden: { y: 20, opacity: 0, rotateX: -20 },
        show: {
            y: 0,
            opacity: 1,
            rotateX: 0,
            transition: {
                type: "spring" as const,
                stiffness: 100,
                damping: 10
            }
        },
    };

    return (
        <section className="min-h-screen flex flex-col justify-between p-8 pt-0 relative overflow-hidden">

            {/* Background Video */}
            <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/background.home.mp4" type="video/mp4" />
                </video>
                {/* Overlay for readability */}
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Auth Buttons - Top Right */}
            <div className="absolute top-4 right-4 md:top-8 md:right-8 z-20 flex items-center gap-2 md:gap-4">
                <Button
                    variant="ghost"
                    onClick={() => setIsModalOpen(true)}
                    className="text-white hover:text-cyan-400 border border-white/20 hover:border-cyan-400/50 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all text-xs px-3 py-1.5 md:text-sm md:px-4 md:py-2"
                >
                    Sign Up
                </Button>
                <Button
                    variant="ghost"
                    onClick={() => setShowAuthModal(true)}
                    className="text-white hover:text-gold border border-white/20 hover:border-gold/50 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all text-xs px-3 py-1.5 md:text-sm md:px-4 md:py-2"
                >
                    Sign In
                </Button>
            </div>

            {/* Main Content */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-5xl mx-auto space-y-12"
            >
                {/* 3D Typographic Headline */}
                <div className="perspective-[1000px] flex flex-col gap-2">
                    <motion.h1
                        variants={item}
                        className="text-6xl md:text-8xl font-bold text-white tracking-tighter drop-shadow-2xl"
                        style={{ textShadow: "0 10px 30px rgba(0,0,0,0.2)" }}
                    >
                        Dream Traveler
                    </motion.h1>
                </div>

                {/* Subtitle */}
                <motion.p
                    variants={item}
                    className="text-lg md:text-xl text-sky-100/90 max-w-2xl leading-relaxed font-light"
                >
                    Meet the platform that eliminates coordination chaos, automates
                    itineraries, and turns group chats into actual adventures.
                </motion.p>

                {/* Call to Action */}
                <motion.div variants={item}>
                    <Button
                        size="lg"
                        onClick={() => setIsModalOpen(true)}
                        className="rounded-full px-8 py-6 text-lg bg-white text-midnight hover:bg-sky-50 shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:scale-105"
                    >
                        Start your adventure
                    </Button>
                </motion.div>
            </motion.div>

            {/* Simple Footer/Disclaimer */}
            <div className="relative z-10 text-center py-6 text-xs text-white/30 animate-in fade-in duration-1000 delay-500">
                © 2026 Dream Traveler Inc.
            </div>

            {/* User Type Selection Modal */}
            <UserTypeModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSelectAssistant={handleAssistantSelect}
            />

            {/* Intro Video */}
            {showIntroVideo && selectedAssistant && (
                <IntroVideo
                    assistant={selectedAssistant}
                    onComplete={handleVideoComplete}
                />
            )}

            {/* Auth Modal */}
            <AuthModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                onSuccess={handleAuthSuccess}
                defaultTab="signin"
                disableSwitch={true}
            />
        </section>
    );
}
