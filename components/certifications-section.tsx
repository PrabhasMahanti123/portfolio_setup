"use client"

import type React from "react"
import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Award, Calendar, Sparkles, ArrowRight } from "lucide-react"
import { certificationsData } from "@/lib/data"
import { CardContainer, CardBody, CardItem } from "./ui/3d-card"
import { Spotlight } from "./ui/spotlight"

// Use static SVG logo files in public/ for better fidelity and consistent sizing.
// Files: /aws-logo.svg and /oracle-logo.svg

type Certification = {
  id: number
  title: string
  issuer: string
  issueDate: string
  expirationDate?: string
  description: string
  url: string
  icon: React.ReactNode
  color: string
  skills: string[]
}

export function CertificationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <section id="certifications" className="py-32 relative overflow-hidden" aria-label="Professional certifications">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />
      <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Award className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium">Professional Credentials</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            <span className="gradient-text">Certifications</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Professional certifications that validate my expertise in cloud technologies and AI/ML
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {certificationsData.map((cert) => (
            <CardContainer key={cert.id} className="inter-var w-full h-full">
              <CardBody className="relative group/card w-full h-full rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-200">
                <Spotlight
                  className="h-full rounded-xl"
                  spotlightColor="rgba(255, 255, 255, 0.25)"
                >
                  <div className="relative z-10 flex flex-col h-full p-6">
                    {/* Header band: uses the blank area inside the card to host a centered badge */}
                    <div className="w-full mb-6">
                      <div className="mx-auto flex items-center justify-center h-36 w-full max-w-[560px] rounded-2xl bg-black/30">
                        {cert.issuer?.toLowerCase().includes("amazon") ? (
                          <img src="/aws-logo.svg" alt="AWS logo" className="h-28 w-28 object-contain rounded-full shadow-lg" />
                        ) : cert.issuer?.toLowerCase().includes("oracle") ? (
                          <img src="/oracle-logo.svg" alt="Oracle logo" className="h-28 w-28 object-contain rounded-full shadow-lg" />
                        ) : (
                          <div className="h-28 w-28 flex items-center justify-center rounded-full bg-white/5 shadow-lg">
                            <cert.icon className="h-10 w-10" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Header content (title, issuer, date) placed under the header band */}
                    <div className="flex items-start gap-6 mb-6">
                      <div className="flex-1">
                        <CardItem translateZ={60} className="text-xl md:text-2xl font-heading font-bold text-white leading-tight mb-2">
                          {cert.title}
                        </CardItem>
                        <CardItem translateZ={40} className="text-lg font-semibold gradient-text mb-2">
                          {cert.issuer}
                        </CardItem>
                        <CardItem translateZ={30} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{cert.issueDate}</span>
                        </CardItem>
                      </div>
                    </div>

                    <CardItem translateZ={40} className="text-muted-foreground leading-relaxed mb-6">
                      {cert.description}
                    </CardItem>

                    <div className="mt-auto">
                      <CardItem translateZ={30} className="flex flex-wrap gap-2 mb-6">
                        {cert.skills.map((skill, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs bg-primary/10 border border-primary/20">
                            {skill}
                          </Badge>
                        ))}
                      </CardItem>

                      <div className="flex justify-end">
                        <CardItem
                          translateZ={20}
                          as={Link}
                          href={cert.url}
                          target="_blank"
                          className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold"
                        >
                          View Credential
                        </CardItem>
                      </div>
                    </div>
                  </div>
                </Spotlight>
              </CardBody>
            </CardContainer>
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-6 p-6 rounded-2xl glass-strong">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">{certificationsData.length} Certifications</span>
            </div>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Cloud & AI Focus</span>
            </div>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <ArrowRight className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Always Learning</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
