import OpenAI from "openai";

// One AI client for the whole app.
// - GROQ_API_KEY set   → Groq (free tier, OpenAI-compatible): GPT-OSS for chat, Whisper for STT.
// - OPENAI_API_KEY set → OpenAI (original setup).
// Mongolian TTS / STT always go through Chimege (see lib/chimege.ts, /api/tts).

export const USING_GROQ = !!process.env.GROQ_API_KEY;

export const AI_API_KEY = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY || "";

export const ai = new OpenAI({
  apiKey: AI_API_KEY || "not-configured",
  baseURL: USING_GROQ ? "https://api.groq.com/openai/v1" : undefined,
});

export const MODELS = USING_GROQ
  ? {
      chat: process.env.AI_CHAT_MODEL || "openai/gpt-oss-120b",
      fast: process.env.AI_FAST_MODEL || "openai/gpt-oss-20b",
      stt: "whisper-large-v3",
      sttEn: "whisper-large-v3-turbo",
    }
  : {
      chat: process.env.AI_CHAT_MODEL || "gpt-4o",
      fast: process.env.AI_FAST_MODEL || "gpt-4o-mini",
      stt: "gpt-4o-transcribe",
      sttEn: "whisper-1",
    };

// Groq has no embeddings / TTS endpoints — callers fall back when this is false.
export const HAS_OPENAI_EXTRAS = !USING_GROQ && !!process.env.OPENAI_API_KEY;
