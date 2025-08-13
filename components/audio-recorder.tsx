"use client"

import { useState, useRef, useCallback } from "react"
import { Mic, Square } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AudioRecorderProps {
  onRecordingComplete: (audioBlob: Blob) => void
  isRecording: boolean
  onRecordingStart: () => void
  onRecordingStop: () => void
  disabled?: boolean
}

export function AudioRecorder({
  onRecordingComplete,
  isRecording,
  onRecordingStart,
  onRecordingStop,
  disabled = false,
}: AudioRecorderProps) {
  const [recordingTime, setRecordingTime] = useState(0)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)

      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/wav" })
        onRecordingComplete(audioBlob)

        // Stop all tracks to release microphone
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      onRecordingStart()

      // Start timer
      setRecordingTime(0)
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } catch (error) {
      console.error("Error starting recording:", error)
    }
  }, [onRecordingStart, onRecordingComplete])

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop()
      onRecordingStop()

      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [onRecordingStop])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Recording Button */}
      <div className="relative">
        <Button
          size="lg"
          onClick={isRecording ? stopRecording : startRecording}
          disabled={disabled}
          className={cn(
            "h-20 w-20 rounded-full transition-all duration-300",
            isRecording
              ? "bg-destructive hover:bg-destructive/90 animate-pulse"
              : "bg-primary hover:bg-primary/90 hover:scale-105",
          )}
        >
          {isRecording ? <Square className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
        </Button>

        {/* Recording indicator */}
        {isRecording && <div className="absolute -inset-2 rounded-full border-2 border-destructive animate-ping" />}
      </div>

      {/* Recording Status */}
      <div className="text-center">
        {isRecording ? (
          <div className="space-y-1">
            <p className="text-sm font-medium text-destructive">Recording...</p>
            <p className="text-xs text-muted-foreground">{formatTime(recordingTime)}</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Tap to start recording</p>
        )}
      </div>

      {/* Waveform Placeholder */}
      {isRecording && (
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
  )
}
