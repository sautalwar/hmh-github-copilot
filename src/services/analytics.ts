import { AssessmentResult } from '../models/assessment';

export function analyzeTrends(
  results: AssessmentResult[],
  windowSize: number = 3
): { studentId: string; trend: 'improving' | 'declining' | 'stable'; avgChange: number }[] {
  const byStudent = new Map<string, AssessmentResult[]>();
  
  for (const r of results) {
    const existing = byStudent.get(r.studentId) || [];
    existing.push(r);
    byStudent.set(r.studentId, existing);
  }

  const trends: { studentId: string; trend: 'improving' | 'declining' | 'stable'; avgChange: number }[] = [];

  for (const [studentId, studentResults] of byStudent) {
    if (studentResults.length < windowSize) {
      trends.push({ studentId, trend: 'stable', avgChange: 0 });
      continue;
    }

    const sorted = studentResults.sort((a, b) => 
      new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
    );

    const recentScores = sorted.slice(-windowSize).map(r => r.score);
    const changes: number[] = [];
    
    for (let i = 1; i < recentScores.length; i++) {
      changes.push(recentScores[i] - recentScores[i - 1]);
    }

    const avgChange = changes.reduce((sum, c) => sum + c, 0) / changes.length;

    let trend: 'improving' | 'declining' | 'stable';
    if (avgChange > 5) trend = 'improving';
    else if (avgChange < -5) trend = 'declining';
    else trend = 'stable';

    trends.push({ studentId, trend, avgChange: Math.round(avgChange * 100) / 100 });
  }

  return trends;
}

export function findKnowledgeGaps(
  results: AssessmentResult[],
  questionCategoryMap: Map<string, string>
): Map<string, { totalAttempts: number; correctCount: number; accuracy: number }> {
  const categoryStats = new Map<string, { total: number; correct: number }>();

  for (const result of results) {
    for (const answer of result.answers) {
      const category = questionCategoryMap.get(answer.questionId) || 'uncategorized';
      const stats = categoryStats.get(category) || { total: 0, correct: 0 };
      stats.total++;
      if (answer.isCorrect) stats.correct++;
      categoryStats.set(category, stats);
    }
  }

  const gaps = new Map<string, { totalAttempts: number; correctCount: number; accuracy: number }>();
  for (const [category, stats] of categoryStats) {
    gaps.set(category, {
      totalAttempts: stats.total,
      correctCount: stats.correct,
      accuracy: Math.round((stats.correct / stats.total) * 100),
    });
  }

  return gaps;
}

export function predictPerformance(
  historicalScores: number[],
  assessmentDifficulty: number
): number {
  if (historicalScores.length === 0) return 50;
  
  const weights = historicalScores.map((_, i) => Math.pow(0.8, historicalScores.length - 1 - i));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  const weightedAvg = historicalScores.reduce((sum, score, i) => sum + score * weights[i], 0) / totalWeight;
  
  const difficultyAdjustment = (100 - assessmentDifficulty) / 100;
  return Math.round(weightedAvg * difficultyAdjustment);
}
