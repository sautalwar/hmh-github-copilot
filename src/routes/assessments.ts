import { Router, Request, Response } from 'express';
import { validateAssessment } from '../utils/validators';

export const assessmentRoutes = Router();

const assessments: any[] = [];

assessmentRoutes.get('/', (_req: Request, res: Response) => {
  res.json(assessments);
});

assessmentRoutes.get('/:id', (req: Request, res: Response) => {
  const assessment = assessments.find(a => a.id === req.params.id);
  if (!assessment) {
    res.status(404).json({ error: 'Assessment not found' });
    return;
  }
  res.json(assessment);
});

assessmentRoutes.post('/', (req: Request, res: Response) => {
  const result = validateAssessment(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues });
    return;
  }
  assessments.push(result.data);
  res.status(201).json(result.data);
});
