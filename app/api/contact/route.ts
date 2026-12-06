import { Resend } from "resend"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message, honeypot } = await request.json()
    if (honeypot) return NextResponse.json({ success: true, message: "Message received." })
    if ([name, email, subject, message].some(value => typeof value !== "string" || !value.trim()) || name.length > 200 || email.length > 254 || subject.length > 300 || message.length > 10000) {
      return NextResponse.json({ error: "Please complete all fields within the allowed length." }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
    }
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: "Contact form unavailable. Please email prabhasnaidu2004@gmail.com directly." }, { status: 503 })
    }
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
      to: ["prabhasnaidu2004@gmail.com"],
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    if (error) return NextResponse.json({ error: "Message could not be sent. Please email me directly." }, { status: 502 })
    return NextResponse.json({ success: true, message: "Thank you! Your message has been sent." })
  } catch {
    return NextResponse.json({ error: "Unable to process the message. Please email me directly." }, { status: 400 })
  }
}
