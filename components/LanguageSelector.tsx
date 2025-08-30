'use client'

interface Language {
  code: string
  name: string
  flag: string
  native: string
}

interface LanguageSelectorProps {
  label: string
  value: string
  onChange: (value: string) => void
  languages: Language[]
}

export default function LanguageSelector({ label, value, onChange, languages }: LanguageSelectorProps) {
  const selectedLanguage = languages.find(lang => lang.code === value)

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="input-field appearance-none pr-12 text-base"
        >
          {languages.map((language) => (
            <option key={language.code} value={language.code}>
              {language.flag} {language.name} ({language.native})
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{selectedLanguage?.flag}</span>
            <span className="text-gray-400">▼</span>
          </div>
        </div>
      </div>
      
      {/* Language Info */}
      {selectedLanguage && (
        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{selectedLanguage.flag}</span>
            <div>
              <p className="text-sm font-medium text-blue-900">{selectedLanguage.name}</p>
              <p className="text-sm text-blue-700">{selectedLanguage.native}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 