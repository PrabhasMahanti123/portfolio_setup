"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, MapPin, Send, Linkedin, Github, Copy, Sparkles, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [submitMessage, setSubmitMessage] = useState("")
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "", // Spam protection
  })
  const [copied, setCopied] = useState(false)
  const email = "prabhasnaidu2004@gmail.com"

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const fakeEmails = ["test@test.com", "abc@abc.com", "example@example.com", "user@user.com"];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Frontend email validation
    if (!emailRegex.test(formState.email)) {
      setSubmitStatus("error")
      setSubmitMessage("Please enter a valid email address.")
      setIsSubmitting(false)
      return
    }
    if (fakeEmails.includes(formState.email.toLowerCase())) {
      setSubmitStatus("error")
      setSubmitMessage("Please enter a real email address.")
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus("success")
        setSubmitMessage(data.message)
        // Reset form
        setFormState({
          name: "",
          email: "",
          subject: "",
          message: "",
          honeypot: "",
        })
      } else {
        setSubmitStatus("error")
        setSubmitMessage(data.error || "Something went wrong. Please try again.")
      }
    } catch (error) {
      setSubmitStatus("error")
      setSubmitMessage("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const socialLinks = [
    { href: "https://github.com/PrabhasMahanti123", icon: <Github className="h-5 w-5" />, label: "GitHub", color: "hover:text-gray-900 dark:hover:text-white" },
    { href: "https://www.linkedin.com/in/prabhas-naidu-mahanti-995a39284/", icon: <Linkedin className="h-5 w-5" />, label: "LinkedIn", color: "hover:text-blue-600" },
    { href: "mailto:prabhasnaidu2004@gmail.com", icon: <Mail className="h-5 w-5" />, label: "Email", color: "hover:text-red-500" },
  ]

  return (
    <section id="contact" className="py-32 relative overflow-hidden" aria-label="Contact information and form">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl" />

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
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Let's Connect</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Have a project in mind or want to chat? Feel free to reach out. I'm always open to discussing new projects,
            creative ideas, or opportunities to be part of your vision.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6" />
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            <Card className="glass-strong border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-heading font-semibold mb-8 gradient-text">Contact Information</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 group">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-heading font-semibold mb-1">Email</h4>
                      <div className="flex items-center gap-2">
                        <a
                          href={`mailto:${email}`}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {email}
                        </a>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              aria-label="Copy email"
                              onClick={handleCopy}
                              className="h-8 w-8"
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            {copied ? "Copied!" : "Copy"}
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold mb-1">Location</h4>
                      <p className="text-sm text-muted-foreground">
                        Vizianagaram, Andhra Pradesh, India
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border/50">
                    <h4 className="font-heading font-semibold mb-4">Connect</h4>
                    <div className="flex items-center gap-3">
                      {socialLinks.map((link, index) => (
                        <motion.a
                          key={index}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`p-3 rounded-2xl glass hover:bg-primary/10 transition-all duration-300 ${link.color}`}
                          aria-label={link.label}
                          whileHover={{ y: -5, scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {link.icon}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decorative Element */}
            <motion.div
              className="hidden lg:block p-8 rounded-3xl glass relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
              <div className="relative z-10">
                <Sparkles className="w-12 h-12 text-primary mb-4" />
                <h4 className="text-xl font-heading font-bold mb-2">Let's build something amazing together!</h4>
                <p className="text-muted-foreground">I'm always excited to work on innovative projects and collaborate with talented people.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <Card className="glass-strong border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-heading font-semibold mb-6 gradient-text">Send Me a Message</h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className="glass border-primary/20 focus:border-primary/40"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="glass border-primary/20 focus:border-primary/40"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="What's this about?"
                      required
                      value={formState.subject}
                      onChange={handleChange}
                      className="glass border-primary/20 focus:border-primary/40"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your project..."
                      rows={5}
                      required
                      value={formState.message}
                      onChange={handleChange}
                      className="glass border-primary/20 focus:border-primary/40 resize-none"
                    />
                  </div>

                  {/* Honeypot field for spam protection */}
                  <div className="hidden">
                    <input
                      name="honeypot"
                      value={formState.honeypot}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Success/Error Messages */}
                  {submitStatus === "success" && (
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl">
                      <p className="text-sm text-green-600 dark:text-green-400">{submitMessage}</p>
                    </div>
                  )}
                  {submitStatus === "error" && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                      <p className="text-sm text-red-600 dark:text-red-400">{submitMessage}</p>
                    </div>
                  )}

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      className="w-full gap-2 bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 transition-all duration-300"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
