"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { WifiOff, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function OfflinePage() {
  const handleRetry = () => {
    if (typeof window !== "undefined") {
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="container mx-auto max-w-md">
        <Card className="p-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <WifiOff className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2 font-serif">You're Offline</h1>
            <p className="text-muted-foreground">
              It looks like you've lost your internet connection. Don't worry, you can still use some features of
              AutoLingo.
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <Card className="p-4 bg-muted/50">
              <h3 className="font-semibold mb-2">Available Offline:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Browse saved phrases</li>
                <li>• Access app settings</li>
                <li>• View translation history</li>
              </ul>
            </Card>

            <Card className="p-4 bg-destructive/10 border-destructive/20">
              <h3 className="font-semibold mb-2 text-destructive">Requires Internet:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Live translation</li>
                <li>• Audio playback</li>
                <li>• Voice recognition</li>
              </ul>
            </Card>
          </div>

          <div className="space-y-3">
            <Button onClick={handleRetry} className="w-full">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>

            <Link href="/" className="block">
              <Button variant="outline" className="w-full bg-transparent">
                <Home className="h-4 w-4 mr-2" />
                Go to Home
              </Button>
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground">
              AutoLingo works best with an internet connection. Please check your network settings and try again.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
