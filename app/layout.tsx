import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Khmer } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _khmer = Khmer({ subsets: ["khmer"], weight: "400" })

export const metadata: Metadata = {
  title: "ShopHub - Modern Shopping Experience",
  description: "Discover amazing products with ShopHub. Fast, reliable, and customer-friendly shopping platform.",
  generator: "v0.app",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased flex flex-col min-h-screen`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
