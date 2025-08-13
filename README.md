# Auto Lingo - Multilingual Translation App

A modern web application for real-time translation between English, Hindi, and Kannada using Sarvam AI APIs.

## Features

- **Text Translation**: Translate text between English, Hindi, and Kannada
- **Speech-to-Text**: Convert speech to text in multiple languages
- **Text-to-Speech**: Convert translated text to speech
- **Voice Recording**: Record audio for speech-to-text translation
- **Auto-play**: Automatically play translated audio
- **Modern UI**: Beautiful, responsive interface with dark/light mode support

## Setup

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Sarvam AI API key

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd auto-lingo
```

2. Install dependencies:

```bash
pnpm install
```

3. Configure environment variables:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Sarvam AI API key:

```env
# Sarvam AI API Configuration
SARVAM_API_KEY=your_actual_sarvam_api_key_here
SARVAM_API_BASE_URL=https://api.sarvam.ai
SARVAM_DEFAULT_VOICE=default
```

4. Run the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Configuration

This application uses Sarvam AI APIs for all translation and speech processing:

- **Text Translation**: `/v1/translate`
- **Speech-to-Text**: `/v1/speech-to-text`
- **Text-to-Speech**: `/v1/text-to-speech`

### Supported Languages

- English (`en`)
- Hindi (`hi`)
- Kannada (`kn`)
- Auto-detect (`auto`)

## Development

### Project Structure

```
├── app/                    # Next.js app directory
│   ├── (app)/             # App routes
│   └── page.tsx           # Home page
├── components/            # React components
├── lib/                   # Utilities and API
│   ├── api/              # API providers and types
│   └── store.ts          # Zustand store
├── hooks/                # Custom React hooks
└── styles/               # Global styles
```

### API Providers

The application uses a provider pattern for API integration:

- `sarvamProvider`: Production Sarvam AI API integration
- `mockProvider`: Development/testing mock responses

### Environment Variables

| Variable               | Description            | Required                               |
| ---------------------- | ---------------------- | -------------------------------------- |
| `SARVAM_API_KEY`       | Your Sarvam AI API key | Yes                                    |
| `SARVAM_API_BASE_URL`  | Sarvam API base URL    | No (defaults to https://api.sarvam.ai) |
| `SARVAM_DEFAULT_VOICE` | Default voice for TTS  | No                                     |

## Building for Production

```bash
pnpm build
pnpm start
```

## Technologies Used

- **Framework**: Next.js 15 with App Router
- **UI**: Radix UI + Tailwind CSS
- **State Management**: Zustand
- **API**: Sarvam AI
- **Language**: TypeScript
- **Package Manager**: pnpm

## License

MIT
