"use client";

import { motion } from "framer-motion";
import { MessageCircle, DollarSign, CalendarCheck } from "lucide-react";

type FeedItem = {
    id: string;
    type: "chat" | "transaction" | "update";
    user?: string;
    avatar?: string;
    content: string;
    time: string;
    amount?: string;
};

const feedData: FeedItem[] = [
    {
        id: "1",
        type: "chat",
        user: "Sarah",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
        content: "Guys, I found a hidden cove near the villa! adding it to hidden gems.",
        time: "10:30 AM",
    },
    {
        id: "2",
        type: "transaction",
        user: "System",
        content: "Upvoted Private Boat Tour",
        time: "10:35 AM",
        amount: "7 Votes",
    },
    {
        id: "3",
        type: "chat",
        user: "Mike",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
        content: "Are we sticking to the $2k budget per person?",
        time: "10:42 AM",
    },
    {
        id: "4",
        type: "update",
        user: "Voyager",
        content: "Updated Estimated Total Cost",
        time: "10:45 AM",
        amount: "$1,850/pp",
    },
];

export function ChatFeed() {
    return (
        <div className="space-y-4">
            {feedData.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex gap-3 ${item.type === "transaction" || item.type === "update" ? "items-center" : "items-start"}`}
                >
                    {item.type === "chat" ? (
                        <>
                            <img src={item.avatar} alt={item.user} className="w-10 h-10 rounded-full border border-white/10" />
                            <div className="flex-1">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-white font-bold text-sm">{item.user}</span>
                                    <span className="text-xs text-gray-500">{item.time}</span>
                                </div>
                                <div className="p-3 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none text-sm text-gray-300 mt-1">
                                    {item.content}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-3 w-full pl-12 opacity-80">
                            <div className={`w-2 h-full min-h-[40px] border-l-2 border-dashed border-white/10 absolute left-8 -z-10`} />
                            <div className={`p-2 rounded-full ${item.type === "transaction" ? "bg-green-500/10 text-green-400" : "bg-cyan-500/10 text-cyan-400"}`}>
                                {item.type === "transaction" ? <DollarSign className="w-4 h-4" /> : <CalendarCheck className="w-4 h-4" />}
                            </div>
                            <div className="text-xs text-gray-400 flex-1">
                                <span className="text-white font-medium">{item.content}</span>
                                {item.amount && <span className={`ml-2 font-mono ${item.type === "transaction" ? "text-green-400" : "text-cyan-400"}`}>{item.amount}</span>}
                            </div>
                            <span className="text-[10px] text-gray-600">{item.time}</span>
                        </div>
                    )}
                </motion.div>
            ))}
        </div>
    );
}
