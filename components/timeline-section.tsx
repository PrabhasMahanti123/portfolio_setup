"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Brain, Award, GraduationCap, Rocket, Sparkles, Calendar } from "lucide-react"
import { TracingBeam } from "@/components/ui/tracing-beam"
import { experienceData } from "@/lib/data"

type TimelineItem = {
  id: number
  date: string
  title: string
  company: string
  description: string
  skills: string[]
}

const iconForTitle = (title: string) => {
  if (title.toLowerCase().includes("engineer")) return <Briefcase className="h-6 w-6" />
  if (title.toLowerCase().includes("ai") || title.toLowerCase().includes("ml")) return <Brain className="h-6 w-6" />
  if (title.toLowerCase().includes("intern")) return <Award className="h-6 w-6" />
  if (title.toLowerCase().includes("student") || title.toLowerCase().includes("bachelor")) return <GraduationCap className="h-6 w-6" />
  return <Rocket className="h-6 w-6" />
}

export function TimelineSection() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden" aria-label="Professional experience timeline">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Career Path</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A timeline of my professional experience and career milestones
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6" />
        </motion.div>

        <TracingBeam className="px-6">
          <div className="relative max-w-2xl mx-auto pt-4 antialiased">
            {experienceData.map((item, index) => (
              <div key={index} className="mb-10 relative">
                <TimelineCard
                  item={item}
                  index={index}
                  isLeft={true}
                  isLast={index === experienceData.length - 1}
                />
              </div>
            ))}
          </div>
        </TracingBeam>
      </div>
    </section>
  )
}

function TimelineCard({
  item,
  index,
  isLeft,
  isLast,
}: {
  item: any
  index: number
  isLeft: boolean
  isLast: boolean
}) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.5 })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative flex flex-col md:flex-row items-start gap-8"
    >
      {/* We can remove the complex beam logic from here and just keep the card content since TracingBeam handles the visual connector */}

      {/* Icon Badge next to content */}
      <div className="absolute -left-[54px] top-6 z-20 flex items-center justify-center">
        <div className="h-10 w-10 rounded-full bg-slate-900 flex items-center justify-center border border-neutral-700 shadow-xl">
          <div className="text-emerald-500 scale-75">
            {iconForTitle(item.title)}
          </div>
        </div>
      </div>

      <Card className="glass-strong hover:bg-primary/5 transition-all duration-500 border-primary/20 hover:border-primary/40 group overflow-hidden w-full">
        <CardContent className="p-6 md:p-8 relative">
          {/* Date Badge */}
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-primary" />
            <Badge variant="outline" className="border-primary/30 bg-primary/5">
              {item.date}
            </Badge>
          </div>

          {/* Title & Company */}
          <h3 className="text-xl md:text-2xl font-heading font-bold mb-2 group-hover:gradient-text transition-all duration-300 text-white">
            {item.title}
          </h3>
          <p className="text-primary font-semibold mb-4 flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            {item.company}
          </p>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
            {item.description}
          </p>

          {/* Skills */}
          {item.skills && (
            <div className="flex flex-wrap gap-2">
              {item.skills.map((skill: string, skillIndex: number) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-xs"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
