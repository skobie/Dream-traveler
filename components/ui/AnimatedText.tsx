"use client";

import { motion, Variants } from "framer-motion";

interface AnimatedTextProps {
    text: string;
    className?: string; // Additional classes for font size, weight, etc.
    gradientClass?: string; // Optional gradient class (e.g., "bg-gradient-to-r from-violet-400 to-purple-600")
    delay?: number;
}

export function AnimatedText({ text, className = "", gradientClass, delay = 0 }: AnimatedTextProps) {
    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay * i },
        }),
    };

    const child: Variants = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            className={`overflow-hidden flex flex-wrap ${className}`}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {text.split(" ").map((word, index) => (
                <motion.span
                    key={index}
                    className="mr-1.5 inline-block" // Add margin for word spacing
                    variants={child}
                >
                    <span className={gradientClass ? `text-transparent bg-clip-text ${gradientClass}` : ""}>
                        {word}
                    </span>
                </motion.span>
            ))}
        </motion.div>
    );
}
