"use client"

import { Card } from "@/components/ui/card"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

interface QuestionCardProps {
  question: Question
  selectedAnswer: number | null
  onSelectAnswer: (index: number) => void
  isSubmitted: boolean
  isAnswered: boolean
}

export function QuestionCard({ question, selectedAnswer, onSelectAnswer, isSubmitted, isAnswered }: QuestionCardProps) {
  return (
    <Card className="p-6 border-0 shadow-md rounded-lg">
      <h2 className="text-xl font-bold text-foreground mb-6">{question.question}</h2>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrect = index === question.correctAnswer
          let bgColor = "bg-muted hover:bg-muted/80 border-muted"
          let textColor = "text-foreground"

          if (isSubmitted) {
            if (isCorrect) {
              bgColor = "bg-green-100 border-green-300 dark:bg-green-950 dark:border-green-800"
              textColor = "text-green-900 dark:text-green-100"
            } else if (isSelected && !isCorrect) {
              bgColor = "bg-red-100 border-red-300 dark:bg-red-950 dark:border-red-800"
              textColor = "text-red-900 dark:text-red-100"
            }
          } else if (isSelected) {
            bgColor = "bg-primary/10 border-primary"
            textColor = "text-primary"
          }

          return (
            <button
              key={index}
              onClick={() => onSelectAnswer(index)}
              disabled={isSubmitted}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium ${bgColor} ${textColor} ${
                isSubmitted ? "cursor-default" : "cursor-pointer hover:shadow-md"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center">
                  {isCorrect && isSubmitted && "✓"}
                  {isSelected && !isCorrect && isSubmitted && "✗"}
                  {!isSubmitted && isSelected && "●"}
                </span>
                {option}
              </div>
            </button>
          )
        })}
      </div>
    </Card>
  )
}
