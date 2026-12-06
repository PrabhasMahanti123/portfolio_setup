"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, MapPin, Send, Linkedin, Github, Copy, MessageSquare, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

export function ContactHologram() {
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
        honeypot: "",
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
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formState),
            })

            const data = await response.json()

            if (response.ok && data.success) {
                setSubmitStatus("success")
                setSubmitMessage(data.message)
                setFormState({ name: "", email: "", subject: "", message: "", honeypot: "" })
            } else {
                setSubmitStatus("error")
                setSubmitMessage(data.error || "Something went wrong.")
            }
        } catch (error) {
            setSubmitStatus("error")
            setSubmitMessage("Network error. Please check connection.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section id="contact" className="py-32 relative overflow-hidden" aria-label="Contact information and form">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs mb-4">
                        <Terminal className="w-3 h-3" />
                        <span>SYSTEM_READY</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4">
                        Initialize <span className="text-primary">Connection</span>
                    </h2>
                    <p className="text-muted-foreground font-mono text-sm max-w-lg mx-auto">
                        &gt; Establish secure communication channel... <br />
                        &gt; Awaiting user input...
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
                    {/* Info Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-lg blur opacity-20" />
                        <Card className="relative bg-black/80 border-primary/20 backdrop-blur-xl">
                            <CardContent className="p-8 space-y-8">
                                <div>
                                    <h3 className="text-xl font-heading font-semibold text-white mb-6 flex items-center gap-2">
                                        <span className="w-2 h-8 bg-primary rounded-full" />
                                        Transmit Data To:
                                    </h3>

                                    <div className="space-y-6">
                                        <div className="group flex items-center gap-4 p-4 rounded-lg border border-white/5 bg-white/5 hover:border-primary/50 transition-colors">
                                            <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                                                <Mail className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-mono text-muted-foreground mb-1">TARGET_EMAIL</p>
                                                <div className="flex items-center gap-2">
                                                    <a href={`mailto:${email}`} className="break-all text-white hover:text-primary transition-colors">{email}</a>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-6 w-6 ml-auto" onClick={handleCopy}>
                                                                <Copy className="w-3 h-3" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>{copied ? "Copied!" : "Copy"}</TooltipContent>
                                                    </Tooltip>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="group flex items-center gap-4 p-4 rounded-lg border border-white/5 bg-white/5 hover:border-primary/50 transition-colors">
                                            <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                                                <MapPin className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-mono text-muted-foreground mb-1">COORDINATES</p>
                                                <p className="text-white">Vizianagaram, AP, India</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-white/10">
                                    <h4 className="font-mono text-xs text-muted-foreground mb-4">SECURE_LINKS:</h4>
                                    <div className="flex gap-4">
                                        {[
                                            { icon: Github, href: "https://github.com/PrabhasMahanti123", label: "Github" },
                                            { icon: Linkedin, href: "https://www.linkedin.com/in/prabhas-naidu-mahanti-995a39284/", label: "LinkedIn" },
                                            { icon: Mail, href: `mailto:${email}`, label: "Email" }
                                        ].map((social, idx) => (
                                            <a
                                                key={idx}
                                                href={social.href}
                                                aria-label={social.label}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-primary hover:text-black hover:border-primary transition-all duration-300"
                                            >
                                                <social.icon className="w-5 h-5" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Holographic Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        {/* HUD Corners */}
                        <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-primary opacity-50" />
                        <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-primary opacity-50" />
                        <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-primary opacity-50" />
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-primary opacity-50" />

                        <Card className="bg-black/80 border-primary/20 backdrop-blur-xl relative overflow-hidden">
                            {/* Scan line animation */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-[10px] w-full animate-scan pointer-events-none" />

                            <CardContent className="p-8">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-mono text-primary">YOUR NAME</label>
                                            <Input
                                                name="name"
                                                placeholder="Enter Name"
                                                value={formState.name}
                                                onChange={handleChange}
                                                required
                                                className="bg-black/50 border-white/10 focus:border-primary font-mono text-sm"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-mono text-primary">YOUR EMAIL ID</label>
                                            <Input
                                                name="email"
                                                type="email"
                                                placeholder="Enter Email Id"
                                                value={formState.email}
                                                onChange={handleChange}
                                                required
                                                className="bg-black/50 border-white/10 focus:border-primary font-mono text-sm"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-mono text-primary">SUBJECT_HEADER</label>
                                        <Input
                                            name="subject"
                                            placeholder="Project Inquiry"
                                            value={formState.subject}
                                            onChange={handleChange}
                                            required
                                            className="bg-black/50 border-white/10 focus:border-primary font-mono text-sm"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-mono text-primary">MESSAGE_BODY</label>
                                        <Textarea
                                            name="message"
                                            placeholder="Enter your transmission..."
                                            rows={5}
                                            value={formState.message}
                                            onChange={handleChange}
                                            required
                                            className="bg-black/50 border-white/10 focus:border-primary font-mono text-sm resize-none"
                                        />
                                    </div>

                                    {/* Spam protection */}
                                    <input type="hidden" name="honeypot" value={formState.honeypot} onChange={handleChange} />

                                    {submitStatus !== "idle" && (
                                        <div className={`p-3 rounded border font-mono text-xs ${submitStatus === "success" ? "bg-green-500/10 border-green-500 text-green-500" : "bg-red-500/10 border-red-500 text-red-500"}`}>
                                            &gt; SYSTEM_MESSAGE: {submitMessage}
                                        </div>
                                    )}

                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-primary/20 hover:bg-primary/40 text-primary border border-primary/50 font-mono tracking-wider group-hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all duration-300"
                                    >
                                        {isSubmitting ? "TRANSMITTING..." : "INITIATE_SEND >>"}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
