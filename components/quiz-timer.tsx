"use client"

import { useEffect, useState } from "react"

interface QuizTimerProps {
  onTimeUp?: () => void
  isRunning?: boolean
  onTick?: (centis: number) => void   // 👈 new
}

export function QuizTimer({
  onTimeUp,
  isRunning = true,
  onTick,
}: QuizTimerProps) {
  // time stored in centiseconds (1 centisecond = 10 ms)
  const [timeElapsed, setTimeElapsed] = useState(0)

  useEffect(() => {
    if (!isRunning) return

    // 10 ms = 1 centisecond
    const interval = setInterval(() => {
      setTimeElapsed((prev) => {
        const next = prev + 1
        if (onTick) onTick(next)      // 👈 report to parent
        return next
      })
    }, 10)

    return () => clearInterval(interval)
  }, [isRunning, onTick])

  useEffect(() => {
    if (!isRunning && onTimeUp) {
      onTimeUp()
    }
  }, [isRunning, onTimeUp])

  const formatTime = (centis: number) => {
    const totalSeconds = Math.floor(centis / 100)
    const cs = centis % 100 // 0–99 centiseconds

    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const secs = totalSeconds % 60

    const csString = cs.toString().padStart(2, "0") // 00–99

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s ${csString}cs`
    }

    return `${minutes}m ${secs}s ${csString}cs`
  }

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
      <div
        className={`w-2 h-2 rounded-full ${
          isRunning ? "bg-primary animate-pulse" : "bg-gray-400"
        }`}
      />
      <span className="text-sm font-semibold text-primary">
        Time: {formatTime(timeElapsed)}
      </span>
    </div>
  )
}
