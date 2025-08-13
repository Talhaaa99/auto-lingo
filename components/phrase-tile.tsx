"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Volume2, Copy, Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { translateApi } from "@/lib/api/translate"
import { useToast } from "@/hooks/use-toast"
import type { Language } from "@/lib/api/types"

interface Phrase {
  id: string
  english: string
  kannada: string
  hindi: string
  category?: string
  isFavorite?: boolean
}

interface PhraseTileProps {
  phrase: Phrase
  onToggleFavorite?: (id: string) => void
  className?: string
}

export function PhraseTile({ phrase, onToggleFavorite, className }: PhraseTileProps) {
  const { toast } = useToast()
  const [playingLanguage, setPlayingLanguage] = useState<Language | null>(null)

  const handlePlayAudio = async (text: string, language: Language) => {
    setPlayingLanguage(language)
    try {
      await translateApi.textToSpeech({
        text,
        to: language,
      })

      // Simulate audio playback duration
      setTimeout(() => {
        setPlayingLanguage(null)
      }, 2000)
    } catch (error) {
      console.error("TTS error:", error)
      toast({
        title: "Audio Error",
        description: "Failed to play audio. Please try again.",
        variant: "destructive",
      })
      setPlayingLanguage(null)
    }
  }

  const handleCopyText = (text: string, language: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied!",
      description: `${language} text copied to clipboard.`,
    })
  }

  const handleToggleFavorite = () => {
    if (onToggleFavorite) {
      onToggleFavorite(phrase.id)
    }
  }

  return (
    <Card className={cn("p-4 hover:shadow-md transition-all duration-200", className)}>
      <div className="space-y-4">
        {/* Header with favorite button */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="font-medium text-foreground mb-1">{phrase.english}</p>
            <p className="text-sm text-muted-foreground">English</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleFavorite}
            className={cn(
              "h-8 w-8 p-0 hover:bg-transparent",
              phrase.isFavorite ? "text-red-500" : "text-muted-foreground",
            )}
          >
            <Heart className={cn("h-4 w-4", phrase.isFavorite && "fill-current")} />
          </Button>
        </div>

        {/* Kannada */}
        <div className="border-l-2 border-primary/20 pl-3">
          <div className="flex items-start justify-between mb-1">
            <div className="flex-1">
              <p className="font-medium text-foreground mb-1">{phrase.kannada}</p>
              <p className="text-sm text-muted-foreground">ಕನ್ನಡ (Kannada)</p>
            </div>
            <div className="flex gap-1 ml-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handlePlayAudio(phrase.kannada, "kn")}
                disabled={playingLanguage === "kn"}
                className="h-8 w-8 p-0 hover:bg-primary/10"
              >
                <Volume2 className={cn("h-4 w-4", playingLanguage === "kn" && "animate-pulse")} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopyText(phrase.kannada, "Kannada")}
                className="h-8 w-8 p-0 hover:bg-primary/10"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Hindi */}
        <div className="border-l-2 border-accent/20 pl-3">
          <div className="flex items-start justify-between mb-1">
            <div className="flex-1">
              <p className="font-medium text-foreground mb-1">{phrase.hindi}</p>
              <p className="text-sm text-muted-foreground">हिंदी (Hindi)</p>
            </div>
            <div className="flex gap-1 ml-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handlePlayAudio(phrase.hindi, "hi")}
                disabled={playingLanguage === "hi"}
                className="h-8 w-8 p-0 hover:bg-accent/10"
              >
                <Volume2 className={cn("h-4 w-4", playingLanguage === "hi" && "animate-pulse")} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopyText(phrase.hindi, "Hindi")}
                className="h-8 w-8 p-0 hover:bg-accent/10"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* English actions */}
        <div className="flex justify-end gap-1 pt-2 border-t border-border/50">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handlePlayAudio(phrase.english, "en")}
            disabled={playingLanguage === "en"}
            className="h-8 px-3 hover:bg-secondary/50"
          >
            <Volume2 className={cn("h-4 w-4 mr-2", playingLanguage === "en" && "animate-pulse")} />
            {playingLanguage === "en" ? "Playing..." : "Play English"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleCopyText(phrase.english, "English")}
            className="h-8 px-3 hover:bg-secondary/50"
          >
            <Copy className="h-4 w-4 mr-2" />
            Copy
          </Button>
        </div>
      </div>
    </Card>
  )
}
