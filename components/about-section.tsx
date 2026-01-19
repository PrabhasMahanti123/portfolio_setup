"use client";
import React from 'react';
import { personalData } from '@/lib/data';
import { Brain, Code2, Database, Cpu, Award } from 'lucide-react';
import { ContainerScroll } from "./ui/container-scroll-animation";
import { TextRevealCard } from "./ui/text-reveal-card";

export function AboutSection() {
  return (
    <section id="about" className="overflow-hidden bg-slate-950">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-4xl font-semibold text-white mb-8">
              Unveiling the <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-500">
                Architect of Intelligence
              </span>
            </h2>
          </>
        }
      >
        <div className="w-full h-full flex flex-col items-center justify-center bg-black/80 p-8 rounded-3xl overflow-hidden">
          <TextRevealCard
            text="Decoding Complexity"
            revealText="Designing The Future"
            className="mb-8 w-full border-none bg-transparent"
          />

          <p className="text-neutral-300 text-lg md:text-xl leading-relaxed text-center max-w-4xl mx-auto mb-12">
            {personalData.about}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10 hover:border-violet-500/50 transition-colors">
              <Brain className="w-8 h-8 text-violet-400 mb-2" />
              <span className="text-2xl font-bold text-white">1.5+</span>
              <span className="text-sm text-neutral-400">Years Exp.</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10 hover:border-cyan-500/50 transition-colors">
              <Code2 className="w-8 h-8 text-cyan-400 mb-2" />
              <span className="text-2xl font-bold text-white">10+</span>
              <span className="text-sm text-neutral-400">Projects</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10 hover:border-emerald-500/50 transition-colors">
              <Award className="w-8 h-8 text-emerald-400 mb-2" />
              <span className="text-2xl font-bold text-white">5+</span>
              <span className="text-sm text-neutral-400">Certified</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-white/10 hover:border-pink-500/50 transition-colors">
              <Cpu className="w-8 h-8 text-pink-400 mb-2" />
              <span className="text-2xl font-bold text-white">Gen AI</span>
              <span className="text-sm text-neutral-400">Developer</span>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
