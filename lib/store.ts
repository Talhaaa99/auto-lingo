import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Language } from "./api/types"

interface AppState {
  // Theme
  theme: "light" | "dark" | "system"
  setTheme: (theme: "light" | "dark" | "system") => void

  // Language preferences
  defaultFromLanguage: Language
  defaultToLanguage: Language
  setDefaultFromLanguage: (language: Language) => void
  setDefaultToLanguage: (language: Language) => void

  // Audio settings
  autoPlayTranslations: boolean
  voiceFeedback: boolean
  setAutoPlayTranslations: (enabled: boolean) => void
  setVoiceFeedback: (enabled: boolean) => void

  funkyMode: boolean
  setFunkyMode: (enabled: boolean) => void

  // Translation state
  isRecording: boolean
  isTranslating: boolean
  setIsRecording: (recording: boolean) => void
  setIsTranslating: (translating: boolean) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Theme
      theme: "system",
      setTheme: (theme) => set({ theme }),

      // Language preferences
      defaultFromLanguage: "auto",
      defaultToLanguage: "en",
      setDefaultFromLanguage: (language) => set({ defaultFromLanguage: language }),
      setDefaultToLanguage: (language) => set({ defaultToLanguage: language }),

      // Audio settings
      autoPlayTranslations: true,
      voiceFeedback: true,
      setAutoPlayTranslations: (enabled) => set({ autoPlayTranslations: enabled }),
      setVoiceFeedback: (enabled) => set({ voiceFeedback: enabled }),

      funkyMode: false,
      setFunkyMode: (enabled) => set({ funkyMode: enabled }),

      // Translation state
      isRecording: false,
      isTranslating: false,
      setIsRecording: (recording) => set({ isRecording: recording }),
      setIsTranslating: (translating) => set({ isTranslating: translating }),
    }),
    {
      name: "autolingo-storage",
      partialize: (state) => ({
        theme: state.theme,
        defaultFromLanguage: state.defaultFromLanguage,
        defaultToLanguage: state.defaultToLanguage,
        autoPlayTranslations: state.autoPlayTranslations,
        voiceFeedback: state.voiceFeedback,
        funkyMode: state.funkyMode, // Added funky mode to persistence
      }),
    },
  ),
)
