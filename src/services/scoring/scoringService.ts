import {
  ALL_TRACKED_TOPICS,
  type ChallengeProgress,
  type CodingChallenge,
  type PerformanceReportData,
  type TopicMetric,
  type TrackedTopic,
} from '../../types';

/**
 * Computes real performance metrics strictly from actual student submission outcomes.
 * Assisted submissions (where "Load Example Solution" was clicked) are clearly counted
 * and excluded from independent completion and independent topic accuracy scores.
 */
export function computePerformanceReport(
  challenges: CodingChallenge[],
  progressByChallenge: Record<string, ChallengeProgress>,
  scopeLabel: string,
  companyId?: string
): PerformanceReportData {
  const scopedChallenges = companyId
    ? challenges.filter((c) => c.companyId === companyId)
    : challenges;

  let problemsAttempted = 0;
  let problemsSolved = 0;
  let problemsSolvedIndependently = 0;
  let assistedCount = 0;
  let testCasesPassed = 0;
  let testCasesAttempted = 0;
  let timeSpentSeconds = 0;
  let totalAttempts = 0;
  let hintsUsed = 0;

  const topicBuckets = new Map<
    TrackedTopic,
    {
      passedTests: number;
      attemptedTests: number;
      solvedChallenges: number;
      totalChallenges: number;
    }
  >();

  for (const topic of ALL_TRACKED_TOPICS) {
    topicBuckets.set(topic, {
      passedTests: 0,
      attemptedTests: 0,
      solvedChallenges: 0,
      totalChallenges: 0,
    });
  }

  for (const challenge of scopedChallenges) {
    const progress = progressByChallenge[challenge.id];

    for (const topic of challenge.topics) {
      const bucket = topicBuckets.get(topic);
      if (bucket) {
        bucket.totalChallenges += 1;
      }
    }

    if (!progress) continue;

    timeSpentSeconds += progress.timeSpentSeconds;
    hintsUsed += progress.hintsUsed;
    totalAttempts += progress.attempts;

    const realSubmissions = progress.submissions.filter((s) => s.isSubmission);
    const hasAttempt = progress.attempts > 0 || realSubmissions.length > 0;
    if (hasAttempt) {
      problemsAttempted += 1;
    }

    if (progress.usedExampleSolution && progress.solved) {
      assistedCount += 1;
    }

    if (progress.solved) {
      problemsSolved += 1;
    }
    if (progress.solvedIndependently) {
      problemsSolvedIndependently += 1;
      for (const topic of challenge.topics) {
        const bucket = topicBuckets.get(topic);
        if (bucket) {
          bucket.solvedChallenges += 1;
        }
      }
    }

    // Use only non-assisted submissions/runs for test accuracy so assisted runs never inflate scores
    const independentSubmissions = realSubmissions.filter((s) => !s.assisted);
    for (const sub of independentSubmissions) {
      testCasesPassed += sub.passedCount;
      testCasesAttempted += sub.totalCount;
      for (const topic of challenge.topics) {
        const bucket = topicBuckets.get(topic);
        if (bucket) {
          bucket.passedTests += sub.passedCount;
          bucket.attemptedTests += sub.totalCount;
        }
      }
    }
  }

  const totalAssignedProblems = scopedChallenges.length;
  const completionPercent =
    totalAssignedProblems === 0
      ? 0
      : Math.round((problemsSolvedIndependently / totalAssignedProblems) * 100);

  const overallTestAccuracy =
    testCasesAttempted === 0
      ? null
      : Math.round((testCasesPassed / testCasesAttempted) * 100);

  const topicMetrics: TopicMetric[] = ALL_TRACKED_TOPICS.map((topic) => {
    const bucket = topicBuckets.get(topic)!;
    const assessed = bucket.attemptedTests > 0;
    return {
      topic,
      assessed,
      passedTests: bucket.passedTests,
      attemptedTests: bucket.attemptedTests,
      accuracyPercent: assessed
        ? Math.round((bucket.passedTests / bucket.attemptedTests) * 100)
        : null,
      solvedChallenges: bucket.solvedChallenges,
      totalChallenges: bucket.totalChallenges,
    };
  });

  const strengths = topicMetrics
    .filter((m) => m.assessed && m.accuracyPercent !== null && m.accuracyPercent >= 80)
    .sort((a, b) => (b.accuracyPercent ?? 0) - (a.accuracyPercent ?? 0))
    .map((m) => m.topic);

  const needsImprovement = topicMetrics
    .filter((m) => m.assessed && m.accuracyPercent !== null && m.accuracyPercent < 80)
    .sort((a, b) => (a.accuracyPercent ?? 0) - (b.accuracyPercent ?? 0))
    .map((m) => m.topic);

  return {
    scopeLabel,
    companyId,
    problemsAttempted,
    problemsSolved,
    problemsSolvedIndependently,
    totalAssignedProblems,
    completionPercent,
    testCasesPassed,
    testCasesAttempted,
    overallTestAccuracy,
    timeSpentSeconds,
    totalAttempts,
    hintsUsed,
    assistedCount,
    topicMetrics,
    strengths,
    needsImprovement,
  };
}

export function getCompanyCompletionSummary(
  companyId: string,
  challenges: CodingChallenge[],
  progressByChallenge: Record<string, ChallengeProgress>
) {
  const companyChallenges = challenges.filter((c) => c.companyId === companyId);
  const solvedCount = companyChallenges.filter((c) => progressByChallenge[c.id]?.solved).length;
  const independentSolvedCount = companyChallenges.filter(
    (c) => progressByChallenge[c.id]?.solvedIndependently
  ).length;
  const attemptedCount = companyChallenges.filter(
    (c) => (progressByChallenge[c.id]?.attempts ?? 0) > 0
  ).length;
  const totalCount = companyChallenges.length;
  const percent = totalCount === 0 ? 0 : Math.round((independentSolvedCount / totalCount) * 100);
  const totalMinutes = companyChallenges.reduce((sum, c) => sum + c.estimatedMinutes, 0);
  const difficultyCounts = {
    Easy: companyChallenges.filter((c) => c.difficulty === 'Easy').length,
    Medium: companyChallenges.filter((c) => c.difficulty === 'Medium').length,
    Hard: companyChallenges.filter((c) => c.difficulty === 'Hard').length,
  };
  const topics = Array.from(new Set(companyChallenges.flatMap((c) => c.topics)));

  return {
    totalCount,
    solvedCount,
    independentSolvedCount,
    attemptedCount,
    percent,
    totalMinutes,
    difficultyCounts,
    topics,
    challenges: companyChallenges,
  };
}
