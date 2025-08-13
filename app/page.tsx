"use client"

import { BottomNav } from "@/components/bottom-nav"
import { Card } from "@/components/ui/card"
import { Languages, MessageSquare, Mic, Volume2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
        <div className="text-center">
          <div className="mb-8">
            <div className="text-6xl splash-rickshaw">🛺</div>
          </div>
          <div className="relative w-32 h-32 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-muted rounded-full"></div>
            <div
              className="absolute top-1/2 left-1/2 w-16 h-1 bg-primary origin-left splash-speedometer"
              style={{ transform: "translate(-50%, -50%)" }}
            ></div>
          </div>
          <h1 className="font-heading text-2xl text-primary">🛺 AutoLingo</h1>
          <p className="text-muted-foreground">Loading your ride...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-bold text-foreground mb-2 font-heading heading-underline">🛺 AutoLingo</h1>
          <p className="text-muted-foreground text-lg">Translate between Kannada, Hindi & English</p>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4 mb-8">
          <Link href="/translate">
            <Card className="p-6 hover:shadow-lg transition-all duration-200 hover:scale-[1.02] animate-scale-in btn-rickshaw rickshaw-zoom">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary/10 rounded-2xl">
                  <Languages className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Start Translating</h3>
                  <p className="text-muted-foreground text-sm">Voice & text translation</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/phrases">
            <Card
              className="p-6 hover:shadow-lg transition-all duration-200 hover:scale-[1.02] animate-scale-in btn-rickshaw"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-accent/10 rounded-2xl">
                  <MessageSquare className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">Quick Phrases</h3>
                  <p className="text-muted-foreground text-sm">Common auto-rickshaw phrases</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 text-center animate-scale-in btn-rickshaw" style={{ animationDelay: "0.2s" }}>
            <div className="p-3 bg-primary/10 rounded-2xl w-fit mx-auto mb-3">
              <Mic className="h-5 w-5 text-primary" />
            </div>
            <h4 className="font-medium mb-1">Voice Input</h4>
            <p className="text-xs text-muted-foreground">Speak naturally</p>
          </Card>

          <Card className="p-4 text-center animate-scale-in btn-rickshaw" style={{ animationDelay: "0.3s" }}>
            <div className="p-3 bg-accent/10 rounded-2xl w-fit mx-auto mb-3">
              <Volume2 className="h-5 w-5 text-accent" />
            </div>
            <h4 className="font-medium mb-1">Audio Output</h4>
            <p className="text-xs text-muted-foreground">Hear translations</p>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
