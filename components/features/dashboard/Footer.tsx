import { Github, Twitter, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="mt-12 pt-8 border-t border-violet-400/30 bg-violet-950/70 backdrop-blur-xl rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(167,139,250,0.3)]">
            <div className="max-w-6xl mx-auto px-8 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Dream Traveler</h3>
                        <p className="text-sm text-gray-400">
                            Explore the world, collect memories, and unlock your true potential.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="hover:text-violet-400 cursor-pointer transition-colors">About Us</li>
                            <li className="hover:text-violet-400 cursor-pointer transition-colors">Destinations</li>
                            <li className="hover:text-violet-400 cursor-pointer transition-colors">Privacy Policy</li>
                            <li className="hover:text-violet-400 cursor-pointer transition-colors">Terms of Service</li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="text-center text-xs text-gray-500 pt-8 border-t border-white/5">
                    © 2026 Dream Traveler. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
