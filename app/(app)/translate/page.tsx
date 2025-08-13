"use client";

import type React from "react";

import { useState, useCallback, useMemo, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LanguageSelector } from "@/components/language-selector";
import { AudioRecorder } from "@/components/audio-recorder";
import { TranslateCard } from "@/components/translate-card";
import { FunkyWrapper } from "@/components/funky-wrapper";
import { useAppStore } from "@/lib/store";
import { translateApi } from "@/lib/api/translate";
import type { Language, TranslationResult } from "@/lib/api/types";
import { useToast } from "@/hooks/use-toast";

export default function TranslatePage() {
  const { toast } = useToast();
  const {
    defaultFromLanguage,
    defaultToLanguage,
    isRecording,
    isTranslating,
    setIsRecording,
    setIsTranslating,
    autoPlayTranslations,
    funkyMode,
  } = useAppStore();

  const [fromLanguage, setFromLanguage] =
    useState<Language>(defaultFromLanguage);
  const [toLanguage, setToLanguage] = useState<Language>(defaultToLanguage);
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [activeTab, setActiveTab] = useState<"voice" | "text">("voice");

  // Debug recording state
  useEffect(() => {
    console.log("Recording state changed:", isRecording);
  }, [isRecording]);

  // Memoize the wrapper component to prevent re-renders
  const WrapperComponent = useMemo(() => {
    return funkyMode
      ? FunkyWrapper
      : ({ children }: { children: React.ReactNode }) => <>{children}</>;
  }, [funkyMode]);

  const handleSwapLanguages = useCallback(() => {
    if (fromLanguage !== "auto") {
      setFromLanguage(toLanguage);
      setToLanguage(fromLanguage);
    }
  }, [fromLanguage, toLanguage]);

  const handleTextTranslation = useCallback(async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    try {
      const translationResult = await translateApi.textToText({
        text: inputText,
        from: fromLanguage,
        to: toLanguage,
      });

      setResult(translationResult);

      if (autoPlayTranslations && translationResult.outputText) {
        try {
          await translateApi.textToSpeech({
            text: translationResult.outputText,
            to: toLanguage,
          });
        } catch (error) {
          console.error("TTS error:", error);
        }
      }
    } catch (error) {
      console.error("Translation error:", error);
      toast({
        title: "Translation Error",
        description: "Failed to translate text. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTranslating(false);
    }
  }, [inputText, fromLanguage, toLanguage, autoPlayTranslations, toast]);

  const handleRecordingComplete = useCallback(
    async (audioBlob: Blob) => {
      console.log("Recording completed, blob size:", audioBlob.size);
      setIsTranslating(true);
      try {
        const speechResult = await translateApi.speechToText({
          audioBlob,
          from: fromLanguage,
        });

        if (speechResult.inputText) {
          const translationResult = await translateApi.textToText({
            text: speechResult.inputText,
            from: speechResult.from,
            to: toLanguage,
          });

          setResult({
            ...translationResult,
            confidence: Math.min(
              speechResult.confidence || 0.8,
              translationResult.confidence || 0.8
            ),
          });

          if (autoPlayTranslations && translationResult.outputText) {
            try {
              await translateApi.textToSpeech({
                text: translationResult.outputText,
                to: toLanguage,
              });
            } catch (error) {
              console.error("TTS error:", error);
            }
          }
        }
      } catch (error) {
        console.error("Speech translation error:", error);
        toast({
          title: "Translation Error",
          description: "Failed to process audio. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsTranslating(false);
      }
    },
    [fromLanguage, toLanguage, autoPlayTranslations, toast]
  );

  const handlePlayAudio = useCallback(async () => {
    if (result?.outputText) {
      try {
        await translateApi.textToSpeech({
          text: result.outputText,
          to: toLanguage,
        });
      } catch (error) {
        console.error("TTS error:", error);
        toast({
          title: "Audio Error",
          description: "Failed to play audio. Please try again.",
          variant: "destructive",
        });
      }
    }
  }, [result, toLanguage, toast]);

  const handleCopyText = useCallback(() => {
    if (result?.outputText) {
      navigator.clipboard.writeText(result.outputText);
      toast({
        title: "Copied!",
        description: "Translation copied to clipboard.",
      });
    }
  }, [result, toast]);

  const handleRetry = useCallback(() => {
    if (activeTab === "text") {
      handleTextTranslation();
    }
  }, [activeTab, handleTextTranslation]);

  const handleRecordingStart = useCallback(() => {
    console.log("Starting recording...");
    setIsRecording(true);
  }, [setIsRecording]);

  const handleRecordingStop = useCallback(() => {
    console.log("Stopping recording...");
    setIsRecording(false);
  }, [setIsRecording]);

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      {/* Language Selector */}
      <WrapperComponent>
        <Card className="p-4 mb-6 animate-scale-in">
          <LanguageSelector
            fromLanguage={fromLanguage}
            toLanguage={toLanguage}
            onFromLanguageChange={setFromLanguage}
            onToLanguageChange={setToLanguage}
            onSwapLanguages={handleSwapLanguages}
          />
        </Card>
      </WrapperComponent>

      {/* Input Tabs */}
      <WrapperComponent>
        <Card
          className="p-6 mb-6 animate-scale-in"
          style={{ animationDelay: "0.1s" }}
        >
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as "voice" | "text")}
          >
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="voice">Voice</TabsTrigger>
              <TabsTrigger value="text">Text</TabsTrigger>
            </TabsList>

            <TabsContent value="voice" className="space-y-4">
              <AudioRecorder
                onRecordingComplete={handleRecordingComplete}
                isRecording={isRecording}
                onRecordingStart={handleRecordingStart}
                onRecordingStop={handleRecordingStop}
                disabled={isTranslating}
              />
            </TabsContent>

            <TabsContent value="text" className="space-y-4">
              <div className="space-y-4">
                <Input
                  placeholder="Type text to translate..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="bg-background border-border"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleTextTranslation();
                    }
                  }}
                />
                <Button
                  onClick={handleTextTranslation}
                  disabled={!inputText.trim() || isTranslating}
                  className="w-full"
                >
                  {isTranslating ? "Translating..." : "Translate"}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </WrapperComponent>

      {/* Result */}
      <WrapperComponent>
        <TranslateCard
          result={result}
          isLoading={isTranslating}
          onPlayAudio={handlePlayAudio}
          onCopyText={handleCopyText}
          onRetry={handleRetry}
          className="animate-scale-in"
          style={{ animationDelay: "0.2s" } as any}
        />
      </WrapperComponent>
    </div>
  );
}
