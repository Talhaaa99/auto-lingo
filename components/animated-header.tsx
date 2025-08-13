"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface AnimatedHeaderProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedHeader({ children, className = "" }: AnimatedHeaderProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <h1
      className={`font-heading text-3xl md:text-4xl font-bold text-center mb-8 ${className} ${
        isVisible ? "heading-underline" : ""
      }`}
    >
      {children}
    </h1>
  )
}
