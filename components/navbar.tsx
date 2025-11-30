"use client"

import Link from "next/link"
import { Button } from "./ui/button"
import { signOut } from "firebase/auth"
import { auth } from "@/app/firebase/config"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
            Q
          </div>
          <span className="hidden sm:inline font-bold text-foreground">Quiz Challenge</span>
        </Link>
        {/* Logout Button */}
        <Link href="/leaderboard" className="mr-4 font-medium text-primary hover:underline">
          Leaderboard
        </Link>
        <Button onClick={()=>signOut(auth)} variant="destructive" size="sm">
          Log Out
        </Button>
      </div>
    </nav>
  )
}
