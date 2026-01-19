"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <>
            {/* Top progress bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 origin-left z-50"
                style={{ scaleX }}
            />

            {/* Circular progress indicator */}
            <div className="fixed bottom-8 right-8 z-50 hidden md:block">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 100 100">
                    <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="8"
                    />
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        style={{
                            pathLength: scrollYProgress,
                        }}
                        strokeDasharray="0 1"
                    />
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="50%" stopColor="#8b5cf6" />
                            <stop offset="100%" stopColor="#ec4899" />
                        </linearGradient>
                    </defs>
                </svg>
                <motion.div
                    className="absolute inset-0 flex items-center justify-center text-white text-xs font-mono"
                    style={{
                        opacity: useSpring(scrollYProgress, { stiffness: 100, damping: 30 }),
                    }}
                >
                    <motion.span>
                        {scrollYProgress.get() ? Math.round(scrollYProgress.get() * 100) : 0}%
                    </motion.span>
                </motion.div>
            </div>
        </>
    );
}
