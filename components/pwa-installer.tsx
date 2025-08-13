"use client"

import { useEffect } from "react"

export function PWAInstaller() {
  useEffect(() => {
    // Register service worker
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            console.log("SW registered: ", registration)
          })
          .catch((registrationError) => {
            console.log("SW registration failed: ", registrationError)
          })
      })
    }

    // Handle app updates
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        // Reload the page when a new service worker takes control
        if (navigator.serviceWorker.controller) {
          window.location.reload()
        }
      })
    }
  }, [])

  return null
}
