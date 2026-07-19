"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Save, Camera } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface UserProfile {
    name: string;
    bio: string;
    initial: string;
}

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: UserProfile;
    onSave: (updatedUser: UserProfile) => void;
}

export function ProfileModal({ isOpen, onClose, user, onSave }: ProfileModalProps) {
    const [formData, setFormData] = useState(user);

    // Update form data when user prop changes
    useEffect(() => {
        setFormData(user);
    }, [user]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[101]"
                    >
                        <div className="mx-4 glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-sans">
                            {/* Header */}
                            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <User className="w-5 h-5 text-violet-400" />
                                    Edit Profile
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/5 rounded-full text-muted-foreground hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-6 space-y-6">
                                {/* Avatar Section */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="relative group cursor-pointer">
                                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500/20 to-purple-600/20 border-2 border-violet-400/30 flex items-center justify-center text-4xl font-bold text-violet-400">
                                            {formData.initial}
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <p className="text-xs text-muted-foreground">Click to upload photo (Coming soon)</p>
                                </div>

                                {/* Fields */}
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Display Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => {
                                                const name = e.target.value;
                                                // Create initial from first letter of name, or fallback to '?'
                                                const initial = name.length > 0 ? name.charAt(0).toUpperCase() : "?";
                                                setFormData({ ...formData, name, initial });
                                            }}
                                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400/50 transition-colors placeholder:text-gray-600"
                                            placeholder="Enter your name"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Bio / Travel Motto</label>
                                        <textarea
                                            value={formData.bio}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-400/50 transition-colors placeholder:text-gray-600 resize-none h-24"
                                            placeholder="What's your travel philosophy?"
                                        />
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="pt-2">
                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 text-white border-0"
                                    >
                                        <Save className="w-4 h-4 mr-2" />
                                        Save Changes
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
