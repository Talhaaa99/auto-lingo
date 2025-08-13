"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Copy, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TranslationResult } from "@/lib/api/types";
import { LANGUAGE_NAMES } from "@/lib/api/types";

interface TranslateCardProps {
  result: TranslationResult | null;
  isLoading: boolean;
  onPlayAudio?: () => void;
  onCopyText?: () => void;
  onRetry?: () => void;
  className?: string;
}

export function TranslateCard({
  result,
  isLoading,
  onPlayAudio,
  onCopyText,
  onRetry,
  className,
}: TranslateCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayAudio = async () => {
    if (onPlayAudio) {
      setIsPlaying(true);
      try {
        await onPlayAudio();
      } finally {
        setIsPlaying(false);
      }
    }
  };

  if (isLoading) {
    return (
      <Card className={cn("p-6 animate-pulse", className)}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-4 bg-muted rounded w-20"></div>
            <div className="h-4 bg-muted rounded w-16"></div>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-full"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
          </div>
          <div className="flex gap-2">
            <div className="h-8 bg-muted rounded w-20"></div>
            <div className="h-8 bg-muted rounded w-16"></div>
          </div>
        </div>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className={cn("p-6 border-dashed", className)}>
        <div className="text-center text-muted-foreground">
          <p>Translation will appear here</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn("p-6 animate-scale-in", className)}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {LANGUAGE_NAMES[result.from]} → {LANGUAGE_NAMES[result.to]}
            </span>
          </div>
          {result.confidence && (
            <span className="text-xs text-muted-foreground">
              {Math.round(result.confidence * 100)}% confident
            </span>
          )}
        </div>

        {/* Input Text */}
        {result.inputText && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Original</p>
            <p className="text-foreground font-medium">{result.inputText}</p>
          </div>
        )}

        {/* Output Text */}
        {result.outputText && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Translation</p>
            <p className="text-foreground font-medium text-lg">
              {result.outputText}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          {result.outputText && onPlayAudio && (
            <Button
              variant="outline"
              size="sm"
              onClick={handlePlayAudio}
              disabled={isPlaying}
              className="bg-transparent"
            >
              <Volume2
                className={cn("h-4 w-4 mr-2", isPlaying && "animate-pulse")}
              />
              {isPlaying ? "Playing..." : "Play"}
            </Button>
          )}

          {result.outputText && onCopyText && (
            <Button
              variant="outline"
              size="sm"
              onClick={onCopyText}
              className="bg-transparent"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
          )}

          {onRetry && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRetry}
              className="bg-transparent"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
