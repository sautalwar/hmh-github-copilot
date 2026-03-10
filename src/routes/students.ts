import { Router, Request, Response } from 'express';
import { validateStudent } from '../utils/validators';

export const studentRoutes = Router();

const students: any[] = [];

studentRoutes.get('/', (_req: Request, res: Response) => {
  res.json(students);
});

studentRoutes.get('/:id', (req: Request, res: Response) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) {
    res.status(404).json({ error: 'Student not found' });
    return;
  }
  res.json(student);
});

studentRoutes.post('/', (req: Request, res: Response) => {
  const result = validateStudent(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues });
    return;
  }
  students.push(result.data);
  res.status(201).json(result.data);
});
