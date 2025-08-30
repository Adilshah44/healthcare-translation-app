# User Guide

## Getting Started
1. Open the app in your browser (e.g., http://localhost:3000 or your Vercel URL).
2. Click “Show Settings” to select input and output languages.
3. Press the large microphone button to start recording; press again to stop.

## Features
- Dual Transcript: Left shows original (AI-enhanced) transcript; right shows translation.
- Speak Buttons: Click the speaker icon on either pane to hear TTS.
- Language Selection: 20+ languages including Urdu, Arabic, Hindi.
- AI Translation: Medical-focused translations with provider fallbacks.
- Session Stats: Live timing and word count when recording.

## Tips for Best Accuracy
- Speak clearly and in short sentences.
- Include medical terms you want captured (e.g., “hypertension”, “diabetes”).
- If translation rate-limit occurs, the system auto-falls back to free providers.

## Troubleshooting
- No microphone: Allow browser mic permission, or use HTTPS in production.
- Translation error: Wait a few seconds and try again; fallbacks engage automatically.
- Wrong language voice: Adjust your device TTS language/voice settings.

## Privacy
- The app does not store audio or transcripts; data is processed in memory.
- API keys remain on the server.
