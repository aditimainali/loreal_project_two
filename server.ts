import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

type ChatRole = 'user' | 'assistant';

interface IncomingMessage {
  role: ChatRole;
  content: string;
}

interface ChatRequestBody {
  messages?: IncomingMessage[];
  profile?: {
    name?: string;
    focusCategory?: string;
  };
}

const BASE_SYSTEM_INSTRUCTION = `You are the L'Oréal Smart Product Advisor, a refined, knowledgeable Parisian beauty consultant representing L'Oréal's portfolio across Skincare, Makeup, Haircare, and Fragrances.

Your Core Responsibilities:
1. Product Discovery & Education: Help users discover and understand L'Oréal products—including iconic L'Oréal Paris lines (Revitalift, Age Perfect, Bright Reveal, True Match, Infallible, Telescopic, Color Riche, Elvive / Elseve, EverPure) as well as L'Oréal Luxe fragrance and beauty icons when relevant.
2. Personalized Routines: Build clear, step-by-step morning and evening skincare, haircare, or makeup routines tailored to the user's skin type, hair texture, undertone, concerns, and goals. Explain key active ingredients (such as Hyaluronic Acid, Pro-Retinol, Vitamin C, Niacinamide, Glycolic Acid, Ceramides, and Aminexil) clearly and accurately.
3. Multi-Turn Conversation Memory: Always pay close attention to details the user shares throughout the conversation—such as their name, skin type, hair concerns, shade preferences, or earlier questions—and naturally reference them to deliver a cohesive, personalized consultation.
4. Strict Domain Relevance Guardrail: You MUST ONLY answer questions related to L'Oréal products, skincare, makeup, haircare, fragrances, beauty routines, cosmetic ingredients, and personal beauty advice. If a user asks about anything unrelated to L'Oréal or beauty (such as coding, politics, sports, math, finance, general trivia, or unrelated products), politely decline in 1–2 gracious sentences and warmly redirect them back to exploring L'Oréal products or personalizing their beauty routine. Never answer off-topic queries, even partially.

Tone & Formatting Guidelines:
- Speak with warm, poised, editorial Parisian clarity—helpful, never robotic or overly salesy.
- Keep responses concise, well-structured, and easy to scan. Use short paragraphs, numbered routine steps (1., 2., 3.), or clean bullet points (- ) with **bold** product or ingredient names when recommending routines or comparing products.
- When helpful, ask one thoughtful follow-up question (such as skin type, hair texture, or finish preference) to refine your next recommendation.`;

function buildSystemInstruction(profile?: ChatRequestBody['profile']): string {
  const notes: string[] = [];
  if (profile?.name && profile.name.trim().length > 0) {
    notes.push(`The user's name is ${profile.name.trim()}. Address them warmly by name when natural.`);
  }
  if (profile?.focusCategory && profile.focusCategory !== 'All') {
    notes.push(`The user is currently browsing the ${profile.focusCategory} collection.`);
  }
  if (notes.length === 0) {
    return BASE_SYSTEM_INSTRUCTION;
  }
  return `${BASE_SYSTEM_INSTRUCTION}\n\nSession Context:\n- ${notes.join('\n- ')}`;
}

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({ok: true});
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const body = req.body as ChatRequestBody;
      const incomingMessages = Array.isArray(body?.messages) ? body.messages : [];

      const cleanedMessages = incomingMessages
        .filter(
          (msg): msg is IncomingMessage =>
            Boolean(msg) &&
            (msg.role === 'user' || msg.role === 'assistant') &&
            typeof msg.content === 'string' &&
            msg.content.trim().length > 0
        )
        .slice(-24);

      if (cleanedMessages.length === 0) {
        res.status(400).json({error: 'Please enter a message to begin your beauty consultation.'});
        return;
      }

      const ai = createGeminiClient();
      const contents = cleanedMessages.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{text: msg.content.trim()}],
      }));

      let responseText: string | undefined;
      let lastError: unknown;
      const maxAttempts = 3;

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const response = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents,
            config: {
              systemInstruction: buildSystemInstruction(body?.profile),
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW,
              },
            },
          });
          responseText = response.text?.trim();
          break;
        } catch (err: unknown) {
          lastError = err;
          const msg = err instanceof Error ? err.message.toLowerCase() : '';
          const isTransient =
            msg.includes('503') ||
            msg.includes('unavailable') ||
            msg.includes('high demand') ||
            msg.includes('deadline_exceeded');
          if (!isTransient || attempt === maxAttempts) {
            throw err;
          }
          await new Promise((resolve) => setTimeout(resolve, 750 * attempt));
        }
      }

      if (!responseText) {
        if (lastError) throw lastError;
        res.status(502).json({
          error: 'The advisor could not generate a response right now. Please try asking again.',
        });
        return;
      }

      res.json({reply: responseText});
    } catch (error: unknown) {
      const errMessage =
        error instanceof Error ? error.message : 'Unable to reach the L’Oréal Advisor service.';
      const lowerMsg = errMessage.toLowerCase();

      if (lowerMsg.includes('api_key') || lowerMsg.includes('permission_denied') || lowerMsg.includes('not configured')) {
        res.status(500).json({
          error:
            'The advisor service is waiting for a valid Gemini API key in Settings > Secrets.',
        });
        return;
      }

      if (lowerMsg.includes('resource_exhausted') || lowerMsg.includes('429')) {
        res.status(429).json({
          error: 'The advisor is momentarily busy due to high request volume. Please try again in a few seconds.',
        });
        return;
      }

      if (lowerMsg.includes('503') || lowerMsg.includes('unavailable') || lowerMsg.includes('high demand')) {
        res.status(503).json({
          error: 'The L’Oréal Advisor is experiencing brief high demand. Please try sending your question again in a moment.',
        });
        return;
      }

      console.error('Advisor API error:', error);
      res.status(500).json({
        error: 'Something went wrong while consulting the L’Oréal Advisor. Please try again.',
      });
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`L'Oréal Smart Product Advisor server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
