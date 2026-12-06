"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, Send } from "lucide-react"
import { AnimatedWords } from "./animated-words"
import { personalData } from "@/lib/data"

export function PortfolioContact() {
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; message: string } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form).entries())
    setSubmitting(true)
    setFeedback(null)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 20000)
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields), signal: controller.signal,
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.error || "Unable to send. Please email me directly.")
      setFeedback({ kind: "success", message: result.message || "Thanks! Your message has been sent." })
      form.reset()
    } catch (error) {
      setFeedback({ kind: "error", message: error instanceof Error && error.name !== "AbortError" ? error.message : "Connection timed out. Please email me directly." })
    } finally {
      clearTimeout(timeout)
      setSubmitting(false)
    }
  }

  return <section id="contact" className="section contact-section" aria-labelledby="contact-title">
    <div className="wrap contact-grid">
      <div data-reveal>
        <p className="eyebrow">04 / GET IN TOUCH</p>
        <h2 id="contact-title"><AnimatedWords text="Have something" /><br /><AnimatedWords text="in mind?" /></h2>
        <p className="section-intro">Let’s talk about AI systems, interesting problems, or your next project.</p>
        <a className="contact-email" href={`mailto:${personalData.email}`}>{personalData.email}<ArrowUpRight size={20} aria-hidden="true" /></a>
        <p className="small-note">You can also reach me directly by email.</p>
      </div>
      <form data-reveal data-delay="100" className="contact-form" action="/api/contact" method="post" onSubmit={handleSubmit} aria-label="Send a message" aria-busy={submitting}>
        <div className="form-row">
          <div className="field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required maxLength={200} /></div>
          <div className="field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></div>
        </div>
        <div className="field"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" placeholder="What would you like to discuss?" required maxLength={300} /></div>
        <div className="field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={4} placeholder="Tell me a little about it…" required maxLength={10000} /></div>
        <input type="hidden" name="honeypot" defaultValue="" />
        {feedback ? <p className={`form-feedback ${feedback.kind}`} role={feedback.kind === "error" ? "alert" : "status"}>{feedback.message}</p> : null}
        <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? "Sending…" : "Send message"}<Send size={16} aria-hidden="true" /></button>
      </form>
    </div>
  </section>
}
