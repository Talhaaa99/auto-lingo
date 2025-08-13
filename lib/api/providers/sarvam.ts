import type {
  TranslationProvider,
  TextToTextParams,
  SpeechToTextParams,
  TextToSpeechParams,
  TranslationResult,
} from "../types"

const SARVAM_API_KEY = process.env.NEXT_PUBLIC_SARVAM_API_KEY || process.env.SARVAM_API_KEY
const SARVAM_API_BASE_URL = process.env.NEXT_PUBLIC_SARVAM_API_BASE_URL || process.env.SARVAM_API_BASE_URL || "https://api.sarvam.ai"

// Language code mapping for Sarvam API
const LANGUAGE_MAP: Record<string, string> = {
  en: "en",
  hi: "hi",
  kn: "kn",
  auto: "auto"
}

export const sarvamProvider: TranslationProvider = {
  name: "Sarvam AI",

  async textToText(params: TextToTextParams): Promise<TranslationResult> {
    if (!SARVAM_API_KEY) {
      throw new Error("Sarvam API key not configured")
    }

    try {
      const response = await fetch(`${SARVAM_API_BASE_URL}/v1/translate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${SARVAM_API_KEY}`,
        },
        body: JSON.stringify({
          text: params.text,
          source_language: LANGUAGE_MAP[params.from],
          target_language: LANGUAGE_MAP[params.to],
        }),
      })

      if (!response.ok) {
        throw new Error(`Sarvam API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      return {
        from: params.from,
        to: params.to,
        inputText: params.text,
        outputText: data.translated_text,
        confidence: data.confidence || 0.9,
      }
    } catch (error) {
      console.error("Sarvam text-to-text error:", error)
      throw error
    }
  },

  async speechToText(params: SpeechToTextParams): Promise<TranslationResult> {
    if (!SARVAM_API_KEY) {
      throw new Error("Sarvam API key not configured")
    }

    try {
      const formData = new FormData()
      formData.append("audio", params.audioBlob, "audio.wav")
      formData.append("language", LANGUAGE_MAP[params.from])

      const response = await fetch(`${SARVAM_API_BASE_URL}/v1/speech-to-text`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${SARVAM_API_KEY}`,
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Sarvam API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      return {
        from: params.from,
        to: params.from, // Same language for STT
        inputText: data.text,
        confidence: data.confidence || 0.8,
      }
    } catch (error) {
      console.error("Sarvam speech-to-text error:", error)
      throw error
    }
  },

  async textToSpeech(params: TextToSpeechParams): Promise<TranslationResult> {
    if (!SARVAM_API_KEY) {
      throw new Error("Sarvam API key not configured")
    }

    try {
      const response = await fetch(`${SARVAM_API_BASE_URL}/v1/text-to-speech`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${SARVAM_API_KEY}`,
        },
        body: JSON.stringify({
          text: params.text,
          language: LANGUAGE_MAP[params.to],
          voice: params.voice || process.env.SARVAM_DEFAULT_VOICE || "default",
        }),
      })

      if (!response.ok) {
        throw new Error(`Sarvam API error: ${response.status} ${response.statusText}`)
      }

      const audioBlob = await response.blob()
      const audioUrl = URL.createObjectURL(audioBlob)
      
      // Play the audio
      const audio = new Audio(audioUrl)
      await audio.play()
      
      return {
        from: params.to,
        to: params.to,
        inputText: params.text,
        audioUrl,
      }
    } catch (error) {
      console.error("Sarvam text-to-speech error:", error)
      throw error
    }
  },
}
