'use client'

import { useState } from 'react'
import { Mic, MicOff, Volume2, Globe } from 'lucide-react'

export default function DemoPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [isTranslating, setIsTranslating] = useState(false)

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false)
      if (transcript.trim()) {
        setIsTranslating(true)
        setTimeout(() => {
          setTranslatedText(`[Demo Translation] ${transcript}`)
          setIsTranslating(false)
        }, 1500)
      }
    } else {
      setIsRecording(true)
      setTranscript('')
      setTranslatedText('')
    }
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🏥 Healthcare Translation Demo
          </h1>
          <p className="text-lg text-gray-600">
            This is a demonstration of the healthcare translation app functionality.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Voice Recording Demo
            </h2>
            
            <div className="flex justify-center items-center gap-6 mb-6">
              <button
                onClick={toggleRecording}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isRecording 
                    ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg scale-110' 
                    : 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg'
                }`}
              >
                {isRecording ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
              </button>
            </div>
            
            <div className="text-sm text-gray-600 mb-4">
              {isRecording ? (
                <div className="flex items-center justify-center text-red-500">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                  Demo Mode: Click to simulate recording
                </div>
              ) : (
                <div className="flex items-center justify-center text-gray-500">
                  <Mic className="w-4 h-4 mr-2" />
                  Click to start demo recording
                </div>
              )}
            </div>

            <div className="bg-blue-50 rounded-lg p-4 text-left max-w-md mx-auto">
              <h3 className="font-semibold text-blue-800 mb-2">Demo Instructions:</h3>
              <ol className="text-sm text-blue-700 space-y-1">
                <li>1. Click the microphone button</li>
                <li>2. Type or paste text below</li>
                <li>3. Click again to "stop recording"</li>
                <li>4. See automatic translation</li>
                <li>5. Use speak buttons for audio</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Demo Text Input</h3>
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Type or paste text here to simulate speech input..."
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                🇺🇸 Original Text (English)
              </h3>
              {transcript && (
                <button
                  onClick={() => speakText(transcript)}
                  className="p-2 text-blue-500 hover:text-blue-600 transition-colors"
                  title="Speak text"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              )}
            </div>
            
            <div className="min-h-[200px] p-4 bg-gray-50 rounded-lg border border-gray-200">
              {transcript ? (
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {transcript}
                </p>
              ) : (
                <p className="text-gray-400 italic">
                  Text will appear here...
                </p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                🌍 Translation (Demo)
              </h3>
              {translatedText && (
                <button
                  onClick={() => speakText(translatedText)}
                  className="p-2 text-blue-500 hover:text-blue-600 transition-colors"
                  title="Speak translation"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              )}
            </div>
            
            <div className="min-h-[200px] p-4 bg-blue-50 rounded-lg border border-blue-200">
              {isTranslating ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  <span className="ml-3 text-blue-600">Translating...</span>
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
        </div>
      </div>
    </div>
  )
} 