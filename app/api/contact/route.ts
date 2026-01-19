import { Resend } from 'resend';
import { NextRequest, NextResponse } from "next/server"

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message, honeypot } = body

    // Spam protection - honeypot field
    if (honeypot) {
      return NextResponse.json({ success: true, message: "Message sent successfully!" })
    }

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      )
    }

    // Send email using Resend
    if (resend) {
      try {
        await resend.emails.send({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: ['prabhasnaidu2004@gmail.com'],
          subject: `Portfolio Contact: ${subject}`,
          replyTo: email,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
            <hr>
            <p><small>Sent from your portfolio contact form</small></p>
          `,
        });
      } catch (emailError) {
        console.error("Email sending error:", emailError);
        // Continue anyway - log the message
      }
    }

    // Log the contact form submission
    console.log("\n=================================")
    console.log("📧 NEW CONTACT FORM SUBMISSION")
    console.log("=================================")
    console.log(`Name: ${name}`)
    console.log(`Email: ${email}`)
    console.log(`Subject: ${subject}`)
    console.log(`Message: ${message}`)
    console.log(`Time: ${new Date().toLocaleString()}`)
    console.log("=================================\n")

    return NextResponse.json({
      success: true,
      message: resend
        ? "Thank you! Your message has been sent successfully."
        : "Thank you! Message received (Logged to console). Configure Resend to send emails."
    })

  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "Something went wrong. Please try again later or email me directly at prabhasnaidu2004@gmail.com" },
      { status: 500 }
    )
  }
}