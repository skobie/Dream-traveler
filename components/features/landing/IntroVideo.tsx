"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ArrowRight } from "lucide-react";
import { QuizFlow } from "../quiz/QuizFlow";

interface IntroVideoProps {
    assistant: 'voyager' | 'skye';
    onComplete: () => void;
}

export function IntroVideo({ assistant, onComplete }: IntroVideoProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);
    const [showQuiz, setShowQuiz] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        // Attempt to play video when component mounts
        if (videoRef.current) {
            videoRef.current.play().catch((err) => {
                console.error('Video autoplay failed:', err);
                // If autoplay fails, still show the video controls
            });
        }
    }, []);

    const handleVideoEnd = () => {
        // Pause the video and show quiz
        if (videoRef.current) {
            videoRef.current.pause();
        }
        setShowQuiz(true);
    };

    const handleSkip = () => {
        // Pause the video and show quiz immediately
        if (videoRef.current) {
            videoRef.current.pause();
        }
        setShowQuiz(true);
    };

    const handleVideoError = () => {
        console.error('Video failed to load');
        setError(true);
        // Navigate to dashboard after short delay if video fails
        setTimeout(onComplete, 1000);
    };

    const handleVideoLoaded = () => {
        setIsLoading(false);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed inset-0 z-[300] bg-black"
            >
                {/* Video */}
                <video
                    ref={videoRef}
                    src={`/${assistant === 'voyager' ? 'Voyager' : 'Skye'}.mp4`}
                    autoPlay
                    muted={false}
                    playsInline
                    onEnded={handleVideoEnd}
                    onError={handleVideoError}
                    onLoadedData={handleVideoLoaded}
                    onCanPlay={handleVideoLoaded}
                    className="w-full h-full object-cover"
                />

                {/* Loading Indicator */}
                {isLoading && !error && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black">
                        <div className="text-center">
                            <Loader2 className="w-12 h-12 animate-spin text-white mx-auto mb-4" />
                            <p className="text-white/70 text-sm">Loading intro...</p>
                        </div>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black">
                        <div className="text-center">
                            <p className="text-white mb-4">Video unavailable</p>
                            <p className="text-white/70 text-sm">Redirecting to dashboard...</p>
                        </div>
                    </div>
                )}

                {/* Skip Button */}
                {!isLoading && !error && (
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.3 }}
                        onClick={handleSkip}
                        className="absolute bottom-8 right-8 px-6 py-3 glass rounded-full text-white hover:bg-white/20 transition-all duration-300 flex items-center gap-2 group"
                    >
                        <span>Skip Intro</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                )}

                {/* Quiz Overlay */}
                {showQuiz && (
                    <div className="absolute inset-0 flex items-center justify-center p-4 z-10">
                        <QuizFlow onComplete={onComplete} />
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
