"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, type MotionValue } from "framer-motion";

export const TextRevealCard = ({
    text,
    className
}: {
    text: string;
    className?: string;
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.9", "start 0.25"],
    });

    const words = text.split(" ");

    return (
        <div ref={ref} className={className}>
            <p className="flex flex-wrap p-5">
                {words.map((word, i) => {
                    const start = i / words.length;
                    const end = start + (1 / words.length);
                    return (
                        <RevealWord key={i} word={word} progress={scrollYProgress} start={start} end={end} />
                    );
                })}
            </p>
        </div>
    );
};

function RevealWord({ word, progress, start, end }: { word: string; progress: MotionValue<number>; start: number; end: number }) {
    const opacity = useTransform(progress, [start, end], [0.1, 1]);
    return <span className="mr-2 relative"><span className="absolute opacity-10">{word}</span><motion.span style={{ opacity }}>{word}</motion.span></span>;
}
