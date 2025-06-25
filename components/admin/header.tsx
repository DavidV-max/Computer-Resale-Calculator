"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Search, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import Link from "next/link"

// Same animated calculator component from the front page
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
          <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="#3B82F6" />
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

export default function AdminHeader() {
  const router = useRouter()

  const handleLogout = () => {
    // Clear the authentication cookie
    document.cookie = "admin_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    // Redirect to login page
    router.push("/admin/login")
  }

  return (
    <header className="bg-white border-b border-gray-200 py-3 px-4 flex items-center justify-between">
      {/* Added animated calculator logo in header */}
      <Link href="/admin/dashboard" className="flex items-center mr-4">
        <div className="bg-indigo-100 p-2 rounded-full mr-2">
          <AnimatedCalculatorLogo className="h-5 w-5 text-indigo-600" />
        </div>
      </Link>

      <div className="relative w-64">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search..."
          className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center space-x-4">
        <button className="relative p-2 text-slate-500 hover:text-blue-600 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center space-x-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Admin" />
            <AvatarFallback className="bg-blue-100 text-blue-700">AD</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>

        <Button variant="ghost" size="icon" onClick={handleLogout}>
          <LogOut className="h-5 w-5" />
          <span className="sr-only">Sign out</span>
        </Button>
      </div>
    </header>
  )
}
