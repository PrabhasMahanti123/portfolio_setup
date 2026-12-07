
import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./portfolio.css"
import "./motion.css"
import "./transitions.css"
import "./journey.css"
import "./atelier.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })

export const metadata: Metadata = {
  title: "Prabhas Naidu Mahanti | Generative AI Engineer",
  description: "Portfolio of Prabhas Naidu Mahanti: Generative AI Engineer building agent orchestration, RAG assistants, and healthcare automation.",
}



export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
