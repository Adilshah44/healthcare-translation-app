import { useState, useEffect, useRef, useCallback } from 'react'

interface UseSpeechRecognitionReturn {
  transcript: string
  isListening: boolean
  startListening: () => Promise<void> | void
  stopListening: () => void
  resetTranscript: () => void
}

export function useSpeechRecognition(language: string): UseSpeechRecognitionReturn {
  const [transcript, setTranscript] = useState('')
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const supportedRef = useRef<boolean>(false)

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognitionCtor: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognitionCtor) {
        supportedRef.current = true
        // Stop previous instance if any
        if (recognitionRef.current) {
          try { recognitionRef.current.stop() } catch {}
        }
        const recognition: SpeechRecognition = new SpeechRecognitionCtor()
        recognitionRef.current = recognition

        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
        recognition.continuous = !isIOS // iOS tends to be more stable without continuous
        recognition.interimResults = true
        recognition.lang = language

        recognition.onstart = () => {
          setIsListening(true)
          console.log('Speech recognition started')
        }

        recognition.onresult = (event: SpeechRecognitionEvent) => {
          let finalTranscript = ''
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const piece = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              finalTranscript += piece
            }
          }
          if (finalTranscript) {
            setTranscript(prev => (prev ? prev + ' ' : '') + finalTranscript)
          }
        }

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setIsListening(false)
          if (event.error === 'not-allowed') {
            alert('Microphone permission was denied. Please allow access in your browser settings.')
          } else if (event.error === 'no-speech') {
            console.log('No speech detected')
          } else if (event.error === 'aborted') {
            // benign when manually stopped
          }
        }

        recognition.onend = () => {
          setIsListening(false)
          console.log('Speech recognition ended')
        }
      } else {
        supportedRef.current = false
        console.warn('Speech recognition not supported in this browser')
      }
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop() } catch {}
      }
    }
  }, [language])

  const startListening = useCallback(async () => {
    if (!supportedRef.current || !recognitionRef.current) {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge on desktop/mobile.')
      return
    }
    if (isListening) return

    // Re-apply language just before starting
    try { recognitionRef.current.lang = language as any } catch {}

    // Request mic permission first to reliably trigger prompt
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        await navigator.mediaDevices.getUserMedia({ audio: true })
      }
    } catch (err) {
      console.error('Microphone permission error:', err)
      alert('Unable to access microphone. Please allow mic permission and try again.')
      return
    }

    try {
      recognitionRef.current.start()
    } catch (error) {
      // InvalidStateError can occur if already started; attempt a stop-start cycle
      try {
        recognitionRef.current.stop()
        setTimeout(() => {
          try { recognitionRef.current && recognitionRef.current.start() } catch (e) { console.error('Retry start failed:', e) }
        }, 150)
      } catch (e) {
        console.error('Error starting speech recognition:', error)
      }
    }
  }, [isListening, language])

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop()
      } catch (error) {
        console.error('Error stopping speech recognition:', error)
      }
    }
  }, [isListening])

  const resetTranscript = useCallback(() => {
    setTranscript('')
  }, [])

  return {
    transcript: transcript.trim(),
    isListening,
    startListening,
    stopListening,
    resetTranscript,
  }
} 