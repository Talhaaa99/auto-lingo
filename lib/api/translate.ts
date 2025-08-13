import type { TranslationProvider } from "./types"
import { mockProvider } from "./providers/mock"
import { sarvamProvider } from "./providers/sarvam"

const providers: Record<string, TranslationProvider> = {
  mock: mockProvider,
  sarvam: sarvamProvider,
}

// Default to Sarvam provider for production
const currentProvider = providers.sarvam

export const translateApi = {
  textToText: currentProvider.textToText.bind(currentProvider),
  speechToText: currentProvider.speechToText.bind(currentProvider),
  textToSpeech: currentProvider.textToSpeech.bind(currentProvider),

  // Method to switch providers
  setProvider: (providerName: keyof typeof providers) => {
    const provider = providers[providerName]
    if (provider) {
      Object.assign(translateApi, {
        textToText: provider.textToText.bind(provider),
        speechToText: provider.speechToText.bind(provider),
        textToSpeech: provider.textToSpeech.bind(provider),
      })
    }
  },
}
