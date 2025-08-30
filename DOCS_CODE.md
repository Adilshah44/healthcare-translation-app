# Code Documentation

## Architecture
- Framework: Next.js 14 (App Router), TypeScript, React 18
- Styling: Tailwind CSS
- Icons: lucide-react
- PWA: manifest + meta in app/layout.tsx

### Key Folders
- app/
  - page.tsx: main UI shell (tabs, header, footer)
  - api/translate/route.ts: server translation API (OpenAI → LibreTranslate → MyMemory)
  - globals.css, layout.tsx: global styles and HTML shell
- components/
  - TranslationApp.tsx: voice capture, language config, session stats
  - TranscriptDisplay.tsx: dual transcript panes + TTS
  - LanguageSelector.tsx, AnalyticsDashboard.tsx, MedicalTerminology.tsx, NotificationCenter.tsx, UserProfile.tsx
- hooks/
  - useSpeechRecognition.ts: Web Speech API wrapper
  - useTranslation.ts: client fetch to server API + loading state
  - useTranscriptionEnhancer.ts: AI-like post-correction for medical terms (local)
- types/
  - global.d.ts: Web Speech API types

## AI Tools
- OpenAI (primary, when quota available): gpt-3.5-turbo via server-side API route
  - Healthcare-focused prompt
  - Sentence chunking to reduce drift
- Fallbacks (free):
  - LibreTranslate (public instance; key can be added at portal)
  - MyMemory (no key) as last resort
- Transcription enhancer (local):
  - Regex-driven post-correction for common ASR errors and medical terms

## Data Flow
1. Microphone → Web Speech API → raw transcript
2. Enhancer → cleaned/normalized transcript
3. Client → POST /api/translate { text, fromLang, toLang }
4. Server → providers (OpenAI → LibreTranslate → MyMemory) → translation
5. Client displays translation; optional TTS via Speech Synthesis

## Security & Privacy
- No PHI is persisted; all transcripts are in-memory in the browser
- Translation calls go to server route; API keys stay server-side
- Production should use HTTPS (Vercel provides TLS)
- Basic headers included (security meta in layout)
- Recommendation (optional hardening):
  - Add rate limiting on /api/translate
  - CSP headers (Next middleware or Vercel headers)
  - Optional auth if storing histories later

## Extensibility
- Swap OpenAI model (gpt-4o-mini) in route.ts when available
- Add domain glossaries per language (extend applyUrduMedicalGlossary)
- Add provider-specific keys via env (e.g., LIBRETRANSLATE_API_KEY)
- Add database + auth for session history (Prisma + Postgres)
