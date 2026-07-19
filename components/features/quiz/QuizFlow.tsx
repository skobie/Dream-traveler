"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles, MapPin, Music, Leaf, Martini, Sun, CloudRain, Users, Heart, DollarSign, Plane, Star, User } from "lucide-react";
import { AuthModal } from "../auth/AuthModal";
import { User as UserType } from "@/types/users";

type Question = {
    id: number;
    text: string;
    subText?: string;
    options: {
        label: string;
        desc?: string;
        icon: React.ReactNode;
        value: string; // Maps to archetype
    }[];
};

interface QuizFlowProps {
    onComplete?: () => void;
}

const questions: Question[] = [
    {
        id: 1,
        text: "The Energy Level",
        subText: "How do you want to feel at the end of each day?",
        options: [
            { label: "Recharged", desc: "Minimal movement, spa days, and long dinners.", icon: <Leaf className="w-5 h-5" />, value: "luxe" },
            { label: "Accomplished", desc: "Hiking, biking, or checking off major landmarks.", icon: <MapPin className="w-5 h-5" />, value: "nature" },
            { label: "Enlightened", desc: "Visiting museums, historical sites, and local workshops.", icon: <Sparkles className="w-5 h-5" />, value: "nature" },
            { label: "Electrified", desc: "Nightlife, festivals, and high-energy city centers.", icon: <Music className="w-5 h-5" />, value: "rave" },
        ],
    },
    {
        id: 2,
        text: "The Landscape",
        subText: "What is the primary view from your ideal hotel window?",
        options: [
            { label: "The Horizon", desc: "Endless ocean or white sandy beaches.", icon: <Sun className="w-5 h-5" />, value: "luxe" },
            { label: "The Peaks", desc: "Snow-capped mountains or lush green valleys.", icon: <MapPin className="w-5 h-5" />, value: "nature" },
            { label: "The Skyline", desc: "Architecture, bright lights, and bustling streets.", icon: <Martini className="w-5 h-5" />, value: "rave" },
            { label: "The Canopy", desc: "Remote forests, jungles, or hidden eco-lodges.", icon: <Leaf className="w-5 h-5" />, value: "nature" },
        ],
    },
    {
        id: 3,
        text: "Culinary Curiosity",
        subText: "What does your ideal dinner table look like?",
        options: [
            { label: "Street Food", desc: "Quick, authentic bites from local markets.", icon: <MapPin className="w-5 h-5" />, value: "nature" },
            { label: "Fine Dining", desc: "Multi-course meals and world-renowned chefs.", icon: <Martini className="w-5 h-5" />, value: "luxe" },
            { label: "Hidden Gems", desc: "Small, family-run bistros off the beaten path.", icon: <Sparkles className="w-5 h-5" />, value: "nature" },
            { label: "Self-Catered", desc: "Fresh ingredients from a local grocer.", icon: <Leaf className="w-5 h-5" />, value: "nature" },
        ],
    },
    {
        id: 4,
        text: "Climate Preference",
        subText: "Pack your suitcase: what’s the first thing you put in?",
        options: [
            { label: "Swimwear & Sunscreen", desc: "The hotter, the better.", icon: <Sun className="w-5 h-5" />, value: "luxe" },
            { label: "A Light Jacket", desc: "Crisp air and mild temperatures.", icon: <Leaf className="w-5 h-5" />, value: "nature" },
            { label: "Thermal Layers", desc: "Experience the Great North.", icon: <MapPin className="w-5 h-5" />, value: "nature" },
            { label: "A Raincoat", desc: "Moody, temperate rainforest vibe.", icon: <CloudRain className="w-5 h-5" />, value: "nature" },
        ],
    },
    {
        id: 5,
        text: "Social Dynamics",
        subText: "Who is in your 'travel bubble'?",
        options: [
            { label: "Solo Explorer", desc: "Total independence and safety.", icon: <User className="w-5 h-5" />, value: "nature" },
            { label: "The Duo", desc: "Romantic or best-friend getaway.", icon: <Heart className="w-5 h-5" />, value: "luxe" },
            { label: "The Crew", desc: "Group trip, diverse options.", icon: <Users className="w-5 h-5" />, value: "rave" },
            { label: "Family First", desc: "Kid-friendly options.", icon: <Users className="w-5 h-5" />, value: "luxe" },
        ],
    },
    {
        id: 6,
        text: "The 'Bucket List' Factor",
        subText: "How do you feel about crowds?",
        options: [
            { label: "The Classics", desc: "Famous landmarks, even if busy.", icon: <Star className="w-5 h-5" />, value: "luxe" },
            { label: "The Undiscovered", desc: "Places friends haven't heard of.", icon: <MapPin className="w-5 h-5" />, value: "nature" },
            { label: "The Balance", desc: "Mix of big sites and local secrets.", icon: <Sparkles className="w-5 h-5" />, value: "nature" },
        ],
    },
    {
        id: 7,
        text: "Budgetary Blueprint",
        subText: "Where are you most willing to 'splurge'?",
        options: [
            { label: "The Stay", desc: "Five-star luxury or boutiques.", icon: <DollarSign className="w-5 h-5" />, value: "luxe" },
            { label: "The Journey", desc: "First-class flights or private transport.", icon: <Plane className="w-5 h-5" />, value: "luxe" },
            { label: "The Access", desc: "Exclusive tours and guides.", icon: <Star className="w-5 h-5" />, value: "luxe" },
            { label: "The Duration", desc: "Longer stay in modest place.", icon: <Leaf className="w-5 h-5" />, value: "nature" },
        ],
    },
];

export function QuizFlow({ onComplete }: QuizFlowProps = {}) {
    const [step, setStep] = useState(0); // 0 is intro
    const [answers, setAnswers] = useState<string[]>([]);
    const [customDream, setCustomDream] = useState("");
    const [result, setResult] = useState<string | null>(null);
    const [showAuthModal, setShowAuthModal] = useState(false);

    const handleOptionSelect = (value: string) => {
        const newAnswers = [...answers, value];
        setAnswers(newAnswers);

        if (step < questions.length) {
            setStep(step + 1);
        } else {
            // Move to custom input step instead of result
            setStep(step + 1);
        }
    };

    const submitCustomDream = () => {
        calculateResult(answers);
    };

    const calculateResult = (finalAnswers: string[]) => {
        // Simple majority logic
        const counts = finalAnswers.reduce((acc, curr) => {
            acc[curr] = (acc[curr] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        const topType = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];

        let archetype = "The Global Nomad";
        if (topType === "rave") archetype = "The Sonic Wanderer";
        if (topType === "luxe") archetype = "The Velvet Voyager";
        if (topType === "nature") archetype = "The Eco-Guardian";

        setResult(archetype);
        setStep(questions.length + 2); // Result step
    };

    const handleAuthSuccess = (user: UserType) => {
        // Store archetype and detailed preferences in user profile/localStorage
        if (typeof window !== 'undefined' && result) {
            const savedUser = localStorage.getItem('user');
            if (savedUser) {
                const userData = JSON.parse(savedUser);
                userData.archetype = result;
                localStorage.setItem('user', JSON.stringify(userData));
            }

            // Save detailed Q&A for AI Context
            const detailedPreferences = questions.map((q, index) => {
                const selectedOption = q.options.find(opt => opt.value === answers[index]);
                return {
                    question: q.text,
                    answer: selectedOption?.label || "Unknown",
                    type: answers[index]
                };
            });

            // Add custom dream vacation text
            if (customDream) {
                detailedPreferences.push({
                    question: "Dream Vacation Description",
                    answer: customDream,
                    type: "custom"
                });
            }

            localStorage.setItem('travelPreferences', JSON.stringify(detailedPreferences));
        }
        setShowAuthModal(false);
        // Navigate to dashboard
        if (onComplete) {
            onComplete();
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto px-6 py-8 backdrop-blur-xl bg-black/40 border border-white/20 rounded-3xl shadow-2xl">
            <AnimatePresence mode="wait">
                {step === 0 && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center space-y-6"
                    >
                        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold to-white drop-shadow-lg">
                            Discover Your Travel DNA
                        </h2>
                        <p className="text-white/90 text-lg drop-shadow-md">
                            7 Questions to unlock your perfect travel persona.
                        </p>
                        <Button variant="gold" size="lg" onClick={() => setStep(1)} className="rounded-full px-10">
                            Start Quiz
                        </Button>
                    </motion.div>
                )}

                {step > 0 && step <= questions.length && (
                    <motion.div
                        key={`q-${questions[step - 1].id}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full space-y-8"
                    >
                        <div className="space-y-2 text-center">
                            <span className="text-sm font-medium text-gold/90 tracking-widest uppercase drop-shadow-md">
                                Question {step} of {questions.length}
                            </span>
                            <h3 className="text-3xl font-semibold text-white drop-shadow-lg">
                                {questions[step - 1].text}
                            </h3>
                            <p className="text-white/70">{questions[step - 1].subText}</p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            {questions[step - 1].options.map((option, idx) => (
                                <motion.button
                                    key={idx}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleOptionSelect(option.value)}
                                    className="group relative p-6 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 hover:border-gold/60 transition-all text-left flex flex-col gap-3 backdrop-blur-sm h-full"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-full bg-midnight-light border border-white/10 group-hover:border-gold group-hover:text-gold transition-colors">
                                            {option.icon}
                                        </div>
                                        <span className="text-lg font-medium text-white drop-shadow-md">{option.label}</span>
                                    </div>
                                    <p className="text-sm text-white/60 pl-1">{option.desc}</p>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Custom Dream Vacation Input Step */}
                {step === questions.length + 1 && (
                    <motion.div
                        key="custom-input"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-8 text-center"
                    >
                        <div className="space-y-4">
                            <h3 className="text-3xl font-semibold text-white drop-shadow-lg">
                                One Last Thing...
                            </h3>
                            <p className="text-white/80 text-lg">
                                In your own words, describe your absolute dream vacation.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <textarea
                                value={customDream}
                                onChange={(e) => setCustomDream(e.target.value)}
                                placeholder="I dream of waking up in a treehouse, listening to the rain, and hiking to hidden waterfalls..."
                                className="w-full h-40 bg-black/30 border border-white/20 rounded-xl p-4 text-white placeholder:text-gray-500 focus:border-gold/50 focus:outline-none resize-none glass"
                            />
                            <Button
                                variant="gold"
                                size="lg"
                                onClick={submitCustomDream}
                                disabled={!customDream.trim()}
                                className="w-full sm:w-auto px-8"
                            >
                                Rewrite My Destiny
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === questions.length + 2 && result && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-8"
                    >
                        <div className="space-y-2">
                            <p className="text-muted-foreground uppercase tracking-widest text-sm">You are</p>
                            <h2 className="text-5xl font-bold text-gold drop-shadow-2xl">{result}</h2>
                        </div>

                        <div className="glass-card p-8 rounded-2xl max-w-md mx-auto">
                            <Sparkles className="w-8 h-8 text-gold mx-auto mb-4" />
                            <p className="text-white/90 leading-relaxed mb-6 drop-shadow-md">
                                We've analyzed your unique Travel DNA and are ready to curate your journey.
                            </p>
                            <Button
                                variant="gold"
                                className="w-full"
                                onClick={() => setStep(step + 1)}
                            >
                                Continue
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === questions.length + 3 && result && (
                    <motion.div
                        key="signup-prompt"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-6"
                    >
                        <div className="space-y-2">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/20 flex items-center justify-center">
                                <Sparkles className="w-8 h-8 text-gold" />
                            </div>
                            <h2 className="text-4xl font-bold text-white drop-shadow-lg">
                                You're a {result}!
                            </h2>
                            <p className="text-white/80 text-lg drop-shadow-md max-w-md mx-auto">
                                Create your account to save your results and unlock personalized travel recommendations.
                            </p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl max-w-md mx-auto space-y-4">
                            <Button
                                variant="gold"
                                className="w-full py-3"
                                onClick={() => setShowAuthModal(true)}
                            >
                                Create Account to Continue
                            </Button>
                            <button
                                onClick={() => {
                                    setShowAuthModal(true);
                                }}
                                className="text-white/70 hover:text-white text-sm transition-colors"
                            >
                                Already have an account? <span className="text-gold">Sign In</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Auth Modal */}
            <AuthModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                onSuccess={handleAuthSuccess}
                defaultTab="signup"
            />
        </div>
    );
}
