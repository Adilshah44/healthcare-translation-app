'use client'

import { useState } from 'react'
import { 
  BarChart3, TrendingUp, Users, Globe, 
  Activity, Calendar, Clock, Target,
  CheckCircle, AlertCircle, XCircle
} from 'lucide-react'

interface AnalyticsDashboardProps {
  stats: {
    totalTranslations: number
    languagesUsed: number
    accuracyRate: number
    activeUsers: number
  }
}

export default function AnalyticsDashboard({ stats }: AnalyticsDashboardProps) {
  const [timeRange, setTimeRange] = useState('7d')
  
  const translationData = [
    { day: 'Mon', count: 45, accuracy: 98.2 },
    { day: 'Tue', count: 52, accuracy: 97.8 },
    { day: 'Wed', count: 38, accuracy: 99.1 },
    { day: 'Thu', count: 61, accuracy: 98.5 },
    { day: 'Fri', count: 47, accuracy: 97.9 },
    { day: 'Sat', count: 23, accuracy: 98.7 },
    { day: 'Sun', count: 19, accuracy: 99.0 }
  ]

  const languageUsage = [
    { language: 'Spanish', count: 45, percentage: 35 },
    { language: 'French', count: 28, percentage: 22 },
    { language: 'German', count: 22, percentage: 17 },
    { language: 'Chinese', count: 18, percentage: 14 },
    { language: 'Arabic', count: 15, percentage: 12 }
  ]

  const recentActivity = [
    { id: 1, type: 'success', message: 'Translation completed - Patient consultation #1247', time: '2 min ago', user: 'Dr. Smith' },
    { id: 2, type: 'info', message: 'New medical terminology added - "Cardiovascular"', time: '5 min ago', user: 'System' },
    { id: 3, type: 'warning', message: 'Low accuracy detected - Medical term "Hypertension"', time: '8 min ago', user: 'Dr. Johnson' },
    { id: 4, type: 'success', message: 'Batch translation completed - 15 documents', time: '12 min ago', user: 'Nurse Williams' }
  ]

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return <CheckCircle className="w-4 h-4 text-blue-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Analytics Dashboard</h2>
        <div className="flex space-x-2">
          {['1d', '7d', '30d', '90d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                timeRange === range
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Translations</p>
              <p className="text-3xl font-bold">{stats.totalTranslations.toLocaleString()}</p>
              <p className="text-blue-100 text-sm">+12% from last week</p>
            </div>
            <TrendingUp className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Accuracy Rate</p>
              <p className="text-3xl font-bold">{stats.accuracyRate}%</p>
              <p className="text-green-100 text-sm">+0.5% from last week</p>
            </div>
            <Target className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Languages Used</p>
              <p className="text-3xl font-bold">{stats.languagesUsed}</p>
              <p className="text-purple-100 text-sm">+2 new this month</p>
            </div>
            <Globe className="w-12 h-12 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Active Users</p>
              <p className="text-3xl font-bold">{stats.activeUsers}</p>
              <p className="text-orange-100 text-sm">+5 new this week</p>
            </div>
            <Users className="w-12 h-12 text-orange-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Translation Trends</h3>
          <div className="space-y-4">
            {translationData.map((day) => (
              <div key={day.day} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600 w-12">{day.day}</span>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(day.count / 70) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{day.count}</p>
                  <p className="text-xs text-gray-500">{day.accuracy}% accuracy</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Language Distribution</h3>
          <div className="space-y-4">
            {languageUsage.map((lang) => (
              <div key={lang.language} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">{lang.language}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${lang.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-12 text-right">
                    {lang.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                {getStatusIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                <p className="text-sm text-gray-500">
                  {activity.time} • {activity.user}
                </p>
              </div>
              <div className="flex-shrink-0">
                <button className="text-sm text-blue-600 hover:text-blue-800">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">Performance Insights</h3>
            <p className="text-indigo-100">
              Your translation accuracy is above industry average. 
              Consider adding more medical terminology for specialized fields.
            </p>
          </div>
          <Activity className="w-16 h-16 text-indigo-200" />
        </div>
      </div>
    </div>
  )
} 