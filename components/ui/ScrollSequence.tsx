"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useSpring, motion } from "framer-motion";

// Global in-memory cache for images (Tier 3 caching)
// Prevents re-loading images within the same browser session
const imageCache = new Map<string, HTMLImageElement>();

interface ScrollSequenceProps {
    frameCount: number;
    path: string;
    filenamePrefix: string;
    extension: string;
    className?: string;
    containerRef?: React.RefObject<HTMLElement | null>; // Updated prop type
}

export function ScrollSequence({
    frameCount,
    path,
    filenamePrefix,
    extension,
    className,
    containerRef
}: ScrollSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Track scroll progress of specific container if provided, otherwise window
    const { scrollYProgress } = useScroll({
        container: containerRef,
        // offset: ["start start", "end end"] // Optional: adjust offsets if needed
    });

    // Smooth out the scroll value
    const smoothProgress = useSpring(scrollYProgress, {
        damping: 50,
        stiffness: 400
    });

    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let isMounted = true;

        const loadImages = async () => {
            // PRIORITY: Load first frame immediately for instant display
            const paddedFirst = '001';
            const firstSrc = `${path}/${filenamePrefix}${paddedFirst}.${extension}`;

            // Check cache first (Tier 3)
            const cachedFirstImg = imageCache.get(firstSrc);
            if (cachedFirstImg) {
                // Use cached image - instant load!
                loadedImages[0] = cachedFirstImg;
                setImages([cachedFirstImg]);
                setIsLoaded(true);
            } else {
                // Load from network
                const firstImg = new Image();
                firstImg.src = firstSrc;

                firstImg.onload = () => {
                    if (!isMounted) return;
                    loadedImages[0] = firstImg;
                    imageCache.set(firstSrc, firstImg); // Cache it
                    setImages([...loadedImages]);
                    setIsLoaded(true); // Enable rendering immediately!
                };

                firstImg.onerror = () => {
                    console.warn(`Failed to load first frame: ${firstImg.src}`);
                    setIsLoaded(true); // Still enable rendering to avoid blank screen
                };
            }

            // Load remaining frames progressively in background
            const loadRemainingFrames = async () => {
                // Load in batches for better performance
                const batchSize = 10;

                for (let batch = 1; batch < frameCount; batch += batchSize) {
                    if (!isMounted) break;

                    const batchPromises: Promise<void>[] = [];
                    const endIndex = Math.min(batch + batchSize, frameCount);

                    for (let i = batch + 1; i <= endIndex; i++) {
                        const promise = new Promise<void>((resolve) => {
                            const paddedIndex = i.toString().padStart(3, '0');
                            const imgSrc = `${path}/${filenamePrefix}${paddedIndex}.${extension}`;

                            // Check cache first
                            const cachedImg = imageCache.get(imgSrc);
                            if (cachedImg) {
                                loadedImages[i - 1] = cachedImg;
                                if (i % 5 === 0) {
                                    setImages([...loadedImages]);
                                }
                                resolve();
                            } else {
                                // Load from network
                                const img = new Image();
                                img.src = imgSrc;

                                img.onload = () => {
                                    if (isMounted) {
                                        loadedImages[i - 1] = img;
                                        imageCache.set(imgSrc, img); // Cache it
                                        // Update images array periodically (not on every single image)
                                        if (i % 5 === 0) {
                                            setImages([...loadedImages]);
                                        }
                                    }
                                    resolve();
                                };

                                img.onerror = () => {
                                    console.warn(`Failed to load image: ${img.src}`);
                                    resolve(); // Continue loading other images
                                };
                            }
                        });

                        batchPromises.push(promise);
                    }

                    await Promise.all(batchPromises);
                }

                // Final update with all loaded images
                if (isMounted) {
                    setImages([...loadedImages]);
                }
            };

            // Start loading remaining frames after first frame
            loadRemainingFrames();
        };

        loadImages();

        return () => {
            isMounted = false;
        };
    }, [frameCount, path, filenamePrefix, extension]);

    useEffect(() => {
        const render = (progress: number) => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");
            if (!canvas || !ctx || !isLoaded || images.length === 0) return;

            // Determine which frame to show
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(progress * (frameCount - 1))
            );

            const img = images[frameIndex];
            if (!img) return;

            // Draw image to cover canvas (like object-fit: cover)
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(
                img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
        };

        const unsubscribe = smoothProgress.on("change", (v) => {
            render(v);
        });

        // Initial render
        render(smoothProgress.get());

        // Handle resize
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                render(smoothProgress.get());
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Set initial size

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [isLoaded, images, frameCount, smoothProgress]);

    return (
        <canvas
            ref={canvasRef}
            className={`fixed inset-0 w-full h-full object-cover pointer-events-none -z-50 bg-[#0f1020] ${className}`}
        />
    );
}
