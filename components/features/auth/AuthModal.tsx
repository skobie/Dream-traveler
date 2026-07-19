"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User as UserIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { User } from "@/types/users";
import { useAuth } from "@/hooks/useAuth";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (user: User) => void;
    defaultTab?: 'signup' | 'signin';
    disableSwitch?: boolean;
}

export function AuthModal({ isOpen, onClose, onSuccess, defaultTab = 'signup', disableSwitch = false }: AuthModalProps) {
    const [activeTab, setActiveTab] = useState<'signup' | 'signin'>(defaultTab);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Call useAuth at the top level of the component
    const auth = useAuth();

    // Reset tab when modal opens with new default
    // We can't do this easily in effect without tracking isOpen previous state, 
    // but usually defaultTab is set when component mounts or parent controls it.
    // Let's ensure activeTab respects defaultTab if we re-open? 
    // Actually, state is preserved if component stays mounted. 
    // Better to just set it on mount or use a key in parent.
    // For now, let's just make sure we check disableSwitch.

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (activeTab === 'signup') {
                if (!name || !email || !password) {
                    throw new Error('Please fill in all fields');
                }
                await auth.signup({ name, email, password });
            } else {
                if (!email || !password) {
                    throw new Error('Please fill in all fields');
                }
                await auth.login({ email, password });
            }

            // Get the updated user
            const savedUser = localStorage.getItem('dream_traveler_user_cache');
            if (savedUser) {
                const user = JSON.parse(savedUser);
                onSuccess(user);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setError('');
    };

    const handleTabChange = (tab: 'signup' | 'signin') => {
        if (disableSwitch) return;
        setActiveTab(tab);
        resetForm();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[400] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-md backdrop-blur-xl bg-black/40 border border-white/20 rounded-3xl shadow-2xl p-8"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Header */}
                    <div className="text-center mb-6">
                        <h2 className="text-3xl font-bold text-white mb-2">
                            {activeTab === 'signup' ? 'Create Account' : 'Welcome Back'}
                        </h2>
                        <p className="text-white/70">
                            {activeTab === 'signup'
                                ? 'Start your journey with Dream Traveler'
                                : 'Sign in to continue your adventure'}
                        </p>
                    </div>

                    {/* Tabs - Only show if switching is enabled */}
                    {!disableSwitch && (
                        <div className="flex gap-2 mb-6 p-1 bg-white/5 rounded-xl">
                            <button
                                onClick={() => handleTabChange('signup')}
                                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'signup'
                                    ? 'bg-gold text-midnight shadow-lg'
                                    : 'text-white/70 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                Sign Up
                            </button>
                            <button
                                onClick={() => handleTabChange('signin')}
                                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'signin'
                                    ? 'bg-gold text-midnight shadow-lg'
                                    : 'text-white/70 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                Sign In
                            </button>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {activeTab === 'signup' && (
                            <div>
                                <label className="block text-sm font-medium text-white/90 mb-2">
                                    Name
                                </label>
                                <div className="relative">
                                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your name"
                                        className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-white/90 mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-white/90 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full pl-11 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-all"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200 text-sm">
                                {error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="gold"
                            className="w-full py-3"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    {activeTab === 'signup' ? 'Creating Account...' : 'Signing In...'}
                                </span>
                            ) : (
                                activeTab === 'signup' ? 'Create Account' : 'Sign In'
                            )}
                        </Button>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
