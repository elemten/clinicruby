import type { Request, Response } from 'express';
import { getAIAdvisorRecommendation } from '../src/server/aiAdvisor.js';

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { query, intent } = req.body ?? {};

  if (!query || !query.trim()) {
    return res.status(400).json({ error: 'يرجى وصف حالتك أو احتياجك أولاً.' });
  }

  try {
    const recommendation = await getAIAdvisorRecommendation({ query, intent });
    return res.json(recommendation);
  } catch (error) {
    const details = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in AI Skin Advisor route:', error);
    return res.status(500).json({
      error: 'حدث خطأ أثناء معالجة الاستشارة الذكية.',
      details,
    });
  }
}
