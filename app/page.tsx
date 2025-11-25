"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { QuizContainer } from "@/components/quiz-container"

import { useAuth } from "./contexts/authContext/auth"
import { useRouter } from "next/navigation"





export default function Home() {
  const router = useRouter();
  const { userLoggedIn, loading } = useAuth();
  const [started, setStarted] = useState(false)
  useEffect(() => {
    if (!loading && !userLoggedIn) {
      router.replace("/signup");
    }
  }, [loading, userLoggedIn, router]);
  if (loading || userLoggedIn) {
    if (started) {
      return <QuizContainer onComplete={() => setStarted(false)} />
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-background">
        <Navbar />

        <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight">
                  Challenge Your <span className="text-primary">Knowledge</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Take part in our exciting quiz competition and test your knowledge across 10 challenging questions. See
                  how you stack up!
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-card rounded-lg border border-border">
                  <div className="text-2xl font-bold text-primary">10</div>
                  <p className="text-sm text-muted-foreground">Questions</p>
                </div>
                <div className="p-4 bg-card rounded-lg border border-border">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <p className="text-sm text-muted-foreground">Challenge</p>
                </div>
                <div className="p-4 bg-card rounded-lg border border-border">
                  <div className="text-2xl font-bold text-primary">Live</div>
                  <p className="text-sm text-muted-foreground">Feedback</p>
                </div>
              </div>

              <Button
                onClick={() => setStarted(true)}
                size="lg"
                className="bg-primary hover:bg-accent text-primary-foreground font-semibold py-6 text-lg rounded-lg w-full sm:w-auto px-8"
              >
                Start Quiz Now →
              </Button>
            </div>

            {/* Right Card */}
            <Card className="p-8 border-0 shadow-lg bg-card/50 backdrop-blur">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">What to Expect</h2>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">10 Challenging Questions</h3>
                      <p className="text-sm text-muted-foreground">Carefully curated across multiple topics</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Multiple Choice Answers</h3>
                      <p className="text-sm text-muted-foreground">Select from 4 options per question</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Instant Feedback</h3>
                      <p className="text-sm text-muted-foreground">Know immediately if you got it right</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Final Score Report</h3>
                      <p className="text-sm text-muted-foreground">See your performance breakdown</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    )
  }
};