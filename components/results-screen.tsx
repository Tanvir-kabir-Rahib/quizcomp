"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ResultsScreenProps {
  score: number
  total: number
  onRestart: () => void
}

export function ResultsScreen({ score, total, onRestart }: ResultsScreenProps) {
  const percentage = (score / total) * 100
  let grade = "Excellent!"
  let gradeColor = "text-green-600 dark:text-green-400"

  if (percentage < 50) {
    grade = "Keep Trying!"
    gradeColor = "text-red-600 dark:text-red-400"
  } else if (percentage < 70) {
    grade = "Good Job!"
    gradeColor = "text-yellow-600 dark:text-yellow-400"
  } else if (percentage < 90) {
    grade = "Great!"
    gradeColor = "text-blue-600 dark:text-blue-400"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background flex items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md p-8 text-center border-0 shadow-lg">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2">Quiz Complete!</h1>
            <p className="text-muted-foreground">Here's how you performed</p>
          </div>

          <div className="bg-accent/10 rounded-lg p-8">
            <div className="flex justify-center mb-6">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-muted"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={`${percentage * 2.83} 283`}
                    className="text-primary transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary">{percentage.toFixed(0)}%</span>
                </div>
              </div>
            </div>

            <h2 className={`text-2xl font-bold mb-4 ${gradeColor}`}>{grade}</h2>
            <p className="text-4xl font-bold text-primary mb-2">
              {score}/{total}
            </p>
            <p className="text-muted-foreground">Correct Answers</p>
          </div>

          <div className="space-y-3">
            <div className="text-left bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Correct</p>
              <p className="text-lg font-semibold text-green-600 dark:text-green-400">{score} questions</p>
            </div>
            <div className="text-left bg-muted rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">Incorrect</p>
              <p className="text-lg font-semibold text-red-600 dark:text-red-400">{total - score} questions</p>
            </div>
          </div>

          <Button
            onClick={onRestart}
            className="w-full bg-primary hover:bg-accent text-primary-foreground font-semibold py-6 text-lg rounded-lg"
          >
            Try Again
          </Button>
        </div>
      </Card>
    </div>
  )
}
