"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CompanionMessage } from "@/types/companion";

type AssistantType = 'voyager' | 'skye';

interface AssistantConfig {
    name: string;
    profileImage: string;
    characterImage: string;
    greeting: string;
}

const assistantConfigs: Record<AssistantType, AssistantConfig> = {
    voyager: {
        name: 'VOYAGER',
        profileImage: '/voyager.profile.png',
        characterImage: '/Voyager.nobg.jpg',
        greeting: "Good evening. I'm Voyager, your AI travel assistant. How may I help you plan your next adventure?"
    },
    skye: {
        name: 'SKYE',
        profileImage: '/skye.profile.png',
        characterImage: '/Skye.nobg.png',
        greeting: "Good evening. I'm Skye, your AI travel assistant. How may I help you plan your next adventure?"
    }
};

export function CompanionOverlay() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedAssistant, setSelectedAssistant] = useState<AssistantType>('voyager');
    const [messages, setMessages] = useState<CompanionMessage[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const config = assistantConfigs[selectedAssistant];

    // Only show on dashboard pages
    const shouldShow = pathname?.startsWith('/dashboard');

    // Load selected assistant from localStorage
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('selectedAssistant') as AssistantType;
            if (saved && (saved === 'voyager' || saved === 'skye')) {
                setSelectedAssistant(saved);
            }
        }
    }, []);

    // Initialize messages with greeting when assistant changes
    useEffect(() => {
        setMessages([
            {
                id: '1',
                role: 'assistant',
                content: config.greeting,
                timestamp: new Date()
            }
        ]);
    }, [selectedAssistant, config.greeting]);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // Focus input when overlay opens
    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        }
    }, [isOpen]);

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage: CompanionMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: new Date()
        };

        // Add user message to chat
        setMessages(prev => [...prev, userMessage]);
        setInputValue("");
        setIsLoading(true);

        try {
            // Call Companion API
            const response = await fetch('/api/companion', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: inputValue,
                    conversationHistory: messages.slice(-6), // Send last 6 messages for context
                    assistantType: selectedAssistant,
                    userPreferences: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('travelPreferences') || '[]') : [],
                    userArchetype: typeof window !== 'undefined' ? (JSON.parse(localStorage.getItem('user') || '{}').archetype) : null
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to get response');
            }

            // Add AI response to chat
            const aiMessage: CompanionMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.message,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, aiMessage]);

        } catch (error) {
            console.error('Error sending message:', error);

            // Add error message
            const errorMessage: CompanionMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: "I apologize, but I'm having trouble connecting right now. Please make sure your API key is configured.",
                timestamp: new Date()
            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    // Don't render anything if not on dashboard
    if (!shouldShow) return null;

    return (
        <>
            <div className="fixed bottom-8 right-8 z-50">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="w-16 h-16 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.4)] overflow-hidden border-2 border-white/20"
                >
                    <img
                        src={config.profileImage}
                        alt={config.name}
                        className="w-full h-full object-cover"
                    />
                </motion.button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="w-full max-w-lg glass border border-sky-400/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-b from-white/5 to-transparent flex-shrink-0">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                                    </div>
                                    {/* Character Image */}
                                    <img
                                        src={config.characterImage}
                                        alt={config.name}
                                        className="w-10 h-10 object-contain"
                                    />
                                    <h3 className="text-xl font-bold text-white tracking-wide">
                                        {config.name} <span className="text-gold text-xs font-normal opacity-70">AI ASSISTANT</span>
                                    </h3>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Chat Area */}
                            <div className="flex-1 p-6 overflow-y-auto space-y-6 min-h-0">
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                                    >
                                        {/* Avatar */}
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 overflow-hidden ${message.role === 'assistant'
                                            ? 'bg-gold/10 border border-gold/20'
                                            : 'bg-white/10'
                                            }`}>
                                            {message.role === 'assistant' ? (
                                                <img
                                                    src={config.characterImage}
                                                    alt={config.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="text-xs font-bold">ME</div>
                                            )}
                                        </div>

                                        {/* Message */}
                                        <div className={`p-4 rounded-2xl text-sm leading-relaxed max-w-[75%] ${message.role === 'assistant'
                                            ? 'rounded-tl-none bg-white/5 border border-white/10 text-gray-200'
                                            : 'rounded-tr-none bg-gold text-midnight font-medium'
                                            }`}>
                                            {message.content}
                                        </div>
                                    </div>
                                ))}

                                {/* Loading Indicator */}
                                {isLoading && (
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 shrink-0 overflow-hidden">
                                            <img
                                                src={config.characterImage}
                                                alt={config.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex items-center gap-1 h-8">
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <motion.div
                                                    key={i}
                                                    className="w-1 bg-gold rounded-full"
                                                    animate={{ height: [10, 24, 10] }}
                                                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <div className="p-4 bg-white/5 border-t border-white/10 flex-shrink-0">
                                <div className="relative">
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder={`Ask ${config.name.toLowerCase()} anything...`}
                                        disabled={isLoading}
                                        className="w-full bg-black/50 border border-white/10 rounded-full py-4 pl-6 pr-14 text-white placeholder:text-gray-500 focus:outline-none focus:border-gold/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                    <Button
                                        size="icon"
                                        onClick={handleSendMessage}
                                        disabled={!inputValue.trim() || isLoading}
                                        className="absolute right-2 top-2 rounded-full w-10 h-10 bg-gold text-midnight hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <Send className="w-4 h-4 ml-0.5" />
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
