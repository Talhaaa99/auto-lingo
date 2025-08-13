"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AudioRecorderProps {
  onRecordingComplete: (audioBlob: Blob) => void;
  isRecording: boolean;
  onRecordingStart: () => void;
  onRecordingStop: () => void;
  disabled?: boolean;
}

export function AudioRecorder({
  onRecordingComplete,
  isRecording,
  onRecordingStart,
  onRecordingStop,
  disabled = false,
}: AudioRecorderProps) {
  const [recordingTime, setRecordingTime] = useState(0);
  const [internalRecordingState, setInternalRecordingState] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync internal state with external state
  useEffect(() => {
    setInternalRecordingState(isRecording);
  }, [isRecording]);

  // Cleanup function
  const cleanup = useCallback(() => {
    console.log("Cleaning up recording...");
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        console.log("Stopping track:", track.kind);
        track.stop();
      });
      streamRef.current = null;
    }
    
    mediaRecorderRef.current = null;
    chunksRef.current = [];
    setRecordingTime(0);
    setInternalRecordingState(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  const startRecording = useCallback(async () => {
    try {
      console.log("Starting recording...");
      
      // Clean up any existing recording
      cleanup();

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      streamRef.current = stream;
      
      // Use WebM format for better compatibility
      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") 
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";
        
      console.log("Using MIME type:", mimeType);
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType,
      });

      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        console.log("Data available:", event.data.size, "bytes");
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        console.log("MediaRecorder stopped, chunks:", chunksRef.current.length);
        if (chunksRef.current.length > 0) {
          const audioBlob = new Blob(chunksRef.current, {
            type: mediaRecorder.mimeType || "audio/webm",
          });
          console.log("Created audio blob:", audioBlob.size, "bytes");
          onRecordingComplete(audioBlob);
        }
        cleanup();
      };

      mediaRecorder.onerror = (event) => {
        console.error("MediaRecorder error:", event);
        cleanup();
      };

      // Start recording
      mediaRecorder.start(1000); // Collect data every second
      console.log("MediaRecorder started, state:", mediaRecorder.state);
      
      setInternalRecordingState(true);
      onRecordingStart();

      // Start timer
      setRecordingTime(0);
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Error starting recording:", error);
      cleanup();
    }
  }, [onRecordingStart, onRecordingComplete, cleanup]);

  const stopRecording = useCallback(() => {
    console.log("Stop recording called, MediaRecorder state:", mediaRecorderRef.current?.state);
    console.log("Internal recording state:", internalRecordingState);
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      console.log("Stopping MediaRecorder...");
      mediaRecorderRef.current.stop();
    } else {
      console.log("MediaRecorder not in recording state, cleaning up...");
      cleanup();
    }
    
    // Always call onRecordingStop to update parent state
    onRecordingStop();
  }, [onRecordingStop, cleanup, internalRecordingState]);

  const handleButtonClick = useCallback(() => {
    console.log("Button clicked, internalRecordingState:", internalRecordingState);
    if (internalRecordingState) {
      stopRecording();
    } else {
      startRecording();
    }
  }, [internalRecordingState, startRecording, stopRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Recording Button */}
      <div className="relative">
        <Button
          size="lg"
          onClick={handleButtonClick}
          disabled={disabled}
          className={cn(
            "h-20 w-20 rounded-full transition-all duration-300",
            internalRecordingState
              ? "bg-destructive hover:bg-destructive/90 animate-pulse"
              : "bg-primary hover:bg-primary/90 hover:scale-105"
          )}
        >
          {internalRecordingState ? (
            <Square className="h-8 w-8" />
          ) : (
            <Mic className="h-8 w-8" />
          )}
        </Button>

        {/* Recording indicator */}
        {internalRecordingState && (
          <div className="absolute -inset-2 rounded-full border-2 border-destructive animate-ping" />
        )}
      </div>

      {/* Recording Status */}
      <div className="text-center">
        {internalRecordingState ? (
          <div className="space-y-1">
            <p className="text-sm font-medium text-destructive">Recording...</p>
            <p className="text-xs text-muted-foreground">
              {formatTime(recordingTime)}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Tap to start recording
          </p>
        )}
      </div>

      {/* Waveform Placeholder */}
      {internalRecordingState && (
        <div className="flex items-center justify-center space-x-1 h-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="w-1 bg-primary rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 20 + 10}px`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
