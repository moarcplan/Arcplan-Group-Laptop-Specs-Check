import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';

const isProduction = process.env.NODE_ENV === 'production';
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

async function startServer() {
  const app = express();

  // Allow larger payload for screenshot/image specification uploads
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // Initialize Gemini SDK with telemetry header
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Compatibility analysis endpoint
  app.post('/api/analyze', async (req, res) => {
    try {
      const { course, software, cpu, ram, gpu, images, language } = req.body;

      if (!course || (!cpu && !ram && !gpu && (!images || images.length === 0))) {
        return res.status(400).json({ error: 'Missing required course or specifications.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: 'GEMINI_API_KEY is not configured on the server. Please check Settings > Secrets.',
        });
      }

      const imageParts = (images || []).map((img: { data: string; mimeType: string }) => ({
        inlineData: {
          data: img.data,
          mimeType: img.mimeType,
        },
      }));

      const isEnglish = language === 'en';
      const promptText = `
You are a technical expert for a training company. 
A client wants to take the following course/diploma: "${course}".
The software involved in this course are: "${software || course}".

The client has provided device specifications. 
CPU: "${cpu || 'Not provided'}"
RAM: "${ram || 'Not provided'}"
GPU: "${gpu || 'Not provided'}"
${imageParts.length > 0 ? 'I have also attached photos of the device specifications screen.' : ''}

Analyze if the hardware is suitable for these specific software.
If photos are provided, extract the CPU, RAM, GPU, and Storage details from them.

Return a JSON object with:
1. "score": A number from 0 to 100 representing compatibility.
2. "summary": A short, straightforward one-sentence verdict in ${isEnglish ? 'English' : 'Arabic'}.
   - If score >= 70: "The Device is Perfectly compatible" (or Arabic equivalent)
   - If score >= 50 and < 70: "The Device is fine but will struggle with bigger project" (or Arabic equivalent)
   - If score < 50: "The Device is not Compatible" (or Arabic equivalent)
3. "minSpecs": A concise list of the minimum hardware requirements for this specific course/software in ${isEnglish ? 'English' : 'Arabic'} (Markdown format).
4. "recommendedSpecs": A concise list of the recommended hardware requirements for this specific course/software in ${isEnglish ? 'English' : 'Arabic'} (Markdown format).
5. "report": A detailed technical explanation in ${isEnglish ? 'English' : 'Arabic'} using Markdown.
   Explain why based on CPU, RAM, GPU, and Storage requirements. Suggest improvements if necessary.

Keep the summary exactly as requested but translated if in Arabic.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: [
          {
            parts: [...imageParts, { text: promptText }],
          },
        ],
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER, description: 'Compatibility score from 0 to 100' },
              summary: { type: Type.STRING, description: 'Short verdict summary' },
              minSpecs: { type: Type.STRING, description: 'Minimum hardware specifications in Markdown' },
              recommendedSpecs: { type: Type.STRING, description: 'Recommended hardware specifications in Markdown' },
              report: { type: Type.STRING, description: 'Detailed technical explanation in Markdown' },
            },
            required: ['score', 'summary', 'minSpecs', 'recommendedSpecs', 'report'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json(parsed);
    } catch (err: any) {
      console.error('API Error in /api/analyze:', err);
      return res.status(500).json({
        error: err?.message || 'Failed to analyze device specifications.',
      });
    }
  });

  // Client serving: dev mode mounts Vite middlewares, prod mode serves static files
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
