import { Router, Request, Response } from 'express';
import { calculatePercentageScore, determineGrade, calculateWeightedScore } from '../services/scoring';
import { analyzeTrends } from '../services/analytics';

export const scoringRoutes = Router();

scoringRoutes.post('/calculate', (req: Request, res: Response) => {
  const { answers, maxScore } = req.body;
  if (!answers || !maxScore) {
    res.status(400).json({ error: 'answers and maxScore are required' });
    return;
  }

  const percentage = calculatePercentageScore(answers, maxScore);
  const grade = determineGrade(percentage);

  res.json({ percentage, grade });
});

scoringRoutes.post('/weighted', (req: Request, res: Response) => {
  const { answers, weights } = req.body;
  if (!answers || !weights) {
    res.status(400).json({ error: 'answers and weights are required' });
    return;
  }

  const weightMap = new Map(Object.entries(weights).map(([k, v]) => [k, Number(v)]));
  const score = calculateWeightedScore(answers, weightMap);
  const grade = determineGrade(score);

  res.json({ score, grade });
});

scoringRoutes.post('/trends', (req: Request, res: Response) => {
  const { results, windowSize } = req.body;
  if (!results) {
    res.status(400).json({ error: 'results are required' });
    return;
  }

  const trends = analyzeTrends(results, windowSize);
  res.json(trends);
});
