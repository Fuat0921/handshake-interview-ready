import type {
  ChallengeProgress,
  CodingChallenge,
  JobListing,
  RecommendationItem,
  TrackedTopic,
} from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { computePerformanceReport } from '../scoring/scoringService';

const DIFFICULTY_RANK: Record<CodingChallenge['difficulty'], number> = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

/**
 * Deterministic, rule-based recommendation engine driven purely by actual test results.
 * No randomness or fake AI scores are used.
 */
export function getRecommendedChallenges(
  allChallenges: CodingChallenge[],
  jobs: JobListing[],
  progressByChallenge: Record<string, ChallengeProgress>,
  activeCompanyId?: string,
  limit = 3
): RecommendationItem[] {
  const report = computePerformanceReport(allChallenges, progressByChallenge, 'Overall');
  const topicAccuracy = new Map<TrackedTopic, number | null>();
  for (const m of report.topicMetrics) {
    topicAccuracy.set(m.topic, m.accuracyPercent);
  }

  const jobIdByCompany = new Map<string, string>();
  for (const j of jobs) {
    jobIdByCompany.set(j.companyId, j.id);
  }

  const candidates = allChallenges.filter(
    (c) => !progressByChallenge[c.id]?.solvedIndependently
  );

  const scored: RecommendationItem[] = candidates.map((challenge) => {
    const progress = progressByChallenge[challenge.id];
    const companyName = COMPANIES[challenge.companyId]?.name ?? challenge.companyId;
    const jobId = jobIdByCompany.get(challenge.companyId) ?? jobs[0]?.id ?? '';

    let priorityScore = 0;
    const reasons: string[] = [];

    // 1. Strongly prioritize incomplete challenges where the student already failed tests
    const hasFailedAttempt =
      Boolean(progress) &&
      (progress?.attempts ?? 0) > 0 &&
      !progress?.solvedIndependently;

    if (hasFailedAttempt) {
      priorityScore += 50;
      const best = progress?.bestPassedCount ?? 0;
      const total = progress?.totalTestCount || challenge.visibleTests.length + challenge.hiddenTests.length;
      reasons.push(`Previously attempted (${best}/${total} tests passed) — retry to solidify.`);
    }

    // 2. Weak topics based on real test accuracy
    let weakestTopic: TrackedTopic = challenge.topics[0];
    let lowestAcc = 101;
    for (const topic of challenge.topics) {
      const acc = topicAccuracy.get(topic);
      if (acc !== null && acc !== undefined && acc < lowestAcc) {
        lowestAcc = acc;
        weakestTopic = topic;
      }
    }

    if (lowestAcc < 80) {
      priorityScore += Math.round((100 - lowestAcc) * 0.6);
      reasons.push(`Targets ${weakestTopic}, currently at ${lowestAcc}% test accuracy.`);
    } else if (challenge.topics.some((t) => topicAccuracy.get(t) === null)) {
      const unassessed = challenge.topics.find((t) => topicAccuracy.get(t) === null)!;
      weakestTopic = unassessed;
      priorityScore += 22;
      reasons.push(`Assesses ${unassessed}, which you haven't practiced yet.`);
    }

    // 3. Same company context boosts relevance
    if (activeCompanyId && challenge.companyId === activeCompanyId) {
      priorityScore += 28;
      if (reasons.length === 0) {
        reasons.push(`Directly aligned with the ${companyName} role you're viewing.`);
      }
    }

    // 4. Prefer approachable difficulty when building confidence
    priorityScore += (4 - DIFFICULTY_RANK[challenge.difficulty]) * 4;

    // 5. Prefer directly candidate-reported challenges slightly as tie-breaker
    if (challenge.sourceCategory === 'Candidate-reported interview problem') {
      priorityScore += 3;
    }

    const reason =
      reasons[0] ??
      `Recommended ${challenge.difficulty.toLowerCase()} ${weakestTopic.toLowerCase()} practice for ${companyName}.`;

    return {
      challenge,
      companyName,
      jobId,
      reason,
      priorityScore,
      focusTopic: weakestTopic,
    };
  });

  // Stable deterministic sort: score DESC, difficulty ASC, id ASC
  scored.sort((a, b) => {
    if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
    const dDiff = DIFFICULTY_RANK[a.challenge.difficulty] - DIFFICULTY_RANK[b.challenge.difficulty];
    if (dDiff !== 0) return dDiff;
    return a.challenge.id.localeCompare(b.challenge.id);
  });

  // Prefer topic/company diversity when picking top N
  const picked: RecommendationItem[] = [];
  const usedTopics = new Set<TrackedTopic>();
  for (const item of scored) {
    if (picked.length >= limit) break;
    if (picked.length < limit && !usedTopics.has(item.focusTopic)) {
      picked.push(item);
      usedTopics.add(item.focusTopic);
    }
  }
  for (const item of scored) {
    if (picked.length >= limit) break;
    if (!picked.some((p) => p.challenge.id === item.challenge.id)) {
      picked.push(item);
    }
  }

  return picked;
}

export function buildRecommendationSummary(
  allChallenges: CodingChallenge[],
  progressByChallenge: Record<string, ChallengeProgress>
): string {
  const report = computePerformanceReport(allChallenges, progressByChallenge, 'Overall');
  if (report.problemsAttempted === 0) {
    return 'Start with an Easy or Medium problem below to establish a real baseline across core topics.';
  }
  const strengths = report.strengths.slice(0, 2);
  const weaknesses = report.needsImprovement.slice(0, 2);

  if (strengths.length > 0 && weaknesses.length > 0) {
    return `You performed strongly on ${strengths.join(' and ')} exercises, but struggled with ${weaknesses.join(' and ')}. Practice these challenges next.`;
  }
  if (weaknesses.length > 0) {
    return `Focus on strengthening ${weaknesses.join(' and ')} based on your failed test cases. Retry or try these targeted exercises next.`;
  }
  if (strengths.length > 0) {
    return `Solid work on ${strengths.join(' and ')}. Expand your coverage to unassessed topics next.`;
  }
  return 'Keep practicing to build deeper coverage across all nine core interview topics.';
}
