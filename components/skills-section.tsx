"use client";
import React from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasArrow } from "@/components/ui/canvas-arrow";

const skillsData = {
  languages: [
    { name: "Python", icon: "/icons/python.svg" },
    { name: "Java", icon: "/icons/java.svg" },
    { name: "SQL", icon: "/icons/sql.svg" },
    { name: "HTML5", icon: "/icons/html5.svg" },
    { name: "CSS3", icon: "/icons/css3.svg" },
  ],
  frameworks: [
    { name: "React", icon: "/icons/react.svg" },
    { name: "Tailwind", icon: "/icons/tailwind.svg" },
    { name: "FastAPI", icon: "/icons/fastapi.svg" },
    { name: "LangChain", icon: "/icons/langchain.svg" },
    { name: "Flask", icon: "/icons/flask.svg" },
  ],
  tools: [
    { name: "Git", icon: "/icons/git.svg" },
    { name: "Docker", icon: "/icons/docker.svg" },
    { name: "AWS", icon: "/icons/aws.svg" },
    { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
    { name: "MongoDB", icon: "/icons/mongodb.svg" },
    { name: "Figma", icon: "/icons/figma.svg" },
    { name: "Vercel", icon: "/icons/vercel.svg" },
  ],
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-black w-full">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 to-neutral-500">
            Technical Arsenal
          </h2>
          <p className="mt-4 text-neutral-400 max-w-lg mx-auto">
            Tools and technologies I use to build the future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto">
          <Card
            title="Languages"
            icon={<CanvasArrow className="h-10 w-10 text-emerald-500" />}
            description="The core syntax of my logic."
            skills={skillsData.languages}
            color={[16, 185, 129]}
          >
            <CanvasRevealEffect
              animationSpeed={5.1}
              containerClassName="bg-emerald-900"
              dotSize={2}
            />
          </Card>
          <Card
            title="Frameworks"
            icon={<CanvasArrow className="h-10 w-10 text-pink-500" />}
            description="Building blocks of modern apps."
            skills={skillsData.frameworks}
            color={[236, 72, 153]}
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-pink-900"
              colors={[
                [236, 72, 153],
                [232, 121, 249],
              ]}
              dotSize={2}
            />
          </Card>
          <Card
            title="Tools & Cloud"
            icon={<CanvasArrow className="h-10 w-10 text-cyan-500" />}
            description="Infrastructure and devops."
            skills={skillsData.tools}
            color={[6, 182, 212]}
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-sky-600"
              colors={[[125, 211, 252]]}
              dotSize={2}
            />
          </Card>
        </div>
      </div>
    </section>
  );
}

const Card = ({
  title,
  icon,
  children,
  description,
  skills,
  color,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  description: string;
  skills: { name: string; icon: string }[];
  color: number[];
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-white/[0.2] group/canvas-card flex items-center justify-center dark:border-white/[0.2]  max-w-sm w-full mx-auto p-4 relative h-[30rem] rounded-3xl overflow-hidden bg-black"
    >
      <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 h-full">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full  mx-auto flex items-center justify-center h-full">
          {icon}
        </div>

        <div className="absolute inset-0 z-10 opacity-0 group-hover/canvas-card:opacity-100 transition duration-200 flex flex-col items-center justify-center gap-4 p-4">
          <h2 className="dark:text-white text-3xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-black mt-4 font-bold group-hover/canvas-card:text-white group-hover/canvas-card:-translate-y-2 transition duration-200">
            {title}
          </h2>
          <div className="flex flex-wrap gap-2 justify-center">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className="px-2 py-1 bg-white/10 backdrop-blur-sm rounded-md text-xs font-medium text-white border border-white/20"
                style={{ borderColor: `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0.3)` }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
