import { z } from 'zod';

export const StudentSchema = z.object({
  id: z.string().uuid(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  grade: z.number().int().min(1).max(12),
  enrollmentDate: z.string().datetime(),
  district: z.string(),
  school: z.string(),
});

export type Student = z.infer<typeof StudentSchema>;

export interface StudentWithScores extends Student {
  assessmentScores: AssessmentScore[];
  overallGrade: string;
  percentile: number;
}

export interface AssessmentScore {
  assessmentId: string;
  score: number;
  maxScore: number;
  completedAt: string;
  timeSpentMinutes: number;
}
