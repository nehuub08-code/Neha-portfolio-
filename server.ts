import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const app = express();
app.use(express.json({ limit: '1mb' }));

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return aiClient;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(getAiClient()) });
});

app.post('/api/ai/chat', async (req, res) => {
  try {
    const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
    const publicContext = req.body?.publicContext;

    if (!query || query.length > 1200) {
      return res.status(400).json({
        error: 'Please enter a valid question (up to 1,200 characters).',
      });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          'The AI Assistant is not configured with a Gemini API key yet. Add GEMINI_API_KEY in Settings > Secrets to enable live answers.',
      });
    }

    const serializedContext =
      publicContext && typeof publicContext === 'object'
        ? JSON.stringify(publicContext).slice(0, 28000)
        : '{}';

    const systemInstruction = `You are the Personal Digital Universe AI Assistant.
STRICT GROUNDING RULES:
1. Answer ONLY using the provided JSON public portfolio data below.
2. NEVER invent work experience, internships, certifications, metrics, stars, or unverified skills.
3. Clearly state when information is unavailable or marked as "Implementation details being documented" or "[Editable Placeholder]".
4. Keep responses concise, helpful, and professional.
5. Never claim to have access to private messages, drafts, or admin settings.

PUBLIC PORTFOLIO DATA:
${serializedContext}`;

    let lastError: unknown = null;
    let delay = 800;

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          input: query,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: 'minimal' },
          store: false,
        });

        const text = interaction.output_text?.trim();
        if (text) {
          return res.json({ text });
        }
        return res.status(502).json({ error: 'Received an empty response from the AI model.' });
      } catch (err: unknown) {
        lastError = err;
        const message = err instanceof Error ? err.message : String(err);
        const isTransient =
          message.includes('429') ||
          message.includes('500') ||
          message.includes('503') ||
          message.includes('RESOURCE_EXHAUSTED');
        if (isTransient && attempt < 2) {
          await new Promise((r) => setTimeout(r, delay));
          delay *= 2;
          continue;
        }
        break;
      }
    }

    console.error('Gemini interaction error:', lastError);
    const errMsg = lastError instanceof Error ? lastError.message : 'AI service error.';
    if (errMsg.includes('API_KEY_INVALID') || errMsg.includes('PERMISSION_DENIED') || errMsg.includes('403')) {
      return res.status(403).json({
        error: 'The configured Gemini API key could not be validated. Please check Settings > Secrets.',
      });
    }
    if (errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429')) {
      return res.status(429).json({
        error: 'Gemini API quota was temporarily reached. Please try again in a moment.',
      });
    }
    return res.status(502).json({ error: 'Unable to complete the AI request right now. Please try again.' });
  } catch (err) {
    console.error('Unexpected /api/ai/chat error:', err);
    return res.status(500).json({ error: 'Internal server error handling AI request.' });
  }
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Personal Digital Universe server running at http://localhost:${PORT}`);
  });
}

startServer();
