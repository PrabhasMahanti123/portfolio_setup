"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function HolographicText({
    children,
    className = "",
    as: Component = "span",
}: {
    children: React.ReactNode;
    className?: string;
    as?: "h1" | "h2" | "h3" | "span" | "p";
}) {
    return (
        <Component className={cn("relative inline-block", className)}>
            {/* Red channel */}
            <motion.span
                className="absolute inset-0 text-red-500 opacity-70"
                animate={{
                    x: [-2, 2, -2],
                    y: [1, -1, 1],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{ mixBlendMode: "screen" }}
            >
                {children}
            </motion.span>

            {/* Green channel */}
            <motion.span
                className="absolute inset-0 text-green-500 opacity-70"
                animate={{
                    x: [2, -2, 2],
                    y: [-1, 1, -1],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.1,
                }}
                style={{ mixBlendMode: "screen" }}
            >
                {children}
            </motion.span>

            {/* Blue channel */}
            <motion.span
                className="absolute inset-0 text-blue-500 opacity-70"
                animate={{
                    x: [0, 3, 0],
                    y: [2, 0, 2],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.2,
                }}
                style={{ mixBlendMode: "screen" }}
            >
                {children}
            </motion.span>

            {/* Main text */}
            <span className="relative z-10">{children}</span>
        </Component>
    );
}
