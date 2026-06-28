"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ExternalLink, Github, Code2, Database, Brain, Sparkles, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Project = {
  id: number
  title: string
  description: string
  tags: string[]
  githubUrl: string
  icon: React.ReactNode
  gradient: string
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const projects: Project[] = [
    {
      id: 1,
      title: "Medicare Formulary Extractor",
      description: "An agentic health-tech extraction pipeline utilizing LangGraph, Playwright, and AWS Bedrock to retrieve Medicare plan data. Routes dynamically between direct API, browser automation, and LLM page parsing.",
      tags: ["LangGraph", "Playwright", "AWS Bedrock", "MCP", "Python"],
      githubUrl: "https://github.com/PrabhasMahanti123/formulary_automation",
      icon: <Sparkles className="h-8 w-8" />,
      gradient: "from-orange-500 to-amber-500"
    },
    {
      id: 2,
      title: "MaestroFlow",
      description: "A hybrid hierarchical multi-agent orchestrator utilizing LangGraph and FastAPI. Decomposes user requests into execution plans, driving specialized agents with real-time SSE logs on a responsive web dashboard.",
      tags: ["LangGraph", "FastAPI", "Python", "LangChain"],
      githubUrl: "https://github.com/PrabhasMahanti123/MaestroFlow",
      icon: <Terminal className="h-8 w-8" />,
      gradient: "from-teal-500 to-emerald-500"
    },
    {
      id: 3,
      title: "MedGPT",
      description:
        "Conversational AI assistant that analyzes medical symptoms and recommends nearby doctors in Chennai using advanced NLP and location-based services.",
      tags: ["Python", "SQL", "Streamlit", "AWS Bedrock", "Langchain"],
      githubUrl: "https://github.com/PrabhasMahanti123/MedGPT",
      icon: <Brain className="h-8 w-8" />,
      gradient: "from-violet-500 to-fuchsia-500"
    },
    {
      id: 4,
      title: "Q&A Chatbot for Government Schemes",
      description: "Intelligent chatbot providing instant information about government schemes and programs, making public services more accessible to citizens.",
      tags: ["Python", "Langchain", "Mistral", "Streamlit"],
      githubUrl: "https://github.com/PrabhasMahanti123/mistral_api/tree/main",
      icon: <Database className="h-8 w-8" />,
      gradient: "from-fuchsia-500 to-pink-500"
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-32 relative overflow-hidden" aria-label="Projects showcase">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-violet-500/5 to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-violet-500/20 backdrop-blur-sm mb-6">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Work
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-heading font-black mb-6">
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Innovative solutions built with cutting-edge technologies
          </p>
        </motion.div>

        {/* Projects Grid - Card-based without images */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full p-8 rounded-3xl bg-gradient-to-br from-background/50 to-background/30 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${project.gradient} shadow-lg mb-6 text-white`}>
                  {project.icon}
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-4">
                  <h3 className="text-2xl font-heading font-bold group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-cyan-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed min-h-[100px]">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="secondary"
                        className="bg-white/5 border border-white/10 hover:border-violet-500/40 transition-colors duration-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="pt-6">
                    <Button
                      variant="outline"
                      size="sm"
                      className={`w-full gap-2 border-2 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent border-white/10 hover:border-violet-500/40 group/btn`}
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 text-foreground" />
                        <span className="text-foreground">View on GitHub</span>
                        <ExternalLink className="h-4 w-4 text-foreground group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Bottom Accent */}
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            Want to see more of my work?
          </p>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-violet-500/30 hover:border-violet-500/60 hover:bg-violet-500/10 backdrop-blur-sm"
            asChild
          >
            <a href="https://github.com/PrabhasMahanti123" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Github className="h-5 w-5" />
              Visit My GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
