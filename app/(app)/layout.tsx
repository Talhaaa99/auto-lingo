"use client"

import type React from "react"
import { BottomNav } from "@/components/bottom-nav"
import { useAppStore } from "@/lib/store"
import { useEffect } from "react"

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { funkyMode } = useAppStore()

  useEffect(() => {
    if (funkyMode) {
      document.body.classList.add("funky-mode")
    } else {
      document.body.classList.remove("funky-mode")
    }

    return () => {
      document.body.classList.remove("funky-mode")
    }
  }, [funkyMode])

  return (
    <div className="min-h-screen bg-background">
      <main className="pb-20">{children}</main>
      <BottomNav />
    </div>
  )
}
