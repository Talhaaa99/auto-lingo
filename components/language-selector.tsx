"use client"

import { ArrowLeftRight } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { LANGUAGE_NAMES, type Language } from "@/lib/api/types"

interface LanguageSelectorProps {
  fromLanguage: Language
  toLanguage: Language
  onFromLanguageChange: (language: Language) => void
  onToLanguageChange: (language: Language) => void
  onSwapLanguages: () => void
}

export function LanguageSelector({
  fromLanguage,
  toLanguage,
  onFromLanguageChange,
  onToLanguageChange,
  onSwapLanguages,
}: LanguageSelectorProps) {
  const availableLanguages = Object.entries(LANGUAGE_NAMES).filter(
    ([code]) => code !== "auto" || fromLanguage === "auto",
  )

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1">
        <p className="text-sm text-muted-foreground mb-2">From</p>
        <Select value={fromLanguage} onValueChange={onFromLanguageChange}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="auto">Auto Detect</SelectItem>
            <SelectItem value="kn">ಕನ್ನಡ (Kannada)</SelectItem>
            <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col items-center justify-end pb-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onSwapLanguages}
          className="h-8 w-8 p-0 rounded-full hover:bg-primary/10 transition-all duration-200 hover:scale-110"
          disabled={fromLanguage === "auto"}
        >
          <ArrowLeftRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1">
        <p className="text-sm text-muted-foreground mb-2">To</p>
        <Select value={toLanguage} onValueChange={onToLanguageChange}>
          <SelectTrigger className="bg-card border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {availableLanguages
              .filter(([code]) => code !== "auto")
              .map(([code, name]) => (
                <SelectItem key={code} value={code}>
                  {name}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
