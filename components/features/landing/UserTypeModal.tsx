"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Compass, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

interface UserTypeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectAssistant: (type: 'voyager' | 'skye') => void;
}

export function UserTypeModal({ isOpen, onClose, onSelectAssistant }: UserTypeModalProps) {
    const router = useRouter();

    const handleSelectType = (type: 'voyager' | 'skye') => {
        // Store selection in localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem('selectedAssistant', type);
        }
        // Trigger video playback via callback
        onSelectAssistant(type);
        // Close modal
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-md z-[200]"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-[201] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-4xl glass rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors z-10"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Content */}
                            <div className="p-8 md:p-12">
                                {/* Header */}
                                <div className="text-center mb-12">
                                    <motion.h2
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                                    >
                                        Choose Your Ai Assistant
                                    </motion.h2>
                                </div>

                                {/* Option Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Voyager Card */}
                                    <motion.button
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleSelectType('voyager')}
                                        className="group relative h-80 rounded-2xl border border-cyan-400/30 hover:border-cyan-400/60 transition-all duration-300 overflow-hidden"
                                    >
                                        {/* Background Image */}
                                        <div className="absolute inset-0">
                                            <img
                                                src="/Voyager.jpg"
                                                alt="Voyager"
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Dark overlay for text readability */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                                        </div>

                                        {/* Glow Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 to-blue-500/0 group-hover:from-cyan-400/20 group-hover:to-blue-500/20 transition-all duration-300" />

                                        {/* Content */}
                                        <div className="relative h-full flex flex-col justify-end p-8">
                                            <h3 className="text-4xl font-bold text-white group-hover:text-cyan-300 transition-colors drop-shadow-lg">
                                                Voyager
                                            </h3>
                                        </div>
                                    </motion.button>

                                    {/* Skye Card */}
                                    <motion.button
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleSelectType('skye')}
                                        className="group relative h-80 rounded-2xl border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300 overflow-hidden"
                                    >
                                        {/* Background Image */}
                                        <div className="absolute inset-0">
                                            <img
                                                src="/Skye.png"
                                                alt="Skye"
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Dark overlay for text readability */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                                        </div>

                                        {/* Glow Effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 to-pink-500/0 group-hover:from-purple-400/20 group-hover:to-pink-500/20 transition-all duration-300" />

                                        {/* Content */}
                                        <div className="relative h-full flex flex-col justify-end p-8">
                                            <h3 className="text-4xl font-bold text-white group-hover:text-purple-300 transition-colors drop-shadow-lg">
                                                Skye
                                            </h3>
                                        </div>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
