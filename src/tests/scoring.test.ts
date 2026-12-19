import { describe, it, expect } from 'vitest';
import { computePerformanceReport } from '../services/scoring/scoringService';
import { ALL_CHALLENGES } from '../data/challenges';
import type { ChallengeProgress } from '../types';

describe('scoringService', () => {
  it('marks unattempted topics as Not assessed with null accuracy', () => {
    const report = computePerformanceReport(ALL_CHALLENGES, {}, 'All Companies');
    expect(report.problemsAttempted).toBe(0);
    expect(report.problemsSolved).toBe(0);
    expect(report.completionPercent).toBe(0);
    expect(report.overallTestAccuracy).toBeNull();
    expect(report.topicMetrics.length).toBe(9);
    for (const metric of report.topicMetrics) {
      expect(metric.assessed).toBe(false);
      expect(metric.accuracyPercent).toBeNull();
    }
  });

  it('computes real completion and topic accuracy from independent submissions', () => {
    const googleDup = ALL_CHALLENGES.find((c) => c.id === 'google-find-duplicate')!;
    const progress: Record<string, ChallengeProgress> = {
      [googleDup.id]: {
        challengeId: googleDup.id,
        companyId: 'google',
        savedCode: '',
        solved: true,
        solvedIndependently: true,
        usedExampleSolution: false,
        savedForLater: false,
        attempts: 1,
        hintsUsed: 1,
        bestPassedCount: 8,
        totalTestCount: 8,
        latestPassedCount: 8,
        latestTotalCount: 8,
        timeSpentSeconds: 300,
        lastAttemptAt: Date.now(),
        submissions: [
          {
            id: 's1',
            challengeId: googleDup.id,
            companyId: 'google',
            timestamp: Date.now(),
            language: 'python',
            code: '',
            passedCount: 8,
            totalCount: 8,
            allPassed: true,
            assisted: false,
            hintsUsed: 1,
            timeSpentSeconds: 300,
            mode: 'practice',
            runtimeMs: 12,
            isSubmission: true,
            failedTopics: [],
            testResults: [],
          },
        ],
      },
    };

    const report = computePerformanceReport(ALL_CHALLENGES, progress, 'Google', 'google');
    expect(report.problemsAttempted).toBe(1);
    expect(report.problemsSolvedIndependently).toBe(1);
    expect(report.completionPercent).toBe(20); // 1/5
    expect(report.overallTestAccuracy).toBe(100);
    expect(report.hintsUsed).toBe(1);
    expect(report.strengths).toContain('Arrays');
    const dp = report.topicMetrics.find((m) => m.topic === 'Dynamic Programming')!;
    expect(dp.assessed).toBe(false);
    expect(dp.accuracyPercent).toBeNull();
  });

  it('excludes assisted demo solutions from independent practice scores', () => {
    const appleRotate = ALL_CHALLENGES.find((c) => c.id === 'apple-rotate-image')!;
    const progress: Record<string, ChallengeProgress> = {
      [appleRotate.id]: {
        challengeId: appleRotate.id,
        companyId: 'apple',
        savedCode: '',
        solved: true,
        solvedIndependently: false,
        usedExampleSolution: true,
        savedForLater: false,
        attempts: 1,
        hintsUsed: 0,
        bestPassedCount: 0,
        totalTestCount: 8,
        latestPassedCount: 8,
        latestTotalCount: 8,
        timeSpentSeconds: 60,
        lastAttemptAt: Date.now(),
        submissions: [
          {
            id: 's2',
            challengeId: appleRotate.id,
            companyId: 'apple',
            timestamp: Date.now(),
            language: 'python',
            code: '',
            passedCount: 8,
            totalCount: 8,
            allPassed: true,
            assisted: true,
            hintsUsed: 0,
            timeSpentSeconds: 60,
            mode: 'practice',
            runtimeMs: 10,
            isSubmission: true,
            failedTopics: [],
            testResults: [],
          },
        ],
      },
    };

    const report = computePerformanceReport(ALL_CHALLENGES, progress, 'Apple', 'apple');
    expect(report.problemsSolved).toBe(1);
    expect(report.problemsSolvedIndependently).toBe(0);
    expect(report.assistedCount).toBe(1);
    expect(report.completionPercent).toBe(0);
    expect(report.overallTestAccuracy).toBeNull();
  });
});
