import { describe, it, expect } from 'vitest';
import { getRecommendedChallenges } from '../services/recommendations/recommendationService';
import { ALL_CHALLENGES } from '../data/challenges';
import { JOB_LISTINGS } from '../data/jobs/jobs';
import type { ChallengeProgress } from '../types';

describe('recommendationService', () => {
  it('returns deterministic top 3 recommendations with no randomness', () => {
    const r1 = getRecommendedChallenges(ALL_CHALLENGES, JOB_LISTINGS, {}, 'google', 3);
    const r2 = getRecommendedChallenges(ALL_CHALLENGES, JOB_LISTINGS, {}, 'google', 3);
    expect(r1.map((x) => x.challenge.id)).toEqual(r2.map((x) => x.challenge.id));
    expect(r1.length).toBe(3);
  });

  it('prioritizes failed incomplete challenges first', () => {
    const target = ALL_CHALLENGES.find((c) => c.id === 'google-min-cost-disconnect-leaves')!;
    const progress: Record<string, ChallengeProgress> = {
      [target.id]: {
        challengeId: target.id,
        companyId: 'google',
        savedCode: '',
        solved: false,
        solvedIndependently: false,
        usedExampleSolution: false,
        savedForLater: false,
        attempts: 2,
        hintsUsed: 1,
        bestPassedCount: 3,
        totalTestCount: 8,
        latestPassedCount: 3,
        latestTotalCount: 8,
        timeSpentSeconds: 200,
        lastAttemptAt: Date.now(),
        submissions: [
          {
            id: 'fail-1',
            challengeId: target.id,
            companyId: 'google',
            timestamp: Date.now(),
            language: 'python',
            code: '',
            passedCount: 3,
            totalCount: 8,
            allPassed: false,
            assisted: false,
            hintsUsed: 1,
            timeSpentSeconds: 200,
            mode: 'practice',
            runtimeMs: 15,
            isSubmission: true,
            failedTopics: target.topics,
            testResults: [],
          },
        ],
      },
    };

    const recs = getRecommendedChallenges(ALL_CHALLENGES, JOB_LISTINGS, progress, 'google', 3);
    expect(recs[0].challenge.id).toBe(target.id);
    expect(recs[0].reason).toContain('3/8');
  });
});
