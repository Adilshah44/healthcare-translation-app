'use client'

import { useState } from 'react'
import { Search, Filter, BookOpen, Heart, Brain, Eye, Activity, Stethoscope, Plus, Star, ActivitySquare } from 'lucide-react'

export default function MedicalTerminology() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [favorites, setFavorites] = useState<string[]>([])

  const categories = [
    { id: 'all', name: 'All Categories', icon: BookOpen, count: 1500 },
    { id: 'cardiology', name: 'Cardiology', icon: Heart, count: 245 },
    { id: 'neurology', name: 'Neurology', icon: Brain, count: 189 },
    { id: 'ophthalmology', name: 'Ophthalmology', icon: Eye, count: 156 },
    { id: 'pulmonology', name: 'Pulmonology', icon: ActivitySquare, count: 134 },
    { id: 'gastroenterology', name: 'Gastroenterology', icon: Stethoscope, count: 167 }
  ]

  const medicalTerms = [
    {
      id: 1,
      term: 'Hypertension',
      category: 'cardiology',
      definition: 'High blood pressure, typically defined as blood pressure higher than 130/80 mm Hg.',
      translations: {
        spanish: 'Hipertensión',
        french: 'Hypertension',
        german: 'Hypertonie',
        chinese: '高血压'
      },
      difficulty: 'intermediate'
    },
    {
      id: 2,
      term: 'Myocardial Infarction',
      category: 'cardiology',
      definition: 'Heart attack; death of heart muscle tissue due to loss of blood supply.',
      translations: {
        spanish: 'Infarto de miocardio',
        french: 'Infarctus du myocarde',
        german: 'Myokardinfarkt',
        chinese: '心肌梗塞'
      },
      difficulty: 'advanced'
    },
    {
      id: 3,
      term: 'Cerebrovascular Accident',
      category: 'neurology',
      definition: 'Stroke; sudden loss of brain function due to disruption of blood supply.',
      translations: {
        spanish: 'Accidente cerebrovascular',
        french: 'Accident vasculaire cérébral',
        german: 'Schlaganfall',
        chinese: '中风'
      },
      difficulty: 'advanced'
    },
    {
      id: 4,
      term: 'Diabetes Mellitus',
      category: 'endocrinology',
      definition: 'A group of metabolic disorders characterized by high blood sugar levels.',
      translations: {
        spanish: 'Diabetes mellitus',
        french: 'Diabète sucré',
        german: 'Diabetes mellitus',
        chinese: '糖尿病'
      },
      difficulty: 'intermediate'
    },
    {
      id: 5,
      term: 'Pneumonia',
      category: 'pulmonology',
      definition: 'Infection that inflames the air sacs in one or both lungs.',
      translations: {
        spanish: 'Neumonía',
        french: 'Pneumonie',
        german: 'Lungenentzündung',
        chinese: '肺炎'
      },
      difficulty: 'basic'
    }
  ]

  const filteredTerms = medicalTerms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleFavorite = (termId: string) => {
    setFavorites(prev => 
      prev.includes(termId) 
        ? prev.filter(id => id !== termId)
        : [...prev, termId]
    )
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'basic': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Medical Terminology Database</h2>
          <p className="text-gray-600">Search and explore medical terms with translations</p>
        </div>
        <button className="btn-primary flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add New Term
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search medical terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </option>
              ))}
            </select>
            <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <category.icon className="w-4 h-4" />
            <span>{category.name}</span>
            <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
              {category.count}
            </span>
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filteredTerms.map((term) => (
          <div key={term.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{term.term}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(term.difficulty)}`}>
                    {term.difficulty}
                  </span>
                  <span className="text-sm text-gray-500 capitalize">{term.category}</span>
                </div>
                <p className="text-gray-700 mb-4">{term.definition}</p>
                
                {/* Translations */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(term.translations).map(([lang, translation]) => (
                    <div key={lang} className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">{lang}</p>
                      <p className="text-sm font-medium text-gray-900">{translation}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => toggleFavorite(term.term)}
                  className={`p-2 rounded-lg transition-colors ${
                    favorites.includes(term.term)
                      ? 'text-yellow-500 bg-yellow-50'
                      : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
                  }`}
                >
                  <Star className={`w-5 h-5 ${favorites.includes(term.term) ? 'fill-current' : ''}`} />
                </button>
                <button className="btn-secondary text-sm">Use in Translation</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTerms.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No terms found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Quick Add Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Missing a term?</h3>
            <p className="text-blue-700">Help improve our medical terminology database by adding new terms</p>
          </div>
          <button className="btn-primary bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Suggest Term
          </button>
        </div>
      </div>
    </div>
  )
} 