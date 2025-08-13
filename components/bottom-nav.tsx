"use client"

import { Home, Languages, MessageSquare, Settings, MapPin } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import { useAppStore } from "@/lib/store"
import { FunkyWrapper } from "./funky-wrapper"

const navItems = [
  {
    href: "/",
    icon: Home,
    label: "Home",
  },
  {
    href: "/translate",
    icon: Languages,
    label: "Translate",
  },
  {
    href: "/phrases",
    icon: MessageSquare,
    label: "Phrases",
  },
  {
    href: "/places",
    icon: MapPin,
    label: "Places",
  },
  {
    href: "/settings",
    icon: Settings,
    label: "Settings",
  },
]

const playHonk = () => {
  try {
    const audio = new Audio("/sounds/honk.mp3")
    audio.volume = 0.3
    audio.play().catch(() => {
      // Silently fail if audio can't play
    })
  } catch (error) {
    // Silently fail if audio file doesn't exist
  }
}

export function BottomNav() {
  const pathname = usePathname()
  const { funkyMode } = useAppStore()
  const [activeTab, setActiveTab] = useState("")

  useEffect(() => {
    setActiveTab(pathname)
  }, [pathname])

  const NavContent = () => (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-t border-border">
      <div className="flex items-center justify-around px-1 py-2 max-w-md mx-auto relative z-10">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                if (item.href === "/translate" || item.href === "/phrases" || item.href === "/places") {
                  playHonk()
                }
              }}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-500 ease-out min-w-[60px] relative overflow-hidden transform-gpu",
                isActive
                  ? "text-primary bg-primary/10 scale-110 shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50 hover:scale-105",
                "hover:shadow-md transition-shadow duration-300",
              )}
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              {isActive && <div className="absolute inset-0 bg-primary/5 rounded-2xl animate-pulse" />}

              <Icon
                className={cn(
                  "h-4 w-4 mb-1 relative z-10 transition-all duration-300 ease-out",
                  isActive && "animate-bounce",
                )}
              />
              <span
                className={cn(
                  "text-xs font-medium relative z-10 transition-all duration-300",
                  isActive && "font-semibold",
                )}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )

  return funkyMode ? (
    <FunkyWrapper>
      <NavContent />
    </FunkyWrapper>
  ) : (
    <NavContent />
  )
}
