# Healthcare Translation Web App

A real-time, multilingual translation application designed for healthcare communication between patients and providers. Built with Next.js, OpenAI API, and Web Speech API.

## Features

- 🎤 **Voice-to-Text**: Real-time speech recognition with AI-enhanced accuracy
- 🌍 **Multi-language Support**: 12+ languages including medical terminology
- 🔊 **Audio Playback**: Text-to-speech for both original and translated text
- 📱 **Mobile-First Design**: Responsive interface optimized for all devices
- 🔒 **Healthcare Security**: HIPAA-compliant design with data privacy
- ⚡ **Real-time Translation**: Instant AI-powered translation using OpenAI

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI Translation**: OpenAI GPT-3.5-turbo
- **Speech Recognition**: Web Speech API
- **Text-to-Speech**: Web Speech Synthesis API
- **Deployment**: Vercel-ready

## Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key (optional for demo mode)

## Quick Start

1. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd healthcare-translation-app
   npm install
   ```

2. **Environment Setup**
   ```bash
   # Copy the example environment file
   cp env.example .env.local
   
   # Add your OpenAI API key (optional)
   OPENAI_API_KEY=your_actual_api_key_here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Basic Translation
1. Select your input and output languages
2. Click the microphone button to start recording
3. Speak clearly into your microphone
4. View real-time transcription and translation
5. Use the speak button to hear audio playback

### Language Support
- **Input Languages**: English (US), Spanish, French, German, Italian, Portuguese, Russian, Chinese, Japanese, Korean, Arabic, Hindi
- **Output Languages**: All input languages plus additional regional variants

### Healthcare Features
- Medical terminology optimization
- Cultural sensitivity in translations
- HIPAA-compliant data handling
- Professional healthcare context

## API Configuration

### OpenAI Integration
The app uses OpenAI's GPT-3.5-turbo for high-quality translations:

```typescript
// Example API call
const response = await fetch('/api/translate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: "Hello, how are you feeling today?",
    fromLang: "en-US",
    toLang: "es"
  })
})
```

### Speech Recognition
Built-in browser speech recognition with fallbacks:

```typescript
// Web Speech API integration
const recognition = new (window.webkitSpeechRecognition || window.SpeechRecognition)()
recognition.continuous = true
recognition.interimResults = true
recognition.lang = language
```

## Security & Privacy

### Data Protection
- No persistent storage of audio or transcript data
- All data processing happens in memory
- Secure API communication with OpenAI
- HIPAA-compliant design principles

### Browser Permissions
- Microphone access required for speech recognition
- HTTPS required for production deployment
- Secure context for Web Speech API

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables
```bash
OPENAI_API_KEY=your_openai_api_key
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=https://your-domain.vercel.app
```

## Development

### Project Structure
```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/             # React components
│   ├── TranslationApp.tsx # Main app component
│   ├── LanguageSelector.tsx
│   └── TranscriptDisplay.tsx
├── hooks/                  # Custom React hooks
│   ├── useSpeechRecognition.ts
│   └── useTranslation.ts
└── public/                 # Static assets
```

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Troubleshooting

### Common Issues

**Speech Recognition Not Working**
- Ensure microphone permissions are granted
- Check if using HTTPS (required for production)
- Verify browser supports Web Speech API

**Translation Failing**
- Check OpenAI API key configuration
- Verify API rate limits and quotas
- Check network connectivity

**Audio Playback Issues**
- Ensure browser supports Speech Synthesis
- Check system audio settings
- Try refreshing the page

### Browser Compatibility
- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Limited speech recognition
- **Edge**: Full support
- **Mobile**: iOS Safari has limitations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support or questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review browser compatibility notes

## Roadmap

- [ ] Additional language support
- [ ] Offline translation capabilities
- [ ] Medical terminology database
- [ ] Voice activity detection
- [ ] Translation memory
- [ ] Multi-user sessions
- [ ] Integration with EHR systems

---

Built with ❤️ for better healthcare communication 