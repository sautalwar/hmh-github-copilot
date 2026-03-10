import { AssessmentResult, StudentAnswer } from '../models/assessment';
import { AssessmentScore } from '../models/student';

export function calculateRawScore(answers: StudentAnswer[]): number {
  return answers.filter(a => a.isCorrect).length;
}

export function calculatePercentageScore(answers: StudentAnswer[], maxScore: number): number {
  const rawScore = calculateRawScore(answers);
  return (rawScore / maxScore) * 100;
}

export function calculateWeightedScore(
  answers: StudentAnswer[],
  weights: Map<string, number>
): number {
  let totalWeight = 0;
  let weightedSum = 0;

  for (const answer of answers) {
    const weight = weights.get(answer.questionId) || 1;
    totalWeight += weight;
    if (answer.isCorrect) {
      weightedSum += weight;
    }
  }

  if (totalWeight === 0) return 0;
  return (weightedSum / totalWeight) * 100;
}

export function determineGrade(percentageScore: number): string {
  if (percentageScore >= 90) return 'A';
  if (percentageScore >= 80) return 'B';
  if (percentageScore >= 70) return 'C';
  if (percentageScore >= 60) return 'D';
  return 'F';
}

export function calculateClassAverage(results: AssessmentResult[]): number {
  if (results.length === 0) return 0;
  const totalScore = results.reduce((sum, r) => sum + r.score, 0);
  return totalScore / results.length;
}

export function calculateMedianScore(results: AssessmentResult[]): number {
  if (results.length === 0) return 0;
  const sorted = results.map(r => r.score).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function calculateStandardDeviation(results: AssessmentResult[]): number {
  if (results.length === 0) return 0;
  const avg = calculateClassAverage(results);
  const squaredDiffs = results.map(r => Math.pow(r.score - avg, 2));
  const avgSquaredDiff = squaredDiffs.reduce((sum, d) => sum + d, 0) / results.length;
  return Math.sqrt(avgSquaredDiff);
}

export function calculatePercentile(score: number, allScores: number[]): number {
  const sorted = [...allScores].sort((a, b) => a - b);
  const belowCount = sorted.filter(s => s < score).length;
  return Math.round((belowCount / sorted.length) * 100);
}

export function identifyStruggling(
  results: AssessmentResult[],
  threshold: number = 60
): string[] {
  return results
    .filter(r => r.score < threshold)
    .map(r => r.studentId);
}

export function generateScoreBreakdown(results: AssessmentResult[]): Record<string, number> {
  const breakdown: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  for (const result of results) {
    const grade = determineGrade(result.score);
    breakdown[grade]++;
  }
  return breakdown;
}

export function calculateCurvedScore(
  rawScore: number,
  maxScore: number,
  curvePoints: number
): number {
  const basePercentage = (rawScore / maxScore) * 100;
  const curved = Math.min(basePercentage + curvePoints, 100);
  return Math.round(curved * 100) / 100;
}

export function calculateGPA(grades: string[]): number {
  const gradePoints: Record<string, number> = {
    'A': 4.0, 'B': 3.0, 'C': 2.0, 'D': 1.0, 'F': 0.0
  };

  if (grades.length === 0) return 0;

  const totalPoints = grades.reduce((sum, grade) => {
    return sum + (gradePoints[grade] || 0);
  }, 0);

  return Math.round((totalPoints / grades.length) * 100) / 100;
}
