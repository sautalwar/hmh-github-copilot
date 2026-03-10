import { calculateRawScore, determineGrade, calculateClassAverage } from '../services/scoring';

describe('Scoring Service', () => {
  describe('calculateRawScore', () => {
    it('should count correct answers', () => {
      const answers = [
        { questionId: 'q1', selectedOption: 'A', isCorrect: true, timeSpentSeconds: 30 },
        { questionId: 'q2', selectedOption: 'B', isCorrect: false, timeSpentSeconds: 45 },
        { questionId: 'q3', selectedOption: 'C', isCorrect: true, timeSpentSeconds: 20 },
      ];
      expect(calculateRawScore(answers)).toBe(2);
    });

    it('should return 0 for no correct answers', () => {
      const answers = [
        { questionId: 'q1', selectedOption: 'A', isCorrect: false, timeSpentSeconds: 30 },
      ];
      expect(calculateRawScore(answers)).toBe(0);
    });
  });

  describe('determineGrade', () => {
    it('should return A for 90+', () => {
      expect(determineGrade(95)).toBe('A');
    });

    it('should return F for below 60', () => {
      expect(determineGrade(45)).toBe('F');
    });
  });
});
