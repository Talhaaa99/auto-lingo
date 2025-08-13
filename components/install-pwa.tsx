"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, X } from "lucide-react"

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[]
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed"
    platform: string
  }>
  prompt(): Promise<void>
}

export function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showInstallPrompt, setShowInstallPrompt] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    // Check if app is already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true)
      return
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setShowInstallPrompt(true)
    }

    const handleAppInstalled = () => {
      setIsInstalled(true)
      setShowInstallPrompt(false)
      setDeferredPrompt(null)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    window.addEventListener("appinstalled", handleAppInstalled)

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
      window.removeEventListener("appinstalled", handleAppInstalled)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      setShowInstallPrompt(false)
    }

    setDeferredPrompt(null)
  }

  const handleDismiss = () => {
    setShowInstallPrompt(false)
    setDeferredPrompt(null)
  }

  if (isInstalled) {
    return (
      <Card className="p-4 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <div className="text-center">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg w-fit mx-auto mb-3">
            <Download className="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="font-semibold text-green-800 dark:text-green-200 mb-1">App Installed</h3>
          <p className="text-sm text-green-600 dark:text-green-300">AutoLingo is installed on your device</p>
        </div>
      </Card>
    )
  }

  if (!showInstallPrompt || !deferredPrompt) {
    return (
      <Card className="p-4 border-dashed">
        <div className="text-center">
          <div className="p-2 bg-muted rounded-lg w-fit mx-auto mb-3">
            <Download className="h-5 w-5 text-muted-foreground" />
          </div>
          <h3 className="font-semibold mb-1">Install App</h3>
          <p className="text-sm text-muted-foreground mb-3">Install AutoLingo for a better experience</p>
          <p className="text-xs text-muted-foreground">Installation prompt will appear when available</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-4 bg-primary/5 border-primary/20">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Download className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Install AutoLingo</h3>
            <p className="text-sm text-muted-foreground">Get the full app experience</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={handleDismiss} className="h-8 w-8 p-0">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Works offline</li>
          <li>• Faster loading</li>
          <li>• Native app feel</li>
        </ul>
        <Button onClick={handleInstallClick} className="w-full">
          <Download className="h-4 w-4 mr-2" />
          Install Now
        </Button>
      </div>
    </Card>
  )
}
