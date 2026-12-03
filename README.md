# 🧭 Polaris — AI Travel Companion for Mongolia

**🔗 Live Demo: [polaris-ai-travel-guide.vercel.app](https://polaris-ai-travel-guide.vercel.app)** — tap **Enter demo** to sign in instantly.

Polaris is an AI-powered travel guide for independent travelers in Mongolia. Instead of a static itinerary, it adapts the day to weather, crowds and how the traveler feels — like having a local friend in your pocket.

> Team project built during **Pinecone Academy — PineQuest S4** (team 3).

> **🇲🇳 Товчоор:** Polaris нь Монголд ирсэн жуулчдад зориулсан AI хөтөч апп. AI хөтөчтэй чатлах, Монгол↔Англи дуут орчуулга хийх, яаралтай үед оператортой орчуулгатайгаар ярих SOS дуудлага хийх боломжтой.

## 📱 Screenshots

| Sign in | Home | AI Guide | Interpreter | SOS |
|:---:|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/01-login.jpg" width="160"/> | <img src="docs/screenshots/02-home.jpg" width="160"/> | <img src="docs/screenshots/03-ai-guide.jpg" width="160"/> | <img src="docs/screenshots/04-interpreter.jpg" width="160"/> | <img src="docs/screenshots/05-sos.jpg" width="160"/> |

## ✨ Features
- 💬 **AI guide chat** — ask anything about places, culture and transport
- 🎧 **Live voice narration** — Mongolian/English STT & TTS (Chimege + OpenAI)
- 🗺️ **Explore & map** — nearby places with Mapbox
- 📅 **Adaptive journey planning** — plans re-shape around weather & context
- 🗣️ **Phrase translation** for everyday situations
- 🆘 **SOS emergency call with live translation** — Twilio calls the operator, the traveller's English is spoken in Mongolian (Chimege TTS), the operator's reply is transcribed and translated back
- 📴 Offline-friendly pages

## 🛠 Tech Stack
| Part | Stack |
|---|---|
| Web | Next.js, TypeScript, Tailwind, Zustand, Supabase |
| Mobile | Expo (React Native), NativeWind, Zustand |
| API | NestJS, Prisma, PostgreSQL, Redis |
| AI | Groq (GPT-OSS + Whisper) or OpenAI, Chimege (Mongolian STT/TTS) |
| Calls | Twilio Voice |
| Hosting | Vercel + Supabase |

## 📁 Structure
```
apps/
  web/      # Next.js web app
  mobile/   # Expo mobile app
  api/      # NestJS backend
packages/
  shared/   # shared types & utils
```

## 🚀 Getting Started
```bash
bun run install:all
cp .env.example .env          # fill in your own keys
cp apps/api/.env.example apps/api/.env
bun run web      # web  → http://localhost:3000
bun run mobile   # mobile (Expo)
bun run api      # backend
```

## 👤 My Role
**Sevo1730** — top contributor to the web app (`apps/web`): UI pages, Supabase integration and features across the web client.

## 👥 Team
Sevo1730 · Saruul · huslee · Khuslee1 · HaruKa0124-cyber · Nansae1 · B-Mdj · batnc

Original repo: `pinecone-studio/pinequest-s4-e2-team-3`
