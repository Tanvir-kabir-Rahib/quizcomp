"use client"

import { useEffect, useState } from "react"

type LeaderboardEntry = {
  _id: string
  email: string
  displayName?: string
  score: number
  time: number // same unit you store (e.g. centiseconds)
}

function formatTime(centis: number) {
  const totalSeconds = Math.floor(centis / 100)
  const cs = centis % 100
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  const mm = minutes.toString().padStart(2, "0")
  const ss = seconds.toString().padStart(2, "0")
  const cc = cs.toString().padStart(2, "0")

  return `${mm}:${ss}.${cc}`
}

export function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch("http://localhost:8000/leaderboard")
        const data = await res.json()
        setEntries(data)
      } catch (err) {
        console.error("Error loading leaderboard:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaderboard()

    // optional: refresh every 5s for “live” leaderboard
    const interval = setInterval(fetchLeaderboard, 5000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading leaderboard...</p>
  }

  return (
    <div className="mt-8 border rounded-xl p-4 bg-background shadow-sm">
      <h2 className="text-lg font-semibold mb-3">Leaderboard</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 pr-4">Rank</th>
              <th className="text-left py-2 pr-4">Player</th>
              <th className="text-left py-2 pr-4">Score</th>
              <th className="text-left py-2 pr-4">Time</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((player, idx) => (
              <tr key={player._id} className="border-b last:border-0">
                <td className="py-2 pr-4 font-medium">{idx + 1}</td>
                <td className="py-2 pr-4">
                  {player.displayName || player.email.split("@")[0]}
                </td>
                <td className="py-2 pr-4">{player.score}</td>
                <td className="py-2 pr-4">{formatTime(player.time)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
