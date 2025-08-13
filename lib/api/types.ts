export type Language = "auto" | "kn" | "hi" | "en"

export interface TextToTextParams {
  text: string
  from: Language
  to: Language
}

export interface SpeechToTextParams {
  audioBlob: Blob
  from: Language
}

export interface TextToSpeechParams {
  text: string
  to: Language
  voice?: string
}

export interface TranslationResult {
  from: Language
  to: Language
  inputText?: string
  outputText?: string
  audioUrl?: string
  confidence?: number
}

export interface TranslationProvider {
  name: string
  textToText(params: TextToTextParams): Promise<TranslationResult>
  speechToText(params: SpeechToTextParams): Promise<TranslationResult>
  textToSpeech(params: TextToSpeechParams): Promise<TranslationResult>
}

export const LANGUAGE_NAMES: Record<Language, string> = {
  auto: "Auto Detect",
  kn: "ಕನ್ನಡ (Kannada)",
  hi: "हिंदी (Hindi)",
  en: "English",
}

export const LANGUAGE_CODES: Record<Language, string> = {
  auto: "auto",
  kn: "kn",
  hi: "hi",
  en: "en",
}
