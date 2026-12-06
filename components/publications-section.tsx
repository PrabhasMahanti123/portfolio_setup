"use client"

import React from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, FileText, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function PublicationsSection() {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section id="publications" className="py-32 relative overflow-hidden" aria-label="Publications">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <FileText className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Research</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4">
            <span className="gradient-text">Publications</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Here are my academic and professional publications
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="max-w-3xl mx-auto" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="glass-strong border-primary/20 hover:border-primary/40 transition-all duration-500 group">
              <CardContent className="p-8 relative overflow-hidden">
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Publication Icon */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-300">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                      <a
                        href="https://doi.org/10.1109/TEMSCON-ASPAC59527.2023.10531394"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline flex items-center gap-2"
                      >
                        Handwritten Digit Recognition using Convolutional Neural Network
                        <ExternalLink className="h-5 w-5 inline-block group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      </a>
                    </h3>

                    <div className="space-y-2 mb-4">
                      <p className="text-sm font-medium text-foreground">
                        Prabhas Mahanti, et al.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Technology & Engineering Management Conference - Asia Pacific (TEMSCON-ASPAC), IEEE
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <Badge variant="outline" className="border-primary/30 bg-primary/5">
                        Published: 2024
                      </Badge>
                      <span className="flex items-center gap-1">
                        DOI:{" "}
                        <a
                          href="https://doi.org/10.1109/TEMSCON-ASPAC59527.2023.10531394"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          10.1109/AIDE57418.2024.10531394
                        </a>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Accent Line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}