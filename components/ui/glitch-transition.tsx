"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function GlitchTransition({ children }: { children: React.ReactNode }) {
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsGlitching(true);
            setTimeout(() => setIsGlitching(false), 200);
        }, 8000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative">
            {isGlitching && (
                <>
                    {/* Red channel */}
                    <motion.div
                        className="absolute inset-0 opacity-70 mix-blend-screen"
                        style={{ filter: "hue-rotate(0deg)" }}
                        animate={{
                            x: [-5, 5, -3, 2, 0],
                            opacity: [0.7, 0.5, 0.8, 0.6, 0],
                        }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="text-red-500">{children}</div>
                    </motion.div>

                    {/* Cyan channel */}
                    <motion.div
                        className="absolute inset-0 opacity-70 mix-blend-screen"
                        animate={{
                            x: [5, -5, 3, -2, 0],
                            opacity: [0.7, 0.5, 0.8, 0.6, 0],
                        }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="text-cyan-500">{children}</div>
                    </motion.div>

                    {/* Scan lines */}
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
                        }}
                        animate={{
                            opacity: [0, 0.5, 0],
                        }}
                        transition={{ duration: 0.2 }}
                    />
                </>
            )}
            {children}
        </div>
    );
}
