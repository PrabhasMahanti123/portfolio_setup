
import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import HashRedirector from "@/components/hash-redirector"
import { TooltipProvider } from "@/components/ui/tooltip"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })

export const metadata: Metadata = {
  title: "Prabhas Naidu Mahanti | Generative AI Engineer",
  description: "Portfolio of Prabhas Naidu Mahanti: Generative AI Engineer building agent orchestration, RAG assistants, and healthcare automation.",
}

import { SmoothScroll } from "@/components/smooth-scroll";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <TooltipProvider>
            <SmoothScroll>
              {children}
            </SmoothScroll>
            <HashRedirector />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
