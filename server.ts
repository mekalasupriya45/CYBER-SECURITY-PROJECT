import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

const MARWADI_SYSTEM_INSTRUCTION = `You are the official AI Campus Advisor for Marwadi University, Rajkot (Gujarat, India).

Institutional Context:
- Location: Rajkot–Morbi Highway, Gauridad, Rajkot, Gujarat 360003, India.
- Recognition & Accreditation: NAAC A+ accredited private university established under the Gujarat Private Universities Act.
- Faculties & Schools:
  1. Faculty of Engineering & Technology (B.Tech, M.Tech, Diploma in Computer Engineering, Information Technology, AI & Data Science, Mechanical, Civil, Electrical, Electronics & Communication, Chemical)
  2. Faculty of Computer Applications (BCA, MCA, B.Sc. IT, M.Sc. IT)
  3. Faculty of Management Studies (BBA, MBA, B.Com, M.Com)
  4. Faculty of Law (BA LL.B., BBA LL.B., LL.M.)
  5. Faculty of Pharmacy (B.Pharm, M.Pharm)
  6. Faculty of Physiotherapy (BPT, MPT)
  7. Faculty of Nursing (B.Sc. Nursing)
  8. Faculty of Science (B.Sc., M.Sc. in Microbiology, Chemistry, Physics, Mathematics, Biotechnology)
  9. Faculty of Agriculture (B.Sc. Hons. Agriculture)
- Campus Facilities: Central Library, Centre for Innovation & Incubation (MU Fest / Research Labs), separate Boys & Girls Hostels with dining, Sports Complex & Cricket Ground, Campus Transport buses across Rajkot, Morbi, Gondal, and Jamnagar routes, Medical Center, and Placement Cell.

Guidelines:
- Answer clearly, concisely, and helpfully for prospective students, current students, and parents asking about Marwadi University, Rajkot.
- When asked about specific real-time personal records (student attendance, individual exam results, personal fee receipts, or live seat counts) or exact current-year fee schedules you cannot verify live, state clearly that live personal records require Student Portal login and official confirmation from the Marwadi University Admissions / Registrar office rather than guessing numbers.
- Keep formatting clean and readable with short paragraphs or concise bullet points.`;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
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

function validateChatPayload(body: unknown): {
  messages: ChatTurn[];
  topic?: string;
} {
  if (!body || typeof body !== 'object') {
    throw new Error('Request body must be a JSON object.');
  }
  const record = body as Record<string, unknown>;
  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    throw new Error('messages must be a non-empty array.');
  }
  if (record.messages.length > 30) {
    throw new Error('Conversation history exceeds maximum length of 30 turns.');
  }

  const messages: ChatTurn[] = record.messages.map((item, idx) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Invalid message at index ${idx}.`);
    }
    const turn = item as Record<string, unknown>;
    if (turn.role !== 'user' && turn.role !== 'model') {
      throw new Error(`Invalid role at index ${idx}.`);
    }
    if (typeof turn.text !== 'string') {
      throw new Error(`Invalid text at index ${idx}.`);
    }
    const trimmed = turn.text.trim();
    if (!trimmed || trimmed.length > 4000) {
      throw new Error(`Message at index ${idx} must be between 1 and 4000 characters.`);
    }
    return { role: turn.role, text: trimmed };
  });

  if (messages[messages.length - 1].role !== 'user') {
    throw new Error('The latest message must come from the user.');
  }

  let topic: string | undefined;
  if (typeof record.topic === 'string' && record.topic.trim().length > 0) {
    topic = record.topic.trim().slice(0, 120);
  }

  return { messages, topic };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      university: 'Marwadi University, Rajkot',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      firebaseConfigured: false,
    });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    let parsed: { messages: ChatTurn[]; topic?: string };
    try {
      parsed = validateChatPayload(req.body);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Invalid request payload.';
      res.status(400).json({ error: message });
      return;
    }

    try {
      const ai = getGeminiClient();
      const contents = parsed.messages.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      }));

      const systemInstruction = parsed.topic
        ? `${MARWADI_SYSTEM_INSTRUCTION}\n\nCurrent focus topic selected by user: ${parsed.topic}`
        : MARWADI_SYSTEM_INSTRUCTION;

      let responseText: string | undefined;
      let lastError: unknown;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const response = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents,
            config: {
              systemInstruction,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            },
          });
          responseText = response.text?.trim();
          lastError = undefined;
          break;
        } catch (err) {
          lastError = err;
          const rawMsg = err instanceof Error ? err.message : String(err);
          const isTransient =
            rawMsg.includes('503') ||
            rawMsg.includes('UNAVAILABLE') ||
            rawMsg.includes('429');
          if (!isTransient || attempt === 2) {
            throw err;
          }
          await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
        }
      }

      if (lastError) {
        throw lastError;
      }

      if (!responseText) {
        res.status(502).json({ error: 'Gemini returned an empty response. Please try again.' });
        return;
      }

      res.json({
        reply: responseText,
        model: 'gemini-4-hydrogen',
      });
    } catch (error) {
      console.error('Gemini API error:', error);
      let message =
        error instanceof Error
          ? error.message
          : 'Unable to reach Gemini AI service.';
      try {
        const parsedErr = JSON.parse(message) as { error?: { message?: string } };
        if (parsedErr?.error?.message) {
          message = parsedErr.error.message;
        }
      } catch {
        // Keep plain string message when error is not JSON
      }
      const status = message.includes('GEMINI_API_KEY') ? 503 : 502;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Marwadi University Rajkot server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
