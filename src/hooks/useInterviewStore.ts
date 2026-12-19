import { useCallback, useEffect, useState } from 'react';
import type {
  ApplicationRecord,
  ChallengeProgress,
  CodingChallenge,
  Difficulty,
  ExecutionResult,
  MockInterviewSession,
  PersistedState,
  SubmissionRecord,
} from '../types';
import {
  DEFAULT_STATE,
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
} from '../services/storage/storageService';

export function useInterviewStore(allChallenges: CodingChallenge[]) {
  const [state, setState] = useState<PersistedState>(() => loadPersistedState());

  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  const toggleSaveJob = useCallback((jobId: string) => {
    setState((prev) => {
      const exists = prev.savedJobIds.includes(jobId);
      return {
        ...prev,
        savedJobIds: exists
          ? prev.savedJobIds.filter((id) => id !== jobId)
          : [...prev.savedJobIds, jobId],
      };
    });
  }, []);

  const submitFictionalApplication = useCallback(
    (jobId: string, companyId: string, resumeFileName: string, note: string) => {
      const record: ApplicationRecord = {
        jobId,
        companyId,
        submittedAt: Date.now(),
        resumeFileName,
        note,
        isFictional: true,
      };
      setState((prev) => ({
        ...prev,
        applications: {
          ...prev.applications,
          [jobId]: record,
        },
      }));
    },
    []
  );

  const getOrCreateProgress = (
    prev: PersistedState,
    challenge: CodingChallenge
  ): ChallengeProgress => {
    return (
      prev.progressByChallenge[challenge.id] ?? {
        challengeId: challenge.id,
        companyId: challenge.companyId,
        savedCode: challenge.starterCode,
        solved: false,
        solvedIndependently: false,
        usedExampleSolution: false,
        savedForLater: false,
        attempts: 0,
        hintsUsed: 0,
        bestPassedCount: 0,
        totalTestCount: challenge.visibleTests.length + challenge.hiddenTests.length,
        latestPassedCount: 0,
        latestTotalCount: 0,
        timeSpentSeconds: 0,
        lastAttemptAt: null,
        submissions: [],
      }
    );
  };

  const updateSavedCode = useCallback((challenge: CodingChallenge, code: string) => {
    setState((prev) => {
      const current = getOrCreateProgress(prev, challenge);
      if (current.savedCode === code) return prev;
      return {
        ...prev,
        progressByChallenge: {
          ...prev.progressByChallenge,
          [challenge.id]: {
            ...current,
            savedCode: code,
          },
        },
      };
    });
  }, []);

  const markUsedExampleSolution = useCallback((challenge: CodingChallenge) => {
    setState((prev) => {
      const current = getOrCreateProgress(prev, challenge);
      return {
        ...prev,
        progressByChallenge: {
          ...prev.progressByChallenge,
          [challenge.id]: {
            ...current,
            usedExampleSolution: true,
            savedCode: challenge.referenceSolution,
          },
        },
      };
    });
  }, []);

  const recordHintUsed = useCallback((challenge: CodingChallenge, hintIndex: number) => {
    setState((prev) => {
      const current = getOrCreateProgress(prev, challenge);
      const nextHints = Math.max(current.hintsUsed, hintIndex + 1);
      if (nextHints === current.hintsUsed) return prev;
      return {
        ...prev,
        progressByChallenge: {
          ...prev.progressByChallenge,
          [challenge.id]: {
            ...current,
            hintsUsed: nextHints,
          },
        },
      };
    });
  }, []);

  const toggleSaveChallengeForLater = useCallback((challenge: CodingChallenge) => {
    setState((prev) => {
      const current = getOrCreateProgress(prev, challenge);
      return {
        ...prev,
        progressByChallenge: {
          ...prev.progressByChallenge,
          [challenge.id]: {
            ...current,
            savedForLater: !current.savedForLater,
          },
        },
      };
    });
  }, []);

  const addTimeSpent = useCallback((challenge: CodingChallenge, seconds: number) => {
    if (seconds <= 0) return;
    setState((prev) => {
      const current = getOrCreateProgress(prev, challenge);
      return {
        ...prev,
        progressByChallenge: {
          ...prev.progressByChallenge,
          [challenge.id]: {
            ...current,
            timeSpentSeconds: current.timeSpentSeconds + seconds,
          },
        },
      };
    });
  }, []);

  const recordExecution = useCallback(
    (
      challenge: CodingChallenge,
      code: string,
      execResult: ExecutionResult,
      options: {
        isSubmission: boolean;
        mode: 'practice' | 'mock';
        timeSpentSeconds: number;
      }
    ) => {
      setState((prev) => {
        const current = getOrCreateProgress(prev, challenge);
        const totalExpected = challenge.visibleTests.length + challenge.hiddenTests.length;
        const allPassed =
          options.isSubmission &&
          execResult.status === 'ok' &&
          execResult.totalCount > 0 &&
          execResult.passedCount === execResult.totalCount;

        const assisted = current.usedExampleSolution;
        const record: SubmissionRecord = {
          id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          challengeId: challenge.id,
          companyId: challenge.companyId,
          timestamp: Date.now(),
          language: 'python',
          code,
          passedCount: execResult.passedCount,
          totalCount: execResult.totalCount,
          allPassed,
          assisted,
          hintsUsed: current.hintsUsed,
          timeSpentSeconds: options.timeSpentSeconds,
          mode: options.mode,
          runtimeMs: execResult.totalRuntimeMs,
          isSubmission: options.isSubmission,
          failedTopics:
            execResult.status === 'ok' && execResult.passedCount < execResult.totalCount
              ? challenge.topics
              : execResult.status !== 'ok'
                ? challenge.topics
                : [],
          testResults: execResult.results.slice(0, 20),
        };

        const nextSolved = current.solved || allPassed;
        const nextSolvedIndependently =
          current.solvedIndependently || (allPassed && !assisted);

        const nextProgress: ChallengeProgress = {
          ...current,
          savedCode: code,
          solved: nextSolved,
          solvedIndependently: nextSolvedIndependently,
          attempts: current.attempts + (options.isSubmission ? 1 : 0),
          bestPassedCount:
            options.isSubmission && execResult.status === 'ok' && !assisted
              ? Math.max(current.bestPassedCount, execResult.passedCount)
              : current.bestPassedCount,
          totalTestCount: totalExpected,
          latestPassedCount: execResult.passedCount,
          latestTotalCount: execResult.totalCount,
          lastAttemptAt: Date.now(),
          submissions: [record, ...current.submissions].slice(0, 25),
        };

        let nextMock = prev.activeMockSession;
        if (options.mode === 'mock' && nextMock && !nextMock.completed) {
          const prevCount = nextMock.attemptsByChallenge[challenge.id] ?? 0;
          const completedIds =
            allPassed && !nextMock.completedChallengeIds.includes(challenge.id)
              ? [...nextMock.completedChallengeIds, challenge.id]
              : nextMock.completedChallengeIds;
          nextMock = {
            ...nextMock,
            attemptsByChallenge: {
              ...nextMock.attemptsByChallenge,
              [challenge.id]: prevCount + (options.isSubmission ? 1 : 0),
            },
            completedChallengeIds: completedIds,
          };
        }

        return {
          ...prev,
          progressByChallenge: {
            ...prev.progressByChallenge,
            [challenge.id]: nextProgress,
          },
          activeMockSession: nextMock,
        };
      });
    },
    []
  );

  const resetChallengeProgress = useCallback((challenge: CodingChallenge) => {
    setState((prev) => {
      const next = { ...prev.progressByChallenge };
      delete next[challenge.id];
      return {
        ...prev,
        progressByChallenge: next,
      };
    });
  }, []);

  const resetCompanyProgress = useCallback(
    (companyId: string) => {
      setState((prev) => {
        const next = { ...prev.progressByChallenge };
        for (const c of allChallenges) {
          if (c.companyId === companyId) {
            delete next[c.id];
          }
        }
        return {
          ...prev,
          progressByChallenge: next,
        };
      });
    },
    [allChallenges]
  );

  const startMockSession = useCallback(
    (
      companyId: string,
      jobTitle: string,
      difficulty: Difficulty | 'Mixed',
      durationMinutes: 15 | 30 | 45 | 60
    ): MockInterviewSession => {
      const pool = allChallenges.filter((c) => c.companyId === companyId);
      const filtered =
        difficulty === 'Mixed'
          ? pool
          : pool.filter((c) => c.difficulty === difficulty);
      const source = filtered.length > 0 ? filtered : pool;
      const maxQuestions = durationMinutes <= 15 ? 1 : durationMinutes <= 45 ? 2 : 3;
      const challengeIds = source.slice(0, maxQuestions).map((c) => c.id);

      const now = Date.now();
      const session: MockInterviewSession = {
        id: `mock-${now}`,
        companyId,
        jobTitle,
        language: 'python',
        difficulty,
        durationMinutes,
        challengeIds,
        currentIndex: 0,
        startedAt: now,
        endsAt: now + durationMinutes * 60 * 1000,
        completed: false,
        followUpResponses: {},
        attemptsByChallenge: {},
        completedChallengeIds: [],
      };
      setState((prev) => ({
        ...prev,
        activeMockSession: session,
      }));
      return session;
    },
    [allChallenges]
  );

  const setMockIndex = useCallback((index: number) => {
    setState((prev) => {
      if (!prev.activeMockSession) return prev;
      return {
        ...prev,
        activeMockSession: {
          ...prev.activeMockSession,
          currentIndex: Math.max(
            0,
            Math.min(prev.activeMockSession.challengeIds.length - 1, index)
          ),
        },
      };
    });
  }, []);

  const saveFollowUpResponse = useCallback(
    (challengeId: string, questionId: string, response: string) => {
      setState((prev) => {
        if (!prev.activeMockSession) return prev;
        const existing = prev.activeMockSession.followUpResponses[challengeId] ?? {};
        return {
          ...prev,
          activeMockSession: {
            ...prev.activeMockSession,
            followUpResponses: {
              ...prev.activeMockSession.followUpResponses,
              [challengeId]: {
                ...existing,
                [questionId]: response,
              },
            },
          },
        };
      });
    },
    []
  );

  const completeMockSession = useCallback(() => {
    setState((prev) => {
      if (!prev.activeMockSession) return prev;
      return {
        ...prev,
        lastMockReportCompanyId: prev.activeMockSession.companyId,
        activeMockSession: {
          ...prev.activeMockSession,
          completed: true,
        },
      };
    });
  }, []);

  const clearMockSession = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeMockSession: null,
    }));
  }, []);

  const setEditorTheme = useCallback((theme: 'vs-light' | 'vs-dark') => {
    setState((prev) => ({ ...prev, editorTheme: theme }));
  }, []);

  const setEditorFontSize = useCallback((size: number) => {
    setState((prev) => ({
      ...prev,
      editorFontSize: Math.min(22, Math.max(12, size)),
    }));
  }, []);

  const resetDemo = useCallback(() => {
    clearPersistedState();
    setState({
      ...DEFAULT_STATE,
      savedJobIds: ['job-apple-swe-intern'],
      applications: {},
      progressByChallenge: {},
      activeMockSession: null,
      lastMockReportCompanyId: null,
    });
  }, []);

  return {
    state,
    toggleSaveJob,
    submitFictionalApplication,
    updateSavedCode,
    markUsedExampleSolution,
    recordHintUsed,
    toggleSaveChallengeForLater,
    addTimeSpent,
    recordExecution,
    resetChallengeProgress,
    resetCompanyProgress,
    startMockSession,
    setMockIndex,
    saveFollowUpResponse,
    completeMockSession,
    clearMockSession,
    setEditorTheme,
    setEditorFontSize,
    resetDemo,
  };
}
