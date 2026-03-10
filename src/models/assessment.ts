import { z } from 'zod';

export const AssessmentSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  subject: z.enum(['math', 'reading', 'science', 'social_studies', 'writing']),
  gradeLevel: z.number().int().min(1).max(12),
  totalQuestions: z.number().int().positive(),
  maxScore: z.number().positive(),
  passingScore: z.number().positive(),
  createdAt: z.string().datetime(),
  publishedAt: z.string().datetime().optional(),
  curriculum: z.string(),
  standardsAligned: z.array(z.string()),
});

export type Assessment = z.infer<typeof AssessmentSchema>;

export interface AssessmentResult {
  studentId: string;
  assessmentId: string;
  answers: StudentAnswer[];
  score: number;
  passed: boolean;
  completedAt: string;
  timeSpentMinutes: number;
}

export interface StudentAnswer {
  questionId: string;
  selectedOption: string;
  isCorrect: boolean;
  timeSpentSeconds: number;
}
