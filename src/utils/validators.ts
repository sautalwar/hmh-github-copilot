import { StudentSchema } from '../models/student';
import { AssessmentSchema } from '../models/assessment';
import { z } from 'zod';

export function validateStudent(data: unknown) {
  return StudentSchema.safeParse(data);
}

export function validateAssessment(data: unknown) {
  return AssessmentSchema.safeParse(data);
}

export function validateDateRange(startDate: string, endDate: string): boolean {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return start < end && !isNaN(start.getTime()) && !isNaN(end.getTime());
}

export function validateScoreRange(score: number, maxScore: number): boolean {
  return score >= 0 && score <= maxScore;
}

export function sanitizeSearchQuery(query: string): string {
  return query.replace(/[^\w\s-]/g, '').trim().toLowerCase();
}
