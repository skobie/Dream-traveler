"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Star, MapPin, Tag, ArrowRight, RefreshCw, Loader2, Calendar, ExternalLink, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { getEvents, scrapeAndSaveEvents, deleteEvent } from "@/app/actions/events";
import { DeleteConfirmationModal } from "@/components/ui/DeleteConfirmationModal";

type Event = {
    _id: string;
    name: string;
    date: string;
    location: string;
    description: string;
    category: string;
    imageUrl: string;
    price: string;
    sourceUrl?: string;
};

export default function GemsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [refreshMessage, setRefreshMessage] = useState("");
    const [eventToDelete, setEventToDelete] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Load events on mount
    useEffect(() => {
        loadEvents();
    }, []);

    const loadEvents = async () => {
        setIsLoading(true);
        try {
            const result = await getEvents();
            if (result.success && result.events) {
                setEvents(result.events);
            }
        } catch (error) {
            console.error("Failed to load events:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteClick = (e: React.MouseEvent, eventId: string) => {
        e.stopPropagation();
        setEventToDelete(eventId);
    };

    const confirmDelete = async () => {
        if (!eventToDelete) return;

        setIsDeleting(true);
        try {
            const result = await deleteEvent(eventToDelete);
            if (result.success) {
                setEvents(prev => prev.filter(e => e._id !== eventToDelete));
                setEventToDelete(null);
            }
        } catch (error) {
            console.error('Failed to delete event:', error);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleRefreshEvents = async () => {
        setIsRefreshing(true);
        setRefreshMessage("");

        try {
            // Scrape events for a default location (you can make this dynamic later)
            const result = await scrapeAndSaveEvents("phoenix-az");

            if (result.success) {
                setRefreshMessage(result.message || "Events refreshed!");
                // Reload events from database
                await loadEvents();
            } else {
                setRefreshMessage("Failed to refresh events");
            }
        } catch (error) {
            console.error("Failed to refresh events:", error);
            setRefreshMessage("Error refreshing events");
        } finally {
            setIsRefreshing(false);
        }
    };

    const handleCardClick = (url?: string) => {
        if (url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getCategoryColor = (category: string) => {
        const colors: Record<string, string> = {
            Music: "bg-purple-500/20 text-purple-300 border-purple-500/30",
            Food: "bg-orange-500/20 text-orange-300 border-orange-500/30",
            Culture: "bg-blue-500/20 text-blue-300 border-blue-500/30",
            Sports: "bg-green-500/20 text-green-300 border-green-500/30",
            Art: "bg-pink-500/20 text-pink-300 border-pink-500/30",
            Festival: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
            Nightlife: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
        };
        return colors[category] || "bg-gray-500/20 text-gray-300 border-gray-500/30";
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-white flex items-center gap-2">
                        <Star className="text-gold fill-gold w-6 h-6" /> Hidden Gems
                    </h2>
                    <p className="text-muted-foreground">
                        AI-curated events and experiences in your area
                    </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <Button
                        onClick={handleRefreshEvents}
                        disabled={isRefreshing}
                        className="gap-2 bg-violet-500 hover:bg-violet-600"
                    >
                        {isRefreshing ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Scraping...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="w-4 h-4" />
                                Refresh Events
                            </>
                        )}
                    </Button>
                    {refreshMessage && (
                        <p className="text-sm text-violet-300">{refreshMessage}</p>
                    )}
                </div>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-12 h-12 text-violet-400 animate-spin" />
                </div>
            ) : events.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-muted-foreground mb-4">
                        No events found. Click "Refresh Events" to scrape new events!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event, idx) => (
                        <motion.div
                            key={event._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            onClick={() => handleCardClick(event.sourceUrl)}
                            className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-violet-500/20 transition-all duration-300"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                {event.imageUrl ? (
                                    <img
                                        src={event.imageUrl}
                                        alt={event.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-violet-500/20 to-purple-500/20" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-end space-y-4">
                                <div className="flex gap-2 mb-auto">
                                    <span className={`px-3 py-1 backdrop-blur-md rounded-full text-xs font-medium border ${getCategoryColor(event.category)}`}>
                                        {event.category}
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-gold transition-colors line-clamp-2">
                                        {event.name}
                                    </h3>
                                    <p className="text-white/80 text-sm line-clamp-2 mb-2">
                                        {event.description}
                                    </p>
                                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
                                        <MapPin className="w-3 h-3" /> {event.location}
                                    </div>
                                    <div className="flex items-center gap-1 text-gray-400 text-xs text-white/70">
                                        <Calendar className="w-3 h-3" /> {formatDate(event.date)}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                                    <div>
                                        <div className="text-2xl font-bold text-gold">
                                            {event.price}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="rounded-full text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors z-10"
                                            onClick={(e) => handleDeleteClick(e, event._id)}
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </Button>
                                        <Button
                                            size="icon"
                                            className="rounded-full bg-gold text-midnight hover:bg-white hover:text-midnight transition-colors group-hover:scale-110"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* AI Scraped Tag */}
                            <div className="absolute top-6 right-6 flex items-center gap-1 bg-midnight/80 backdrop-blur text-violet-400 text-xs font-bold px-3 py-1 rounded-full border border-violet-400/20">
                                <Tag className="w-3 h-3" /> AI Curated
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            <DeleteConfirmationModal
                isOpen={!!eventToDelete}
                onClose={() => setEventToDelete(null)}
                onConfirm={confirmDelete}
                isDeleting={isDeleting}
            />
        </div>
    );
}
