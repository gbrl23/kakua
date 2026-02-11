"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function FuturisticGrid() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div className="fixed inset-0 z-0 bg-black overflow-hidden perspective-[1000px]">
            {/* The Perspective Floor */}
            <div
                className="absolute inset-x-0 bottom-0 h-[100%] origin-bottom"
                style={{
                    transform: "rotateX(60deg)",
                    background: "linear-gradient(to top, rgba(0, 255, 38, 0.05) 0%, transparent 80%)"
                }}
            >
                {/* Horizontal Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,255,38,0.1)_1px,transparent_1px)] bg-[size:100%_40px] animate-grid-move" />

                {/* Vertical Lines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,255,38,0.1)_1px,transparent_1px)] bg-[size:40px_100%]" />

                {/* Intense Layered Glows */}
                <motion.div
                    animate={{ opacity: [0.5, 0, 0, 0.5] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,4,255,0.4),transparent_60%)]"
                />
                <motion.div
                    animate={{ opacity: [0, 0.4, 0, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(0,255,38,0.3),transparent_60%)]"
                />
                <motion.div
                    animate={{ opacity: [0, 0, 0.4, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(255,247,0,0.3),transparent_60%)]"
                />

                {/* Core Bloom (Stronger center light) */}
                <motion.div
                    animate={{ opacity: [0.8, 0, 0, 0.8] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-secondary/30 blur-[100px] rounded-full"
                />
                <motion.div
                    animate={{ opacity: [0, 0.6, 0, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/30 blur-[100px] rounded-full"
                />
                <motion.div
                    animate={{ opacity: [0, 0, 0.6, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/30 blur-[100px] rounded-full"
                />
            </div>

            {/* Top Fade */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-transparent z-10" />

            {/* Random Moving "Data" Particles */}
            {mounted && [...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        opacity: 0,
                        y: "100%",
                        x: `${Math.random() * 100}%`,
                        scale: Math.random() * 2
                    }}
                    animate={{
                        opacity: [0, 0.5, 0],
                        y: "-20%",
                    }}
                    transition={{
                        duration: 3 + Math.random() * 5,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "linear"
                    }}
                    className="absolute w-1 h-32 bg-gradient-to-t from-primary/40 to-transparent blur-sm z-5"
                />
            ))}

        </div>
    );
}
