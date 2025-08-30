import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

function normalizeLang(code: string): string {
  const map: Record<string, string> = {
    'en-US': 'en',
    'zh': 'zh',
  }
  return map[code] || code
}

async function translateWithLibre(text: string, fromLang: string, toLang: string) {
  const source = normalizeLang(fromLang)
  const target = normalizeLang(toLang)
  const res = await fetch('https://libretranslate.com/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: text, source, target, format: 'text' }),
  })
  if (!res.ok) {
    const msg = await res.text()
    throw new Error(`LibreTranslate failed: ${res.status} ${msg}`)
  }
  const data = await res.json()
  return String(data.translatedText || '')
}

async function translateWithMyMemory(text: string, fromLang: string, toLang: string) {
  const source = normalizeLang(fromLang)
  const target = normalizeLang(toLang)
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(source)}|${encodeURIComponent(target)}`
  const res = await fetch(url)
  if (!res.ok) {
    const msg = await res.text()
    throw new Error(`MyMemory failed: ${res.status} ${msg}`)
  }
  const data = await res.json()
  const translated = data?.responseData?.translatedText
  if (!translated) throw new Error('MyMemory returned no translation')
  return String(translated)
}

function splitIntoSentences(input: string): string[] {
  const parts = input.replace(/\n+/g, ' ').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean)
  return parts.length ? parts : [input]
}

function applyUrduMedicalGlossary(text: string): string {
  // Minimal glossary for better clarity in Urdu
  const dict: Record<string, string> = {
    'Hypertension': 'ہائی بلڈ پریشر (Hypertension)',
    'hypertension': 'ہائی بلڈ پریشر (Hypertension)',
    'Diabetes': 'ذیابیطس (Diabetes)',
    'diabetes': 'ذیابیطس (Diabetes)',
    'Asthma': 'دمہ (Asthma)',
    'asthma': 'دمہ (Asthma)',
    'Fever': 'بخار',
    'fever': 'بخار',
    'Blood pressure': 'بلڈ پریشر',
    'blood pressure': 'بلڈ پریشر',
    'Heart attack': 'دل کا دورہ (Myocardial Infarction)',
    'heart attack': 'دل کا دورہ (Myocardial Infarction)'
  }
  let out = text
  for (const [en, ur] of Object.entries(dict)) {
    out = out.replace(new RegExp(`\\b${en}\\b`, 'g'), ur)
  }
  return out
}

export async function POST(request: NextRequest) {
  try {
    const { text, fromLang, toLang } = await request.json()

    if (!text || !fromLang || !toLang) {
      return NextResponse.json(
        { error: 'Missing required fields: text, fromLang, toLang' },
        { status: 400 }
      )
    }

    const tryGlossary = (t: string) => (normalizeLang(toLang) === 'ur' ? applyUrduMedicalGlossary(t) : t)

    // Try OpenAI first if configured
    if (process.env.OPENAI_API_KEY) {
      try {
        const sentences = splitIntoSentences(text)
        const translatedChunks: string[] = []
        for (const sentence of sentences) {
          const prompt = `You are a certified medical translator.\n- Source language: ${fromLang}\n- Target language: ${toLang}\n- Audience: Healthcare provider and patient\n- Requirements: Preserve meaning, keep medical terminology precise, culturally appropriate, clear and natural.\n- If an English medical term has an established target-language equivalent, use it; otherwise keep the standard transliteration in parentheses.\n\nTranslate this single sentence accurately:\n"${sentence}"`

          const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content:
                  'You are a professional healthcare translator. Always provide medically accurate, culturally appropriate translations with correct terminology.'
              },
              { role: 'user', content: prompt },
            ],
            max_tokens: 350,
            temperature: 0.2,
          })

          const chunk = completion.choices[0]?.message?.content?.trim() || ''
          translatedChunks.push(chunk)
        }

        const translation = tryGlossary(translatedChunks.join(' '))
        return NextResponse.json({
          translation,
          provider: 'openai',
          sourceLanguage: fromLang,
          targetLanguage: toLang,
          model: 'gpt-3.5-turbo',
          timestamp: new Date().toISOString(),
        })
      } catch (err: any) {
        const code = err?.status || err?.code || ''
        // Fallback chain: LibreTranslate -> MyMemory
        try {
          const lt = await translateWithLibre(text, fromLang, toLang)
          return NextResponse.json({
            translation: tryGlossary(lt),
            provider: 'libretranslate',
            sourceLanguage: fromLang,
            targetLanguage: toLang,
            timestamp: new Date().toISOString(),
            note: 'Fallback provider due to OpenAI quota limits',
          })
        } catch {
          try {
            const mm = await translateWithMyMemory(text, fromLang, toLang)
            return NextResponse.json({
              translation: tryGlossary(mm),
              provider: 'mymemory',
              sourceLanguage: fromLang,
              targetLanguage: toLang,
              timestamp: new Date().toISOString(),
              note: 'Fallback provider due to provider limits',
            })
          } catch (fallbackErr: any) {
            console.error('All fallbacks failed:', fallbackErr)
            return NextResponse.json(
              { error: 'All translation providers failed. Please try again later.' },
              { status: 502 }
            )
          }
        }
      }
    }

    // No OpenAI key configured -> try free providers
    try {
      const lt = await translateWithLibre(text, fromLang, toLang)
      return NextResponse.json({
        translation: tryGlossary(lt),
        provider: 'libretranslate',
        sourceLanguage: fromLang,
        targetLanguage: toLang,
        timestamp: new Date().toISOString(),
      })
    } catch {
      const mm = await translateWithMyMemory(text, fromLang, toLang)
      return NextResponse.json({
        translation: tryGlossary(mm),
        provider: 'mymemory',
        sourceLanguage: fromLang,
        targetLanguage: toLang,
        timestamp: new Date().toISOString(),
      })
    }
  } catch (error) {
    console.error('Translation API error (wrapper):', error)
    return NextResponse.json(
      { error: 'Internal server error during translation' },
      { status: 500 }
    )
  }
} 