import { ChatFeed } from "@/components/features/social/ChatFeed";
import { AddOnSelector } from "@/components/features/social/AddOnSelector";
import { Bell, Users } from "lucide-react";

export default function ChatPage() {
    return (
        <div className="h-[calc(100vh-8rem)] grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Chat Area */}
            <div className="lg:col-span-2 flex flex-col h-full bg-midnight-light/50 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-sm">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold">
                            #
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">Tomorrowland 2026</h2>
                            <p className="text-xs text-green-400 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                8 Online
                            </p>
                        </div>
                    </div>
                    <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-midnight bg-gray-700" />
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-midnight bg-gray-800 flex items-center justify-center text-[10px] text-white">
                            +4
                        </div>
                    </div>
                </div>

                <div className="flex-1 p-6 overflow-y-auto">
                    <ChatFeed />
                </div>

                <div className="p-4 bg-white/5 border-t border-white/5">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        className="w-full bg-black/40 border border-white/10 rounded-full py-3 px-6 text-white focus:outline-none focus:border-cyan-400/50"
                    />
                </div>
            </div>

            {/* Sidebar: Decisions & Updates */}
            <div className="space-y-6">
                {/* Add-On Voting */}
                <div className="p-6 rounded-3xl glass border border-white/5">
                    <AddOnSelector />
                </div>

                {/* Notifications / Activity */}
                <div className="p-6 rounded-3xl glass border border-white/5">
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Bell className="w-4 h-4 text-gold" /> Updates
                    </h3>
                    <div className="space-y-4">
                        <div className="text-sm text-gray-400 border-l-2 border-gold pl-3">
                            <span className="text-white block">Payment Due</span>
                            Deposit of $500 due by Friday.
                        </div>
                        <div className="text-sm text-gray-400 border-l-2 border-cyan-400 pl-3">
                            <span className="text-white block">Flight Alert</span>
                            Prices dropped by 15% for Brussels.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
