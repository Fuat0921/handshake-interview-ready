import {
  Play,
  Timer,
  Lock,
  CheckCircle2,
  Clock,
  ArrowRight,
  Circle,
  ExternalLink,
} from 'lucide-react';
import type { ChallengeProgress, CodingChallenge } from '../../types';
import { formatMinutesReadable, formatRelativeTime, cn } from '../../utils/formatters';

interface InterviewReadyCardProps {
  companyName: string;
  challenges: CodingChallenge[];
  progressByChallenge: Record<string, ChallengeProgress>;
  onStartPractice: (challenge: CodingChallenge) => void;
  onStartMock: () => void;
}

const DIFF_STYLE: Record<CodingChallenge['difficulty'], string> = {
  Easy: 'bg-hs-green-soft text-hs-green',
  Medium: 'bg-hs-amber-soft text-hs-amber',
  Hard: 'bg-hs-red-soft text-hs-red',
};

const SOURCE_STYLE: Record<CodingChallenge['sourceCategory'], string> = {
  'Candidate-reported interview problem': 'bg-hs-blue-soft text-hs-blue',
  'Similar practice problem': 'bg-hs-nav-active text-hs-ink-soft',
  'Role-related exercise': 'bg-hs-canvas text-hs-slate border border-hs-border',
};

export function InterviewReadyCard({
  companyName,
  challenges,
  progressByChallenge,
  onStartPractice,
  onStartMock,
}: InterviewReadyCardProps) {
  const totalCount = challenges.length;
  const solvedCount = challenges.filter((c) => progressByChallenge[c.id]?.solved).length;
  const independentSolvedCount = challenges.filter(
    (c) => progressByChallenge[c.id]?.solvedIndependently
  ).length;
  const completionPct =
    totalCount === 0 ? 0 : Math.round((independentSolvedCount / totalCount) * 100);
  const totalMinutes = challenges.reduce((sum, c) => sum + c.estimatedMinutes, 0);

  const easy = challenges.filter((c) => c.difficulty === 'Easy').length;
  const med = challenges.filter((c) => c.difficulty === 'Medium').length;
  const hard = challenges.filter((c) => c.difficulty === 'Hard').length;

  const topics = Array.from(new Set(challenges.flatMap((c) => c.topics)));

  const recentAttempt = challenges
    .map((c) => ({
      challenge: c,
      progress: progressByChallenge[c.id],
    }))
    .filter((x) => x.progress && x.progress.lastAttemptAt)
    .sort((a, b) => (b.progress!.lastAttemptAt ?? 0) - (a.progress!.lastAttemptAt ?? 0));

  const nextRecommended =
    challenges.find((c) => !progressByChallenge[c.id]?.solved) ?? challenges[0];

  return (
    <section
      id="interview-ready-section"
      className="rounded-lg border border-hs-border-strong bg-white p-5"
      aria-labelledby="interview-ready-heading"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded bg-hs-lime px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-hs-ink">
              New
            </span>
            <h2
              id="interview-ready-heading"
              className="text-base font-bold text-hs-ink"
            >
              Interview Ready
            </h2>
            <span className="rounded bg-hs-canvas px-2 py-0.5 text-xs font-medium text-hs-slate">
              {companyName} Practice Set
            </span>
          </div>
          <p className="mt-1 text-sm text-hs-slate">
            Practice technical skills commonly associated with this role before submitting your application.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => nextRecommended && onStartPractice(nextRecommended)}
            className="inline-flex items-center gap-1.5 rounded-md bg-hs-ink px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-hs-ink-soft"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {solvedCount > 0 ? 'Continue Practice' : 'Start Practice'}
          </button>
          <button
            type="button"
            onClick={onStartMock}
            className="inline-flex items-center gap-1.5 rounded-md border border-hs-border-strong bg-white px-3.5 py-2 text-xs font-semibold text-hs-ink transition hover:bg-hs-canvas"
          >
            <Timer className="h-3.5 w-3.5" />
            Mock Interview
          </button>
        </div>
      </div>

      {/* Metrics row */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-md border border-hs-border bg-hs-canvas p-3">
          <p className="text-[11px] font-medium text-hs-muted">Completed</p>
          <p className="mt-0.5 text-lg font-bold text-hs-ink">
            {solvedCount}/{totalCount}
          </p>
          <p className="text-[11px] text-hs-slate">
            {independentSolvedCount} independent
          </p>
        </div>
        <div className="rounded-md border border-hs-border bg-hs-canvas p-3">
          <p className="text-[11px] font-medium text-hs-muted">Est. duration</p>
          <p className="mt-0.5 text-lg font-bold text-hs-ink">
            {formatMinutesReadable(totalMinutes)}
          </p>
          <p className="text-[11px] text-hs-slate">Self-paced Python</p>
        </div>
        <div className="rounded-md border border-hs-border bg-hs-canvas p-3">
          <p className="text-[11px] font-medium text-hs-muted">Difficulty mix</p>
          <div className="mt-1 flex flex-wrap items-center gap-1 text-[11px] font-semibold">
            {easy > 0 && <span className="rounded bg-hs-green-soft px-1.5 py-0.5 text-hs-green">{easy}E</span>}
            {med > 0 && <span className="rounded bg-hs-amber-soft px-1.5 py-0.5 text-hs-amber">{med}M</span>}
            {hard > 0 && <span className="rounded bg-hs-red-soft px-1.5 py-0.5 text-hs-red">{hard}H</span>}
          </div>
        </div>
        <div className="rounded-md border border-hs-border bg-hs-canvas p-3">
          <p className="text-[11px] font-medium text-hs-muted">Previous attempts</p>
          <p className="mt-0.5 text-lg font-bold text-hs-ink">
            {recentAttempt.reduce((s, x) => s + (x.progress?.attempts ?? 0), 0)}
          </p>
          <p className="text-[11px] text-hs-slate">
            {recentAttempt.length > 0
              ? `Last ${formatRelativeTime(recentAttempt[0].progress?.lastAttemptAt ?? null)}`
              : 'Not started yet'}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-hs-ink">Independent practice progress</span>
          <span className="font-semibold text-hs-slate">{completionPct}%</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-hs-nav-active">
          <div
            className="h-full rounded-full bg-hs-ink transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </div>

      {/* Topics */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-hs-muted">
          Topics:
        </span>
        {topics.map((topic) => (
          <span
            key={topic}
            className="rounded-full border border-hs-border bg-white px-2.5 py-0.5 text-[11px] font-medium text-hs-slate"
          >
            {topic}
          </span>
        ))}
      </div>

      {/* Challenge list */}
      <div className="mt-4 divide-y divide-hs-border rounded-md border border-hs-border">
        {challenges.map((challenge, idx) => {
          const prog = progressByChallenge[challenge.id];
          const isSolved = Boolean(prog?.solved);
          const isAssisted = Boolean(prog?.usedExampleSolution);
          const attempted = (prog?.attempts ?? 0) > 0;

          return (
            <div
              key={challenge.id}
              className="flex flex-col gap-2.5 p-3.5 transition hover:bg-hs-canvas/70 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="mt-0.5 shrink-0">
                  {isSolved ? (
                    <CheckCircle2 className="h-4 w-4 text-hs-green" />
                  ) : attempted ? (
                    <Clock className="h-4 w-4 text-hs-amber" />
                  ) : (
                    <Circle className="h-4 w-4 text-hs-border-strong" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-medium text-hs-muted">{idx + 1}.</span>
                    <button
                      type="button"
                      onClick={() => onStartPractice(challenge)}
                      className="text-left text-sm font-semibold text-hs-ink hover:underline"
                    >
                      {challenge.title}
                    </button>
                    <span
                      className={cn(
                        'rounded px-1.5 py-0.5 text-[10px] font-semibold',
                        DIFF_STYLE[challenge.difficulty]
                      )}
                    >
                      {challenge.difficulty}
                    </span>
                    {isAssisted && (
                      <span className="rounded bg-hs-amber-soft px-1.5 py-0.5 text-[10px] font-semibold text-hs-amber">
                        Assisted
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-hs-muted">
                    <span className={cn('rounded px-1.5 py-0.5 font-medium', SOURCE_STYLE[challenge.sourceCategory])}>
                      {challenge.sourceCategory}
                    </span>
                    <span>{challenge.topics.join(' · ')}</span>
                    <span>~{challenge.estimatedMinutes} min</span>
                    {challenge.sourceMetadata.leetcodeLabel && (
                      <a
                        href={challenge.sourceMetadata.leetcodeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 text-hs-blue hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {challenge.sourceMetadata.leetcodeLabel}
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 pl-6 sm:pl-0">
                {prog && prog.attempts > 0 && (
                  <span className="text-[11px] font-medium text-hs-slate">
                    Best {prog.bestPassedCount}/{prog.totalTestCount}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onStartPractice(challenge)}
                  className="inline-flex items-center gap-1 rounded-md border border-hs-border-strong bg-white px-2.5 py-1.5 text-xs font-semibold text-hs-ink transition hover:border-hs-ink hover:bg-hs-canvas"
                >
                  {isSolved ? 'Review' : attempted ? 'Retry' : 'Solve'}
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Privacy assurance footer */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-hs-muted">
        <span className="inline-flex items-center gap-1 font-medium text-hs-slate">
          <Lock className="h-3 w-3 text-hs-green" />
          Private practice — results are never shared with {companyName}.
        </span>
        <span>You can always apply without completing any practice exercise.</span>
      </div>
    </section>
  );
}
