"use client";
import React from "react";
import { LampContainer } from "./ui/lamp";
import { TypewriterEffect } from "./ui/typewriter-effect";
import { HolographicText } from "./ui/holographic-text";
import { GlitchTransition } from "./ui/glitch-transition";
import { Particles } from "./ui/particles";
import { motion } from "framer-motion";
import { Button } from "./ui/moving-border";
import { ArrowRight, Download } from "lucide-react";

export function HeroNew() {
    const words = [
        {
            text: "Prabhas Naidu",
        },
        {
            text: "Mahanti",
        },
    ];

    return (
        <div id="home"><LampContainer>
            <Particles count={30} />
            <GlitchTransition>
                <motion.h1
                    initial={{ opacity: 0.5, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.3,
                        duration: 0.8,
                        ease: "easeInOut",
                    }}
                    className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
                >
                    <div className="flex justify-center items-center">
                        <TypewriterEffect words={words} className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500" cursorClassName="bg-cyan-500" />
                    </div>
                    <div className="text-2xl md:text-4xl font-light mt-4 h-12">
                        <HolographicText className="text-cyan-500">
                            Generative AI Engineer
                        </HolographicText>
                    </div>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 items-center mt-12"
                >
                    <Button
                        borderRadius="1.75rem"
                        className="bg-slate-900 text-white border-neutral-200 dark:border-slate-800"
                        onClick={() => {
                            const projectsSection = document.getElementById("projects");
                            if (projectsSection) {
                                projectsSection.scrollIntoView({ behavior: "smooth" });
                            }
                        }}
                    >
                        View Projects <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <a href="/Prabhas_Naidu_GenAI_Resume.pdf" download="Prabhas_Naidu_GenAI_Resume.pdf">
                        <Button
                            as="span"
                            borderRadius="1.75rem"
                            className="bg-slate-900 text-white border-neutral-200 dark:border-slate-800"
                        >
                            Download Resume <Download className="ml-2 h-4 w-4" />
                        </Button>
                    </a>
                </motion.div>
            </GlitchTransition>
        </LampContainer></div>
    );
}
