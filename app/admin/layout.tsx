"use client"

import type React from "react"
import { Inter } from "next/font/google"
import { useState, useEffect } from "react"
import "../globals.css"

const inter = Inter({ subsets: ["latin"] })

// Animated calculator component from the front page
function AnimatedCalculatorLogo({ className }: { className?: string }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    // Animate every 3 seconds
    const interval = setInterval(() => {
      setAnimate(true)
      setTimeout(() => setAnimate(false), 1000)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`${className} relative`}>
      <div className={`transition-all duration-500 ${animate ? "scale-110 rotate-12" : ""}`}>
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
          <rect x="4" y="2" width="16" height="20" rx="2" stroke="white" strokeWidth="2" fill="#3B82F6" />
          <rect x="7" y="5" width="10" height="3" rx="1" fill="white" />
          <rect x="7" y="10" width="2" height="2" rx="0.5" fill="white" />
          <rect x="11" y="10" width="2" height="2" rx="0.5" fill="white" />
          <rect x="15" y="10" width="2" height="2" rx="0.5" fill="white" />
          <rect x="7" y="14" width="2" height="2" rx="0.5" fill="white" />
          <rect x="11" y="14" width="2" height="2" rx="0.5" fill="white" />
          <rect x="15" y="14" width="2" height="2" rx="0.5" fill="white" />
          <rect x="7" y="18" width="2" height="2" rx="0.5" fill="white" />
          <rect x="11" y="18" width="6" height="2" rx="0.5" fill="white" />
        </svg>
      </div>
      <div
        className={`absolute -inset-1 bg-blue-500 rounded-full blur-md opacity-0 
        ${animate ? "opacity-30" : ""} transition-opacity duration-500`}
      ></div>
    </div>
  )
}

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Very top admin panel header with animated calculator logo */}
        <div className="bg-slate-800 text-white p-2 flex items-center">
          <div className="flex items-center gap-2">
            <AnimatedCalculatorLogo className="h-6 w-6" />
            <span className="font-medium">Admin Panel</span>
          </div>

          {/* Timestamp to verify deployment */}
          <div className="ml-auto text-xs opacity-70">Updated: {new Date().toISOString()}</div>
        </div>

        {children}
      </body>
    </html>
  )
}
