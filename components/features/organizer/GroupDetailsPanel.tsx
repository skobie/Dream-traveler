"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Wallet, Puzzle, Diamond, BookOpen, Lightbulb, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Trip } from "@/types/trip";

// Real components
import { DreamWallet } from "@/components/features/dashboard/DreamWallet";
import { ChatFeed } from "@/components/features/social/ChatFeed";
import { AddOnSelector } from "@/components/features/social/AddOnSelector";
import { TripDetailsPanel } from "@/components/features/gamification/TripDetailsPanel";

interface GroupDetailsPanelProps {
  onBack: () => void;
  group: Trip;
}

export function GroupDetailsPanel({ onBack, group }: GroupDetailsPanelProps) {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  const features = [
    { id: "budget", icon: Wallet, label: "Budgeting", color: "from-green-400 to-emerald-600", desc: "Manage trip expenses and split costs" },
    { id: "addons", icon: Puzzle, label: "Add-Ons", color: "from-blue-400 to-indigo-600", desc: "Extra activities and rentals" },
    { id: "hidden_gems", icon: Diamond, label: "Hidden Gems", color: "from-purple-400 to-pink-600", desc: "Discover secret local spots" },
    { id: "blog", icon: BookOpen, label: "Travel Blog", color: "from-orange-400 to-red-600", desc: "Document your journey together" },
    { id: "ideas", icon: Lightbulb, label: "Travel Ideas & Tips", color: "from-yellow-400 to-orange-500", desc: "Shared inspiration board" },
    { id: "chat", icon: MessageCircle, label: "Group Chat", color: "from-cyan-400 to-blue-500", desc: "Communicate with your travel buddies" },
  ];

  const renderFeatureContent = () => {
      switch (activeFeature) {
          case "budget":
              return <DreamWallet />;
          case "chat":
              return (
                  <div className="h-[600px] w-full relative bg-white/5 rounded-2xl overflow-hidden border border-white/10">
                      <ChatFeed />
                  </div>
              );
          case "addons":
              return <AddOnSelector />;
          case "ideas":
              return <TripDetailsPanel trip={group} isOpen={true} onClose={() => setActiveFeature(null)} />;
          default:
              return (
                  <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                      <p>This feature is coming soon to the new Bucket view!</p>
                  </div>
              );
      }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-200 p-6 md:p-12 font-sans overflow-x-hidden relative">
      <div className="absolute inset-0 bg-[url('/images/sequence background/ezgif-frame-001.jpg')] bg-cover bg-center opacity-10 pointer-events-none" />
      
      {/* Header */}
      <header className="flex items-center justify-between mb-12 relative z-10">
        <div className="flex items-center">
            <button 
            onClick={onBack}
            className="mr-6 p-2 rounded-full hover:bg-white/10 transition-colors bg-white/5 border border-white/10"
            >
            <ArrowLeft className="w-6 h-6 text-slate-400 hover:text-white" />
            </button>
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-blue-400">
                {group.title}
                </h1>
                <p className="text-sm text-gray-400">{group.location} • {group.date}</p>
            </div>
        </div>
      </header>

      {/* Main Container ("The Bucket") */}
      <div className="max-w-6xl mx-auto relative z-10">
        
        {activeFeature ? (
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-md shadow-2xl relative"
            >
                <button 
                    onClick={() => setActiveFeature(null)}
                    className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white z-20"
                >
                    <X className="w-5 h-5" />
                </button>
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white flex items-center">
                        {features.find(f => f.id === activeFeature)?.label}
                    </h2>
                </div>
                {renderFeatureContent()}
            </motion.div>
        ) : (
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-md shadow-2xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-light text-white">The Trip Bucket</h2>
                    <p className="text-slate-400 mt-2">Everything you need to organize your group adventure.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, i) => (
                    <motion.div
                    key={feature.id}
                    onClick={() => setActiveFeature(feature.id)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="group cursor-pointer p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all flex flex-col h-full"
                    >
                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg mb-4`}>
                        <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white group-hover:text-violet-400 transition-colors">
                        {feature.label}
                        </h3>
                        <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                        {feature.desc}
                        </p>
                    </div>
                    </motion.div>
                ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
