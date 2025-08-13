import type {
  TranslationProvider,
  TextToTextParams,
  SpeechToTextParams,
  TextToSpeechParams,
  TranslationResult,
} from "../types";

// For client-side access, we need to use NEXT_PUBLIC_ prefix
const SARVAM_API_KEY = process.env.NEXT_PUBLIC_SARVAM_API_KEY;

// Language code mapping for Sarvam API
const LANGUAGE_MAP: Record<string, string> = {
  en: "en-IN",
  hi: "hi-IN",
  kn: "kn-IN",
  auto: "auto",
};

// Helper function to convert audio blob to File object
const blobToFile = (blob: Blob, filename: string): File => {
  return new File([blob], filename, { type: blob.type });
};

// Initialize Sarvam client
let sarvamClient: any = null;

const getSarvamClient = () => {
  if (!sarvamClient) {
    try {
      const { SarvamAIClient } = require("sarvamai");
      sarvamClient = new SarvamAIClient({
        apiSubscriptionKey: SARVAM_API_KEY,
      });
      console.log("Sarvam client initialized successfully");
    } catch (error) {
      console.error("Failed to initialize Sarvam client:", error);
      throw new Error("Failed to initialize Sarvam AI client");
    }
  }
  return sarvamClient;
};

export const sarvamProvider: TranslationProvider = {
  name: "Sarvam AI",

  async textToText(params: TextToTextParams): Promise<TranslationResult> {
    if (!SARVAM_API_KEY) {
      throw new Error(
        "Sarvam API key not configured. Please set NEXT_PUBLIC_SARVAM_API_KEY in your environment variables."
      );
    }

    try {
      console.log("Making text translation request with:", {
        input: params.text,
        source_language_code: LANGUAGE_MAP[params.from],
        target_language_code: LANGUAGE_MAP[params.to],
      });

      const client = getSarvamClient();
      const result = await client.text.translate({
        input: params.text,
        source_language_code: LANGUAGE_MAP[params.from],
        target_language_code: LANGUAGE_MAP[params.to],
      });

      console.log("Sarvam text translation success:", result);

      return {
        from: params.from,
        to: params.to,
        inputText: params.text,
        outputText: result.output || result.translated_text || result.text,
        confidence: result.confidence || 0.9,
      };
    } catch (error) {
      console.error("Sarvam text-to-text error:", error);
      throw error;
    }
  },

  async speechToText(params: SpeechToTextParams): Promise<TranslationResult> {
    if (!SARVAM_API_KEY) {
      throw new Error(
        "Sarvam API key not configured. Please set NEXT_PUBLIC_SARVAM_API_KEY in your environment variables."
      );
    }

    try {
      console.log(
        "Making speech-to-text request with blob size:",
        params.audioBlob.size
      );

      // Convert blob to file with proper format
      const audioFile = blobToFile(params.audioBlob, "audio.wav");

      const client = getSarvamClient();
      const result = await client.speechToText.translate({
        file: audioFile,
        // The speech-to-text translate API automatically detects language and translates to English
      });

      console.log("Sarvam speech-to-text success:", result);

      return {
        from: params.from,
        to: params.from, // Same language for STT
        inputText: result.transcript || result.output || result.text,
        confidence: result.confidence || 0.8,
      };
    } catch (error) {
      console.error("Sarvam speech-to-text error:", error);
      throw error;
    }
  },

  async textToSpeech(params: TextToSpeechParams): Promise<TranslationResult> {
    if (!SARVAM_API_KEY) {
      throw new Error(
        "Sarvam API key not configured. Please set NEXT_PUBLIC_SARVAM_API_KEY in your environment variables."
      );
    }

    try {
      console.log("Making text-to-speech request with:", {
        text: params.text,
        target_language_code: LANGUAGE_MAP[params.to],
      });

      const client = getSarvamClient();
      const result = await client.textToSpeech.convert({
        text: params.text,
        target_language_code: LANGUAGE_MAP[params.to],
      });

      console.log("Sarvam text-to-speech success:", result);

      // Handle audio data from the response
      let audioBlob: Blob;
      let audioUrl: string;

      if (result.audio) {
        // If the result contains audio data directly
        audioBlob = new Blob([result.audio], { type: "audio/wav" });
        audioUrl = URL.createObjectURL(audioBlob);
      } else if (result.audio_url) {
        // If the result contains a URL
        const audioResponse = await fetch(result.audio_url);
        audioBlob = await audioResponse.blob();
        audioUrl = URL.createObjectURL(audioBlob);
      } else {
        throw new Error("No audio data received from Sarvam TTS API");
      }

      // Play the audio
      const audio = new Audio(audioUrl);
      await audio.play();

      return {
        from: params.to,
        to: params.to,
        inputText: params.text,
        audioUrl,
      };
    } catch (error) {
      console.error("Sarvam text-to-speech error:", error);
      throw error;
    }
  },
};
