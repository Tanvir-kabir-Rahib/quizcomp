"use client"

import { useEffect, useState } from "react"

interface CountdownLoaderProps {
  onCountdownComplete: () => void
}

export function CountdownLoader({ onCountdownComplete }: CountdownLoaderProps) {
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    if (countdown === 0) {
      onCountdownComplete()
      return
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [countdown, onCountdownComplete])

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full animate-spin" viewBox="0 0 50 50">
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary/20"
          />
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="31.4 125.6"
            className="text-primary animate-spin"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-primary">{countdown}</span>
        </div>
      </div>
      <p className="text-muted-foreground font-medium">Next question in {countdown}...</p>
    </div>
  )
}
