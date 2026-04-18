"use client"

import Link from "next/link"
import { Search, BookOpen, Menu, UserCircle, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSession, signOut } from "next-auth/react"

export default function Navbar() {
  const { data: session, status } = useSession()

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold tracking-tight text-gray-900">ExamPrep Hub</span>
          </Link>
        </div>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 items-center justify-center max-w-sm mx-4">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <input
              type="search"
              placeholder="Search exams, subjects, notes..."
              className="w-full rounded-full border border-gray-300 bg-gray-50 pl-9 pr-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <Link href="/exams" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Exams
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Dashboard
          </Link>
          <div className="flex items-center space-x-2 ml-4">
            {status === "loading" ? (
              <div className="h-8 w-24 bg-gray-200 animate-pulse rounded-md" />
            ) : session ? (
              <>
                <Link href="/profile" passHref>
                  <Button variant="ghost" size="sm" className="hidden sm:flex text-gray-700 hover:text-blue-600">
                    <UserCircle className="w-4 h-4 mr-2" />
                    {session.user?.name || "Profile"}
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => signOut({ callbackUrl: '/' })}
                >
                  <LogOut className="w-4 h-4 mr-2" /> Sign out
                </Button>
              </>
            ) : (
              <>
                <Link href="/login" passHref>
                  <Button variant="ghost" size="sm">Log in</Button>
                </Link>
                <Link href="/register" passHref>
                  <Button size="sm">Sign up</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="flex md:hidden items-center justify-end">
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </div>
      </div>
    </nav>
  )
}
