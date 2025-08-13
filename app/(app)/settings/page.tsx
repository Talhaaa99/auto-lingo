"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ThemeToggle } from "@/components/theme-toggle"
import { InstallPWA } from "@/components/install-pwa"
import { FunkyWrapper } from "@/components/funky-wrapper"
import { useAppStore } from "@/lib/store"
import { Globe, Volume2, Bell, Info, Zap } from "lucide-react"

export default function SettingsPage() {
  const {
    defaultFromLanguage,
    defaultToLanguage,
    autoPlayTranslations,
    voiceFeedback,
    funkyMode,
    setDefaultFromLanguage,
    setDefaultToLanguage,
    setAutoPlayTranslations,
    setVoiceFeedback,
    setFunkyMode,
  } = useAppStore()

  const WrapperComponent = funkyMode ? FunkyWrapper : ({ children }: { children: React.ReactNode }) => <>{children}</>

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Theme Settings */}
        <WrapperComponent>
          <Card className="p-6 animate-scale-in">
            <ThemeToggle variant="switch" showLabel={true} />
          </Card>
        </WrapperComponent>

        <WrapperComponent>
          <Card className="p-6 animate-scale-in" style={{ animationDelay: "0.05s" }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-gradient-to-r from-pink-500/10 to-cyan-500/10 rounded-lg">
                <Zap className="h-5 w-5 text-pink-500" />
              </div>
              <div>
                <h3 className="font-semibold">Funky Auto Mode</h3>
                <p className="text-sm text-muted-foreground">Enable neon animations and effects</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium">Neon animations</span>
                <p className="text-xs text-muted-foreground">Pulsing borders and gradient backgrounds</p>
              </div>
              <Switch checked={funkyMode} onCheckedChange={setFunkyMode} />
            </div>
          </Card>
        </WrapperComponent>

        {/* Language Settings */}
        <WrapperComponent>
          <Card className="p-6 animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Globe className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">Default Languages</h3>
                <p className="text-sm text-muted-foreground">Set preferred translation pair</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">From Language</label>
                <Select value={defaultFromLanguage} onValueChange={setDefaultFromLanguage}>
                  <SelectTrigger>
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

              <div>
                <label className="text-sm font-medium mb-2 block">To Language</label>
                <Select value={defaultToLanguage} onValueChange={setDefaultToLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kn">ಕನ್ನಡ (Kannada)</SelectItem>
                    <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </WrapperComponent>

        {/* Audio Settings */}
        <WrapperComponent>
          <Card className="p-6 animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Volume2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Audio Settings</h3>
                <p className="text-sm text-muted-foreground">Voice and playback options</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium">Auto-play translations</span>
                  <p className="text-xs text-muted-foreground">Play audio after translation</p>
                </div>
                <Switch checked={autoPlayTranslations} onCheckedChange={setAutoPlayTranslations} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium">Voice feedback</span>
                  <p className="text-xs text-muted-foreground">Audio confirmation sounds</p>
                </div>
                <Switch checked={voiceFeedback} onCheckedChange={setVoiceFeedback} />
              </div>
            </div>
          </Card>
        </WrapperComponent>

        {/* Notifications Settings */}
        <WrapperComponent>
          <Card className="p-6 animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Bell className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">Notifications</h3>
                <p className="text-sm text-muted-foreground">App notifications and updates</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium">Daily phrases</span>
                  <p className="text-xs text-muted-foreground">Learn a new phrase daily</p>
                </div>
                <Switch defaultChecked={false} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium">Translation tips</span>
                  <p className="text-xs text-muted-foreground">Helpful usage tips</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
            </div>
          </Card>
        </WrapperComponent>

        {/* PWA Install */}
        <WrapperComponent>
          <div className="animate-scale-in" style={{ animationDelay: "0.4s" }}>
            <InstallPWA />
          </div>
        </WrapperComponent>

        {/* App Info */}
        <WrapperComponent>
          <Card className="p-6 animate-scale-in" style={{ animationDelay: "0.5s" }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-muted/50 rounded-lg">
                <Info className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">About AutoLingo</h3>
                <p className="text-sm text-muted-foreground">App information and support</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Version</span>
                <span className="font-medium">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Languages</span>
                <span className="font-medium">Kannada, Hindi, English</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Provider</span>
                <span className="font-medium">Mock (Development)</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                Built with Next.js, TypeScript, and Tailwind CSS
              </p>
            </div>
          </Card>
        </WrapperComponent>
      </div>
    </div>
  )
}
