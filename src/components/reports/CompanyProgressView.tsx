import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  RotateCcw,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Circle,
} from 'lucide-react';
import type {
  ChallengeProgress,
  CodingChallenge,
  JobListing,
} from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { getCompanyCompletionSummary } from '../../services/scoring/scoringService';
import { CompanyLogo } from '../jobs/CompanyLogo';
import { cn, formatDateTime } from '../../utils/formatters';

interface CompanyProgressViewProps {
  jobs: JobListing[];
  allChallenges: CodingChallenge[];
  progressByChallenge: Record<string, ChallengeProgress>;
  onStartChallenge: (challenge: CodingChallenge) => void;
  onOpenJob: (jobId: string) => void;
  onResetCompany: (companyId: string) => void;
}

export function CompanyProgressView({
  jobs,
  allChallenges,
  progressByChallenge,
  onStartChallenge,
  onOpenJob,
  onResetCompany,
}: CompanyProgressViewProps) {
  const [expandedCompany, setExpandedCompany] = useState<string | null>('google');

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6">
      <div className="border-b border-hs-border pb-4">
        <h1 className="text-xl font-bold tracking-tight text-hs-ink sm:text-2xl">
          Company Practice Progress
        </h1>
        <p className="mt-1 text-sm text-hs-slate">
          Every company tracks its own independent progress, submission history, and saved starter code.
        </p>
      </div>

      <div className="mt-5 space-y-3">
        {jobs.map((job) => {
          const company = COMPANIES[job.companyId];
          const summary = getCompanyCompletionSummary(
            job.companyId,
            allChallenges,
            progressByChallenge
          );
          const isOpen = expandedCompany === job.companyId;
          const unfinished = summary.challenges.find(
            (c) => !progressByChallenge[c.id]?.solved
          );

          return (
            <div
              key={job.id}
              className="overflow-hidden rounded-lg border border-hs-border bg-white shadow-card"
            >
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setExpandedCompany(isOpen ? null : job.companyId)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <CompanyLogo companyId={job.companyId} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-bold text-hs-ink">
                        {company.name}
                      </h2>
                      <span className="text-xs font-semibold text-hs-slate">
                        {summary.solvedCount}/{summary.totalCount} completed
                      </span>
                      {summary.independentSolvedCount < summary.solvedCount && (
                        <span className="rounded bg-hs-amber-soft px-1.5 py-0.5 text-[10px] font-semibold text-hs-amber">
                          {summary.solvedCount - summary.independentSolvedCount} assisted
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center gap-3">
                      <div className="h-2 max-w-[220px] flex-1 overflow-hidden rounded-full bg-hs-nav-active">
                        <div
                          className="h-full rounded-full bg-hs-ink transition-all duration-300"
                          style={{ width: `${summary.percent}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-medium text-hs-muted">
                        {summary.percent}% indep.
                      </span>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-hs-muted" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-hs-muted" />
                  )}
                </button>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenJob(job.id)}
                    className="rounded-md border border-hs-border px-2.5 py-1.5 text-xs font-medium text-hs-slate hover:bg-hs-canvas hover:text-hs-ink"
                  >
                    View Job
                  </button>
                  {unfinished && (
                    <button
                      type="button"
                      onClick={() => onStartChallenge(unfinished)}
                      className="inline-flex items-center gap-1 rounded-md bg-hs-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-hs-ink-soft"
                    >
                      {summary.attemptedCount > 0 ? 'Resume' : 'Start'}
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                  {summary.attemptedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onResetCompany(job.companyId)}
                      className="inline-flex items-center gap-1 rounded-md border border-hs-border px-2.5 py-1.5 text-xs font-medium text-hs-red hover:bg-hs-red-soft"
                      title={`Reset ${company.name} practice progress`}
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {isOpen && (
                <div className="divide-y divide-hs-border border-t border-hs-border bg-hs-canvas/50">
                  {summary.challenges.map((ch) => {
                    const prog = progressByChallenge[ch.id];
                    const latestSubs = prog?.submissions.slice(0, 2) ?? [];

                    return (
                      <div key={ch.id} className="p-4">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-start gap-2.5">
                            <div className="mt-0.5 shrink-0">
                              {prog?.solved ? (
                                <CheckCircle2 className="h-4 w-4 text-hs-green" />
                              ) : (prog?.attempts ?? 0) > 0 ? (
                                <Clock className="h-4 w-4 text-hs-amber" />
                              ) : (
                                <Circle className="h-4 w-4 text-hs-border-strong" />
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-hs-ink">
                                {ch.title}
                              </p>
                              <p className="text-[11px] text-hs-muted">
                                {ch.difficulty} · {ch.topics.join(', ')} ·{' '}
                                {prog && prog.attempts > 0
                                  ? `${prog.attempts} ${prog.attempts === 1 ? 'attempt' : 'attempts'} · Best ${prog.bestPassedCount}/${prog.totalTestCount}`
                                  : 'Not attempted'}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onStartChallenge(ch)}
                            className="inline-flex shrink-0 items-center gap-1 self-start rounded-md border border-hs-border-strong bg-white px-3 py-1.5 text-xs font-semibold text-hs-ink hover:bg-hs-canvas sm:self-auto"
                          >
                            {prog?.solved
                              ? 'Review'
                              : (prog?.attempts ?? 0) > 0
                                ? 'Retry Failed'
                                : 'Start Practice'}
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>

                        {latestSubs.length > 0 && (
                          <div className="mt-2.5 ml-6 space-y-1">
                            {latestSubs.map((sub) => (
                              <div
                                key={sub.id}
                                className="flex flex-wrap items-center gap-x-3 gap-y-0.5 rounded border border-hs-border bg-white px-2.5 py-1.5 text-[11px] text-hs-slate"
                              >
                                <span
                                  className={cn(
                                    'font-semibold',
                                    sub.allPassed ? 'text-hs-green' : 'text-hs-red'
                                  )}
                                >
                                  {sub.allPassed ? 'Accepted' : 'Failed'}
                                </span>
                                <span>
                                  {sub.passedCount}/{sub.totalCount} tests
                                </span>
                                <span className="font-mono text-hs-muted">
                                  {sub.runtimeMs.toFixed(1)} ms
                                </span>
                                {sub.assisted && (
                                  <span className="rounded bg-hs-amber-soft px-1.5 py-0.5 text-[10px] font-semibold text-hs-amber">
                                    Assisted
                                  </span>
                                )}
                                <span className="ml-auto text-hs-muted">
                                  {formatDateTime(sub.timestamp)}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
