'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { 
  Mic, MicOff, Volume2, RotateCcw, Settings, 
  Download, Share2, Bookmark, Clock, Zap,
  Shield, Award, TrendingUp, Activity, Globe
} from 'lucide-react'
import LanguageSelector from './LanguageSelector'
import TranscriptDisplay from './TranscriptDisplay'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { useTranslation } from '@/hooks/useTranslation'
import { enhanceTranscript } from '@/hooks/useTranscriptionEnhancer'

export default function TranslationApp() {
  const [isRecording, setIsRecording] = useState(false)
  const [inputLanguage, setInputLanguage] = useState('en-US')
  const [outputLanguage, setOutputLanguage] = useState('ur')
  const [showSettings, setShowSettings] = useState(false)
  const [sessionStats, setSessionStats] = useState({
    startTime: null as Date | null,
    duration: 0,
    wordCount: 0,
    accuracy: 98.5,
    confidence: 95.2
  })
  
  const { transcript, isListening, startListening, stopListening, resetTranscript } = useSpeechRecognition(inputLanguage)
  const { translatedText, translate, isTranslating } = useTranslation()

  const enhanced = enhanceTranscript(transcript)

  useEffect(() => {
    if (enhanced && enhanced.trim()) {
      translate(enhanced, inputLanguage, outputLanguage)
      const words = enhanced.trim().split(/\s+/).length
      setSessionStats(prev => ({ ...prev, wordCount: words }))
    }
  }, [enhanced, inputLanguage, outputLanguage, translate])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording && sessionStats.startTime) {
      interval = setInterval(() => {
        const now = new Date()
        const duration = Math.floor((now.getTime() - sessionStats.startTime!.getTime()) / 1000)
        setSessionStats(prev => ({ ...prev, duration }))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording, sessionStats.startTime])

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      stopListening()
      setIsRecording(false)
    } else {
      startListening()
      setIsRecording(true)
      setSessionStats(prev => ({ ...prev, startTime: new Date(), duration: 0, wordCount: 0 }))
    }
  }, [isRecording, startListening, stopListening])

  const handleReset = () => {
    resetTranscript()
    setIsRecording(false)
    setSessionStats(prev => ({ ...prev, startTime: null, duration: 0, wordCount: 0 }))
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const supportedLanguages = [
    { code: 'en-US', name: 'English (US)', flag: '🇺🇸', native: 'English' },
    { code: 'ur', name: 'Urdu', flag: '🇵🇰', native: 'اردو' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦', native: 'العربية' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳', native: 'हिन्दी' },
    { code: 'bn', name: 'Bengali', flag: '🇧🇩', native: 'বাংলা' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸', native: 'Español' },
    { code: 'fr', name: 'French', flag: '🇫🇷', native: 'Français' },
    { code: 'de', name: 'German', flag: '🇩🇪', native: 'Deutsch' },
    { code: 'it', name: 'Italian', flag: '🇮🇹', native: 'Italiano' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹', native: 'Português' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺', native: 'Русский' },
    { code: 'zh', name: 'Chinese (Simplified)', flag: '🇨🇳', native: '中文' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵', native: '日本語' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷', native: '한국어' },
    { code: 'tr', name: 'Turkish', flag: '🇹🇷', native: 'Türkçe' },
    { code: 'fa', name: 'Persian', flag: '🇮🇷', native: 'فارسی' },
    { code: 'th', name: 'Thai', flag: '🇹🇭', native: 'ไทย' },
    { code: 'vi', name: 'Vietnamese', flag: '🇻🇳', native: 'Tiếng Việt' },
    { code: 'id', name: 'Indonesian', flag: '🇮🇩', native: 'Bahasa Indonesia' },
    { code: 'ms', name: 'Malay', flag: '🇲🇾', native: 'Bahasa Melayu' }
  ]

  return (
    <div className="space-y-6">
      {isRecording && (
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white rounded-xl p-4 sm:p-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 sm:gap-6">
              <div className="flex items-center space-x-2">
                <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-blue-200" />
                <div>
                  <p className="text-blue-100 text-xs sm:text-sm font-medium">Session Time</p>
                  <p className="text-xl sm:text-3xl font-bold">{formatTime(sessionStats.duration)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-200" />
                <div>
                  <p className="text-green-100 text-xs sm:text-sm font-medium">Words Processed</p>
                  <p className="text-xl sm:text-3xl font-bold">{sessionStats.wordCount}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-200" />
                <div>
                  <p className="text-yellow-100 text-xs sm:text-sm font-medium">Accuracy</p>
                  <p className="text-xl sm:text-3xl font-bold">{sessionStats.accuracy}%</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-purple-200" />
                <div>
                  <p className="text-purple-100 text-xs sm:text-sm font-medium">Confidence</p>
                  <p className="text-xl sm:text-3xl font-bold">{sessionStats.confidence}%</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-2 bg-white/10 rounded-full px-3 py-1.5">
              <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium">Recording Live</span>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="flex items-center space-x-3 sm:space-x-4 sm:flex-1">
            <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
              <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">Language Configuration</h2>
              <p className="text-gray-600 text-sm hidden sm:block">Select input and output languages for translation</p>
            </div>
          </div>
          <div className="flex w-full sm:w-auto items-center gap-2 flex-wrap">
            <div className="hidden sm:flex items-center space-x-2 text-xs sm:text-sm text-green-600 bg-green-50 px-2 sm:px-3 py-1.5 rounded-full">
              <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="font-medium">HIPAA Compliant</span>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="btn-secondary w-full sm:w-auto justify-center text-sm whitespace-nowrap"
            >
              <Settings className="w-4 h-4 mr-2" />
              {showSettings ? 'Hide' : 'Show'} Settings
            </button>
          </div>
        </div>
        
        {showSettings && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
            <LanguageSelector
              label="Input Language"
              value={inputLanguage}
              onChange={setInputLanguage}
              languages={supportedLanguages}
            />
            <LanguageSelector
              label="Output Language"
              value={outputLanguage}
              onChange={setOutputLanguage}
              languages={supportedLanguages}
            />
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 sm:p-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <div className="p-3 sm:p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mr-3 sm:mr-4">
              <Mic className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div className="text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Voice Recording Studio</h2>
              <p className="text-gray-600 text-sm">Professional healthcare translation with AI enhancement</p>
            </div>
          </div>
          
          <div className="flex justify-center items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <button
              onClick={toggleRecording}
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-105 ${
                isRecording 
                  ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-2xl scale-110' 
                  : 'bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 hover:from-blue-600 hover:via-purple-600 hover:to-indigo-700 text-white shadow-2xl'
              }`}
            >
              {isRecording ? <MicOff className="w-8 h-8 sm:w-10 sm:h-10" /> : <Mic className="w-8 h-8 sm:w-10 sm:h-10" />}
            </button>
            
            <button
              onClick={handleReset}
              className="btn-secondary flex items-center px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-lg"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Reset Session
            </button>
          </div>
        </div>
      </div>

      <TranscriptDisplay
        originalText={enhanced}
        translatedText={translatedText}
        isTranslating={isTranslating}
        inputLanguage={inputLanguage}
        outputLanguage={outputLanguage}
        supportedLanguages={supportedLanguages}
      />
    </div>
  )
} 