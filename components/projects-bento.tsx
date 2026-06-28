
"use client";
import React from "react";
import { projectsData } from "@/lib/data";
import { PinContainer } from "./ui/3d-pin";
import { TiltCard } from "./ui/tilt-card";
import { Badge } from "./ui/badge";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";



export function ProjectsBento() {
    return (
        <div id="projects" className="py-24 relative z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-500 pb-2">
                        Featured Projects
                    </h2>
                    <p className="text-neutral-400 mt-4 max-w-lg mx-auto">
                        A selection of my best work in AI and Web Development.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-16 mt-20">
                    {projectsData.map((project) => (
                        <div key={project.id} className="h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]">
                            <TiltCard>
                                <PinContainer
                                    title={project.link}
                                    href={project.link}
                                >
                                    <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem]">
                                        <h3 className="max-w-xs !pb-2 !m-0 font-bold  text-base text-slate-100">
                                            {project.title}
                                        </h3>
                                        <div className="text-base !m-0 !p-0 font-normal">
                                            <span className="text-slate-500 ">
                                                {project.description}
                                            </span>
                                        </div>
                                        <div className={cn("flex flex-1 w-full rounded-lg mt-4 bg-gradient-to-br", project.gradient || "from-violet-500 via-purple-500 to-blue-500")} />

                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {project.tags.map((tag) => (
                                                <span key={tag} className="text-xs text-cyan-500 bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/20">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </PinContainer>
                            </TiltCard>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
