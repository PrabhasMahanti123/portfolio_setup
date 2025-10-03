"use client"

import type React from "react"
import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Award, 
  ExternalLink, 
  Calendar,
  CheckCircle,
  Sparkles,
  Star,
  ArrowRight,
  Shield,
  Zap
} from "lucide-react"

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
  const [activeCert, setActiveCert] = useState<number | null>(null)

  const certifications: Certification[] = [
    {
      id: 1,
      title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      issuer: "Oracle",
      issueDate: "September 09, 2025",
      description: "Certified in building, tracing, evaluating, and deploying LLM applications using OCI Generative AI Service, with expertise in RAG, Semantic Search, Vector databases, and LangChain.",
      url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=EF409B8D47E617C042E02B852018EAE2CDA3F477605542F69DAA858714887272",
      icon: <Shield className="h-6 w-6" />,
      color: "text-red-500",
      skills: ["Large Language Models", "OCI Generative AI", "RAG", "Vector Databases", "LangChain", "Semantic Search"]
    },
    {
      id: 2,
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      issueDate: "September 2024",
      description: "Foundational understanding of AWS Cloud concepts, services, security, architecture, pricing, and support to build secure and robust cloud applications.",
      url: "https://www.credly.com/badges/e99e7df5-9928-449a-9034-a8c03d6275f6/linked_in_profile",
      icon: <Award className="h-6 w-6" />,
      color: "text-orange-500",
      skills: ["AWS Cloud", "Cloud Architecture", "Security", "Cost Management", "Well-Architected Framework"]
    }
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
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      },
    },
  }

  const handleCertClick = (url: string) => {
    // Open in popup window
    const popup = window.open(
      url,
      'certification',
      'width=1000,height=700,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no'
    )
    
    if (popup) {
      popup.focus()
    }
  }

  return (
    <section id="certifications" className="py-20 relative overflow-hidden" aria-label="Professional certifications">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="relative">
              <Award className="h-8 w-8 text-primary animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping" />
            </div>
            <Badge variant="outline" className="text-sm font-medium border-primary/30 text-primary">
              Professional Credentials
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Professional certifications that validate my expertise in cloud technologies and AI/ML
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Main Card */}
              <div className="relative p-8 rounded-3xl bg-white/80 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 shadow-lg transition-all duration-500 hover:shadow-xl">
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/10 rounded-full blur-sm group-hover:bg-primary/20 transition-colors duration-300" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-primary/5 rounded-full blur-sm" />
                
                {/* Certification Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 ${cert.color} shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                    {cert.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-foreground leading-tight">{cert.title}</h3>
                      <div className="flex items-center gap-1">
                        {[...Array(3)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                    <p className="text-lg font-semibold text-primary mb-1">{cert.issuer}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{cert.issueDate}</span>
                      </div>
                      {cert.expirationDate && (
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          <span>{cert.expirationDate}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>


                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Key Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  onClick={() => handleCertClick(cert.url)}
                  className="w-full group/btn"
                  variant="outline"
                >
                  <span className="flex items-center gap-2">
                    View Certificate
                    <ExternalLink className="h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                  </span>
                </Button>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/60 to-primary/40 rounded-b-3xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-6 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">{certifications.length} Certifications</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Cloud & AI Focus</span>
            </div>
            <div className="w-px h-6 bg-white/20" />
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
