import type {
  TranslationProvider,
  TextToTextParams,
  SpeechToTextParams,
  TextToSpeechParams,
  TranslationResult,
} from "../types"

// Mock translations for development
const mockTranslations: Record<string, Record<string, string>> = {
  en: {
    kn: {
      hello: "ನಮಸ್ಕಾರ",
      "how are you": "ನೀವು ಹೇಗಿದ್ದೀರಿ",
      "thank you": "ಧನ್ಯವಾದ",
      goodbye: "ವಿದಾಯ",
      "how much": "ಎಷ್ಟು",
      "where is": "ಎಲ್ಲಿದೆ",
    },
    hi: {
      hello: "नमस्ते",
      "how are you": "आप कैसे हैं",
      "thank you": "धन्यवाद",
      goodbye: "अलविदा",
      "how much": "कितना",
      "where is": "कहाँ है",
    },
  },
  kn: {
    en: {
      ನಮಸ್ಕಾರ: "hello",
      "ನೀವು ಹೇಗಿದ್ದೀರಿ": "how are you",
      ಧನ್ಯವಾದ: "thank you",
      ವಿದಾಯ: "goodbye",
      ಎಷ್ಟು: "how much",
      ಎಲ್ಲಿದೆ: "where is",
    },
    hi: {
      ನಮಸ್ಕಾರ: "नमस्ते",
      "ನೀವು ಹೇಗಿದ್ದೀರಿ": "आप कैसे हैं",
      ಧನ್ಯವಾದ: "धन्यवाद",
      ವಿದಾಯ: "अलविदा",
      ಎಷ್ಟು: "कितना",
      ಎಲ್ಲಿದೆ: "कहाँ है",
    },
  },
  hi: {
    en: {
      नमस्ते: "hello",
      "आप कैसे हैं": "how are you",
      धन्यवाद: "thank you",
      अलविदा: "goodbye",
      कितना: "how much",
      "कहाँ है": "where is",
    },
    kn: {
      नमस्ते: "ನಮಸ್ಕಾರ",
      "आप कैसे हैं": "ನೀವು ಹೇಗಿದ್ದೀರಿ",
      धन्यवाद: "ಧನ್ಯವಾದ",
      अलविदा: "ವಿದಾಯ",
      कितना: "ಎಷ್ಟು",
      "कहाँ है": "ಎಲ್ಲಿದೆ",
    },
  },
}

function findBestMatch(text: string, from: string, to: string): string {
  const translations = mockTranslations[from]?.[to] || {}
  const lowerText = text.toLowerCase().trim()

  // Exact match
  if (translations[lowerText]) {
    return translations[lowerText]
  }

  // Partial match
  for (const [key, value] of Object.entries(translations)) {
    if (lowerText.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerText)) {
      return value
    }
  }

  // Fallback
  return `[Mock translation: ${text}]`
}

export const mockProvider: TranslationProvider = {
  name: "Mock Provider",

  async textToText(params: TextToTextParams): Promise<TranslationResult> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 400))

    const { text, from, to } = params
    const actualFrom = from === "auto" ? "en" : from // Mock auto-detect as English

    const outputText = findBestMatch(text, actualFrom, to)

    return {
      from: actualFrom as any,
      to,
      inputText: text,
      outputText,
      confidence: 0.85 + Math.random() * 0.15,
    }
  },

  async speechToText(params: SpeechToTextParams): Promise<TranslationResult> {
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800))

    // Mock speech recognition
    const mockTexts = [
      "Hello, how are you?",
      "Where is the nearest station?",
      "How much does this cost?",
      "Thank you very much",
      "Can you help me?",
    ]

    const inputText = mockTexts[Math.floor(Math.random() * mockTexts.length)]

    return {
      from: params.from === "auto" ? "en" : params.from,
      to: params.from,
      inputText,
      confidence: 0.8 + Math.random() * 0.2,
    }
  },

  async textToSpeech(params: TextToSpeechParams): Promise<TranslationResult> {
    // Simulate TTS processing
    await new Promise((resolve) => setTimeout(resolve, 600 + Math.random() * 400))

    // Create a mock audio URL (in real implementation, this would be actual audio)
    const audioUrl = `data:audio/wav;base64,mock-audio-${Date.now()}`

    return {
      from: params.to,
      to: params.to,
      inputText: params.text,
      audioUrl,
      confidence: 0.9,
    }
  },
}
