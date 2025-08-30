'use client'

import { useState, useEffect } from 'react'
import { 
  Mic, MicOff, Volume2, Globe, Shield, Heart, 
  BarChart3, Users, Clock, FileText, Search, 
  Bell, Settings, User, TrendingUp, Activity,
  Calendar, Database, Zap, Award, Star
} from 'lucide-react'
import TranslationApp from '@/components/TranslationApp'
import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import MedicalTerminology from '@/components/MedicalTerminology'
import UserProfile from '@/components/UserProfile'
import NotificationCenter from '@/components/NotificationCenter'

export default function Home() {
  const [activeTab, setActiveTab] = useState('translation')
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'success', message: 'Translation completed successfully', time: '2 min ago' },
    { id: 2, type: 'info', message: 'New medical terminology added', time: '5 min ago' },
    { id: 3, type: 'warning', message: 'Microphone access required', time: '10 min ago' }
  ])

  const [stats, setStats] = useState({
    totalTranslations: 104,
    languagesUsed: 8,
    accuracyRate: 98.5,
    activeUsers: 20
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-red-500" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">MediTranslate Pro</h1>
                <p className="hidden sm:block text-sm text-gray-600">Healthcare Communication Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <NotificationCenter notifications={notifications} />
              <UserProfile />
              <button className="btn-secondary hidden sm:inline-flex items-center">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="mx-auto w-full max-w-7xl px-2 sm:px-4 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar">
            {[
              { id: 'translation', label: 'Translation', icon: Mic, count: stats.totalTranslations },
              { id: 'analytics', label: 'Analytics', icon: BarChart3, count: stats.activeUsers },
              { id: 'terminology', label: 'Medical Terms', icon: Database, count: 1500 },
              { id: 'history', label: 'History', icon: Clock, count: 89 }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 px-3 sm:px-4 border-b-2 text-sm sm:text-base whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className="ml-1 bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                  {tab.count.toLocaleString()}
                </span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Total Translations</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.totalTranslations.toLocaleString()}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Languages Used</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.languagesUsed}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Accuracy Rate</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.accuracyRate}%</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Active Users</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{stats.activeUsers}</p>
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'translation' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-3 sm:p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Real-Time Translation</h2>
                <div className="hidden sm:flex items-center space-x-2">
                  <div className="flex items-center text-sm text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    Live
                  </div>
                  <span className="text-gray-400">|</span>
                  <span className="text-sm text-gray-600">HIPAA Compliant</span>
                </div>
              </div>
              <TranslationApp />
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl shadow-lg p-3 sm:p-6 border border-gray-100">
            <AnalyticsDashboard stats={stats} />
          </div>
        )}

        {activeTab === 'terminology' && (
          <div className="bg-white rounded-xl shadow-lg p-3 sm:p-6 border border-gray-100">
            <MedicalTerminology />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="bg-white rounded-xl shadow-lg p-3 sm:p-6 border border-gray-100">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Translation History</h2>
            <div className="space-y-3 sm:space-y-4">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Patient Consultation #{item}</p>
                      <p className="text-xs sm:text-sm text-gray-600">English → Spanish • 2 min ago</p>
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-0 flex items-center space-x-2">
                    <button className="btn-secondary text-xs sm:text-sm">View</button>
                    <button className="btn-secondary text-xs sm:text-sm">Download</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-900 text-white mt-10 sm:mt-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center mb-3 sm:mb-4">
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-red-500 mr-2 sm:mr-3" />
                <span className="text-lg sm:text-xl font-bold">MediTranslate Pro</span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base">
                Breaking down language barriers in healthcare with AI-powered translation.
              </p>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Features</h3>
              <ul className="space-y-1 sm:space-y-2 text-gray-300 text-sm">
                <li>Real-time Translation</li>
                <li>Medical Terminology</li>
                <li>HIPAA Compliance</li>
                <li>Multi-language Support</li>
              </ul>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Support</h3>
              <ul className="space-y-1 sm:space-y-2 text-gray-300 text-sm">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Contact Support</li>
                <li>Training</li>
              </ul>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Legal</h3>
              <ul className="space-y-1 sm:space-y-2 text-gray-300 text-sm">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>HIPAA Compliance</li>
                <li>Security</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-4 text-center text-gray-400 text-xs sm:text-sm">
            <p>&copy; 2025 MediTranslate Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
} 