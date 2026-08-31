import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { getAIAdvisorRecommendation } from './src/server/aiAdvisor';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', clinic: 'Talia Clinics', timestamp: new Date().toISOString() });
  });

  // AI Skin & Beauty Advisor powered by Gemini API
  app.post('/api/ai-skin-advisor', async (req, res) => {
    try {
      const { query, intent } = req.body;

      if (!query || !query.trim()) {
        return res.status(400).json({ error: 'يرجى وصف حالتك أو احتياجك أولاً.' });
      }

      res.json(await getAIAdvisorRecommendation({ query, intent }));
    } catch (error: unknown) {
      const details = error instanceof Error ? error.message : 'Unknown error';
      console.error('Error in AI Skin Advisor route:', error);
      res.status(500).json({
        error: 'حدث خطأ أثناء معالجة الاستشارة الذكية.',
        details,
      });
    }
  });

  // Vite middleware for development vs production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Talia Clinics Server running on http://localhost:${PORT}`);
  });
}

startServer();
