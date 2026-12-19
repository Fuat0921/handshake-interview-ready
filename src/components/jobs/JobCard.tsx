import { Bookmark, CheckCircle2, MapPin, DollarSign, Sparkles } from 'lucide-react';
import type { JobListing } from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { CompanyLogo } from './CompanyLogo';
import { cn } from '../../utils/formatters';

interface JobCardProps {
  job: JobListing;
  selected: boolean;
  saved: boolean;
  applied: boolean;
  completedCount: number;
  totalChallenges: number;
  onSelect: () => void;
  onToggleSave: () => void;
}

export function JobCard({
  job,
  selected,
  saved,
  applied,
  completedCount,
  totalChallenges,
  onSelect,
  onToggleSave,
}: JobCardProps) {
  const company = COMPANIES[job.companyId];

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className={cn(
        'group relative w-full cursor-pointer rounded-lg border bg-white p-4 text-left transition',
        selected
          ? 'border-hs-ink shadow-card-selected'
          : 'border-hs-border shadow-card hover:border-hs-border-strong'
      )}
      aria-pressed={selected}
      data-testid={`job-card-${job.companyId}`}
    >
      <div className="flex items-start gap-3">
        <CompanyLogo companyId={job.companyId} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-hs-slate">
                {company.name}
              </p>
              <h3 className="mt-0.5 line-clamp-2 text-[14px] font-semibold leading-snug text-hs-ink">
                {job.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave();
              }}
              className={cn(
                'shrink-0 rounded-md p-1.5 transition',
                saved
                  ? 'bg-hs-nav-active text-hs-ink'
                  : 'text-hs-muted hover:bg-hs-canvas hover:text-hs-ink'
              )}
              aria-label={saved ? `Unsave ${company.name} internship` : `Save ${company.name} internship`}
              aria-pressed={saved}
            >
              <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
            </button>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-hs-slate">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-hs-muted" />
              {job.location} · {job.workMode}
            </span>
            <span className="inline-flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5 text-hs-muted" />
              {job.compensation}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded bg-hs-lime-soft px-2 py-0.5 text-[11px] font-semibold text-hs-ink ring-1 ring-inset ring-black/10">
              <Sparkles className="h-3 w-3" />
              Interview Ready {completedCount}/{totalChallenges}
            </span>
            {applied && (
              <span className="inline-flex items-center gap-1 rounded bg-hs-green-soft px-2 py-0.5 text-[11px] font-semibold text-hs-green">
                <CheckCircle2 className="h-3 w-3" />
                Applied (demo)
              </span>
            )}
            <span className="rounded bg-hs-canvas px-2 py-0.5 text-[11px] font-medium text-hs-slate">
              {job.term}
            </span>
          </div>

          <p className="mt-2 text-[11px] text-hs-muted">
            {job.postedAgo} · Apply by {job.deadline}
          </p>
        </div>
      </div>
    </div>
  );
}
