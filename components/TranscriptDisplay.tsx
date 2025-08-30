'use client'

import { useState, useRef, useEffect } from 'react'
import { Volume2, Copy, Check } from 'lucide-react'

interface Language {
  code: string
  name: string
  flag: string
}

interface TranscriptDisplayProps {
  originalText: string
  translatedText: string
  isTranslating: boolean
  inputLanguage: string
  outputLanguage: string
  supportedLanguages: Language[]
}

export default function TranscriptDisplay({
  originalText,
  translatedText,
  isTranslating,
  inputLanguage,
  outputLanguage,
  supportedLanguages
}: TranscriptDisplayProps) {
  const [copied, setCopied] = useState<'original' | 'translated' | null>(null)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null)

  const inputLang = supportedLanguages.find(lang => lang.code === inputLanguage)
  const outputLang = supportedLanguages.find(lang => lang.code === outputLanguage)

  const copyToClipboard = async (text: string, type: 'original' | 'translated') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const speakText = (text: string, language: string) => {
    if (speechRef.current) {
      speechSynthesis.cancel()
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = language
    utterance.rate = 0.9
    utterance.pitch = 1

    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    speechRef.current = utterance
    speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    if (speechRef.current) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  useEffect(() => {
    return () => {
      if (speechRef.current) {
        speechSynthesis.cancel()
      }
    }
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Original Transcript */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            {inputLang?.flag} Original Text ({inputLang?.name})
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => copyToClipboard(originalText, 'original')}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              title="Copy text"
            >
              {copied === 'original' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
            {originalText && (
              <button
                onClick={() => speakText(originalText, inputLanguage)}
                className="p-2 text-healthcare-500 hover:text-healthcare-600 transition-colors"
                title="Speak text"
                disabled={isSpeaking}
              >
                <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
              </button>
            )}
          </div>
        </div>
        
        <div className="min-h-[200px] p-4 bg-gray-50 rounded-lg border border-gray-200">
          {originalText ? (
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {originalText}
            </p>
          ) : (
            <p className="text-gray-400 italic">
              Start speaking to see the transcript here...
            </p>
          )}
        </div>
      </div>

      {/* Translated Transcript */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            {outputLang?.flag} Translation ({outputLang?.name})
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => copyToClipboard(translatedText, 'translated')}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              title="Copy translation"
            >
              {copied === 'translated' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
            {translatedText && (
              <button
                onClick={() => speakText(translatedText, outputLanguage)}
                className="p-2 text-healthcare-500 hover:text-healthcare-600 transition-colors"
                title="Speak translation"
                disabled={isSpeaking}
              >
                <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
              </button>
            )}
          </div>
        </div>
        
        <div className="min-h-[200px] p-4 bg-healthcare-50 rounded-lg border border-healthcare-200">
          {isTranslating ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-healthcare-500"></div>
              <span className="ml-3 text-healthcare-600">Translating...</span>
            </div>
          ) : translatedText ? (
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {translatedText}
            </p>
          ) : (
            <p className="text-gray-400 italic">
              Translation will appear here...
            </p>
          )}
        </div>
      </div>

      {/* Stop Speaking Button */}
      {isSpeaking && (
        <div className="fixed bottom-6 right-6">
          <button
            onClick={stopSpeaking}
            className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-colors"
            title="Stop speaking"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  )
} 