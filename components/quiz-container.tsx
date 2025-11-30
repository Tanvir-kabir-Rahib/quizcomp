"use client"

import { useState, useMemo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { QuestionCard } from "@/components/question-card"
import { ResultsScreen } from "@/components/results-screen"
import { ProgressBar } from "@/components/progress-bar"
import { QuizTimer } from "@/components/quiz-timer"
import { CountdownLoader } from "@/components/countdown-loader"
import { quizQuestions } from "@/lib/quiz-data"
import { getAuth } from "firebase/auth"
import { doc, onSnapshot } from "firebase/firestore"
import { db } from "../app/firebase/config"
import { FullscreenLoader } from "./loader"

interface QuizContainerProps {
  onComplete: () => void
}

export function QuizContainer({ onComplete }: QuizContainerProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quizQuestions.length).fill(null))
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isTimerRunning, setIsTimerRunning] = useState(true)
  const [isCountingDown, setIsCountingDown] = useState(false)
  const [isStarted, setIsStarted] = useState(false)

  useEffect(() => {
    const ref = doc(db, "quiz-data", "JwBYadvnDPMlX4McR3Hx")
    const unsubscribe = onSnapshot(ref, (doc) => {
      console.log("Current data: ", doc.data())
      setIsStarted(doc.data()?.isStarted || false)
    });

    return () => unsubscribe()

  }, [])

  const auth = getAuth();
  const user = auth.currentUser;


  const [elapsed, setElapsed] = useState(0)

  const question = quizQuestions[currentQuestion]

  const handleAnswerSelect = (index: number) => {
    if (!isSubmitted) {
      setSelectedAnswer(index)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || !user?.email) return

    // 1. Build the new answers array
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = selectedAnswer

    // 2. Compute the updated score based on newAnswers
    const newScore = newAnswers.reduce((acc, answer, index) => {
      return acc + (answer === quizQuestions[index].correctAnswer ? 1 : 0)
    }, 0)

    // 3. Update local state
    setAnswers(newAnswers)
    setIsSubmitted(true)
    setIsTimerRunning(false)

    // 4. Sync this question + current score + time to MongoDB
    fetch(`http://localhost:8000/users/${user.email}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        questionIndex: currentQuestion,      // which question was answered
        answer: selectedAnswer,             // chosen option index
        score: newScore,                    // updated score after this answer
        time: Number(elapsed.toFixed(0)),   // your centiseconds / time value
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Success updating score:", data)
      })
      .catch((error) => {
        console.error("Error updating score:", error)
      })
  }


  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setIsCountingDown(true)
    }
  }

  const handleCountdownComplete = () => {
    setIsCountingDown(false)
    setCurrentQuestion(currentQuestion + 1)
    setSelectedAnswer(null)
    setIsSubmitted(false)
    setIsTimerRunning(true)
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(answers[currentQuestion - 1])
      setIsSubmitted(answers[currentQuestion - 1] !== null)
      setIsTimerRunning(true)
    }
  }

  const quizComplete = answers.every((answer) => answer !== null)

  const score = useMemo(() => {
    return answers.reduce((acc, answer, index) => {
      return acc + (answer === quizQuestions[index].correctAnswer ? 1 : 0)
    }, 0)
  }, [answers])

  if (quizComplete && isSubmitted && currentQuestion === quizQuestions.length - 1) {
    return <ResultsScreen score={score} total={quizQuestions.length} onRestart={onComplete} />
  }



  return !isStarted ? (
    <FullscreenLoader
      message="Waiting for the admin to start the quiz"
      subtitle="Please wait for the admin to release the question"
    />
  ) : (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header with Timer */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-primary">Quiz Challenge</h1>
            <p className="text-muted-foreground text-sm">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </p>
          </div>
          <QuizTimer isRunning={isTimerRunning} onTick={setElapsed} />
        </div>

        {/* Progress Bar */}
        <ProgressBar current={currentQuestion + 1} total={quizQuestions.length} />

        {isCountingDown ? (
          <CountdownLoader onCountdownComplete={handleCountdownComplete} />
        ) : (
          <>
            {/* Question Card */}
            <QuestionCard
              question={question}
              selectedAnswer={selectedAnswer}
              onSelectAnswer={handleAnswerSelect}
              isSubmitted={isSubmitted}
              isAnswered={answers[currentQuestion] !== null}
            />

            {/* Submit Button */}
            {!isSubmitted && (
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="w-full bg-primary hover:bg-accent text-primary-foreground font-semibold py-3 rounded-lg"
              >
                Submit Answer
              </Button>
            )}

            {/* Answer Feedback */}
            {isSubmitted && (
              <Card
                className={`p-4 border-2 rounded-lg ${selectedAnswer === question.correctAnswer
                    ? "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
                    : "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
                  }`}
              >
                <p
                  className={`font-semibold ${selectedAnswer === question.correctAnswer
                      ? "text-green-800 dark:text-green-200"
                      : "text-red-800 dark:text-red-200"
                    }`}
                >
                  {selectedAnswer === question.correctAnswer
                    ? "✓ Correct!"
                    : "✗ Incorrect"}
                </p>
                <p className="text-sm mt-2 text-muted-foreground">
                  <span className="font-medium">Correct answer:</span>{" "}
                  {question.options[question.correctAnswer]}
                </p>
                {question.explanation && (
                  <p className="text-sm mt-2 text-muted-foreground">
                    <span className="font-medium">Explanation:</span>{" "}
                    {question.explanation}
                  </p>
                )}
              </Card>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                className="flex-1 rounded-lg bg-transparent"
              >
                Previous
              </Button>

              {isSubmitted && currentQuestion < quizQuestions.length - 1 && (
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-primary hover:bg-accent text-primary-foreground rounded-lg"
                >
                  Next
                </Button>
              )}

              {isSubmitted && currentQuestion === quizQuestions.length - 1 && (
                <Button
                  onClick={() => setIsSubmitted(false)}
                  className="flex-1 bg-primary hover:bg-accent text-primary-foreground rounded-lg"
                  disabled={!quizComplete}
                >
                  View Results
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}