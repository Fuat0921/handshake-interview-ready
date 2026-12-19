import { CheckCircle2, Bookmark, ArrowRight, X, Lock } from 'lucide-react';
import type {
  JobListing,
  PerformanceReportData,
  RecommendationItem,
} from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { cn } from '../../utils/formatters';

interface SessionCompleteModalProps {
  job: JobListing;
  saved: boolean;
  report: PerformanceReportData;
  recommendations: RecommendationItem[];
  onClose: () => void;
  onApplyNow: () => void;
  onContinuePracticing: () => void;
  onToggleSave: () => void;
  onViewReport: () => void;
}

export function SessionCompleteModal({
  job,
  saved,
  report,
  recommendations,
  onClose,
  onApplyNow,
  onContinuePracticing,
  onToggleSave,
  onViewReport,
}: SessionCompleteModalProps) {
  const company = COMPANIES[job.companyId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="session-complete-title"
    >
      <div className="w-full max-w-xl rounded-lg border border-hs-border bg-white shadow-popover">
        <div className="flex items-start justify-between border-b border-hs-border p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-hs-green-soft text-hs-green">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h2 id="session-complete-title" className="text-base font-bold text-hs-ink">
                Your practice session is complete.
              </h2>
              <p className="text-xs text-hs-slate">
                {company.name} — {job.title}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-hs-muted hover:bg-hs-canvas hover:text-hs-ink"
            aria-label="Close session summary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-md border border-hs-border bg-hs-canvas p-3 text-center">
              <p className="text-[11px] text-hs-muted">Solved (indep.)</p>
              <p className="mt-0.5 text-lg font-bold text-hs-ink">
                {report.problemsSolvedIndependently}/{report.totalAssignedProblems}
              </p>
            </div>
            <div className="rounded-md border border-hs-border bg-hs-canvas p-3 text-center">
              <p className="text-[11px] text-hs-muted">Tests passed</p>
              <p className="mt-0.5 text-lg font-bold text-hs-ink">
                {report.testCasesPassed}/{report.testCasesAttempted}
              </p>
            </div>
            <div className="rounded-md border border-hs-border bg-hs-canvas p-3 text-center">
              <p className="text-[11px] text-hs-muted">Completion</p>
              <p className="mt-0.5 text-lg font-bold text-hs-ink">
                {report.completionPercent}%
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-md border border-hs-border p-3">
              <p className="text-xs font-bold text-hs-ink">Strengths</p>
              <p className="mt-1 text-xs text-hs-slate">
                {report.strengths.length > 0
                  ? report.strengths.join(', ')
                  : 'Complete more independent attempts to surface strengths.'}
              </p>
            </div>
            <div className="rounded-md border border-hs-border p-3">
              <p className="text-xs font-bold text-hs-ink">Areas to improve</p>
              <p className="mt-1 text-xs text-hs-slate">
                {report.needsImprovement.length > 0
                  ? report.needsImprovement.join(', ')
                  : 'No weak topics flagged yet — keep exploring unassessed areas.'}
              </p>
            </div>
          </div>

          {recommendations.length > 0 && (
            <div className="rounded-md border border-hs-border bg-hs-canvas p-3">
              <p className="text-xs font-bold text-hs-ink">Recommended next steps</p>
              <ul className="mt-1.5 space-y-1 text-xs text-hs-slate">
                {recommendations.slice(0, 3).map((rec) => (
                  <li key={rec.challenge.id} className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-hs-ink">
                      {rec.challenge.title} ({rec.companyName})
                    </span>
                    <span className="shrink-0 text-[11px] text-hs-muted">
                      {rec.challenge.difficulty}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="flex items-center gap-1.5 text-[11px] text-hs-muted">
            <Lock className="h-3.5 w-3.5 text-hs-green" />
            Your results reflect your performance on these practice exercises. They do not predict hiring outcomes or go to employers.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hs-border px-5 py-4">
          <button
            type="button"
            onClick={onViewReport}
            className="text-xs font-semibold text-hs-blue hover:underline"
          >
            View full report
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleSave}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-semibold transition',
                saved
                  ? 'border-hs-ink bg-hs-nav-active text-hs-ink'
                  : 'border-hs-border-strong bg-white text-hs-ink hover:bg-hs-canvas'
              )}
            >
              <Bookmark className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
              {saved ? 'Saved' : 'Save Job'}
            </button>
            <button
              type="button"
              onClick={onContinuePracticing}
              className="inline-flex items-center gap-1.5 rounded-md border border-hs-border-strong bg-white px-3.5 py-2 text-xs font-semibold text-hs-ink hover:bg-hs-canvas"
            >
              Continue Practicing
            </button>
            <button
              type="button"
              onClick={onApplyNow}
              className="inline-flex items-center gap-1.5 rounded-md bg-hs-lime px-4 py-2 text-xs font-bold text-hs-ink ring-1 ring-inset ring-black/15 hover:bg-hs-lime-hover"
            >
              Apply Now
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
