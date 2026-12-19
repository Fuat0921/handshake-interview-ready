import {
  Bookmark,
  MapPin,
  Clock,
  Calendar,
  DollarSign,
  Code2,
  CheckCircle2,
  ArrowLeft,
  Building2,
  Globe,
  Check,
  Briefcase,
} from 'lucide-react';
import type {
  ApplicationRecord,
  ChallengeProgress,
  CodingChallenge,
  JobListing,
} from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { CompanyLogo } from './CompanyLogo';
import { InterviewReadyCard } from './InterviewReadyCard';
import { cn, formatDateTime } from '../../utils/formatters';

interface JobDetailsPanelProps {
  job: JobListing;
  saved: boolean;
  application?: ApplicationRecord;
  challenges: CodingChallenge[];
  progressByChallenge: Record<string, ChallengeProgress>;
  onToggleSave: () => void;
  onApply: () => void;
  onTestMySkills: () => void;
  onStartPractice: (challenge: CodingChallenge) => void;
  onStartMock: () => void;
  onBackMobile?: () => void;
}

export function JobDetailsPanel({
  job,
  saved,
  application,
  challenges,
  progressByChallenge,
  onToggleSave,
  onApply,
  onTestMySkills,
  onStartPractice,
  onStartMock,
  onBackMobile,
}: JobDetailsPanelProps) {
  const company = COMPANIES[job.companyId];

  return (
    <article className="h-full overflow-y-auto bg-white">
      <div className="mx-auto max-w-3xl px-5 py-6 sm:px-7">
        {onBackMobile && (
          <button
            type="button"
            onClick={onBackMobile}
            className="mb-4 inline-flex items-center gap-1.5 rounded-md border border-hs-border px-2.5 py-1.5 text-xs font-medium text-hs-slate hover:bg-hs-canvas lg:hidden"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to job list
          </button>
        )}

        {/* Employer + Title Header */}
        <div className="flex items-start gap-4">
          <CompanyLogo companyId={job.companyId} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-hs-slate">
              <span className="font-semibold text-hs-ink">{company.name}</span>
              <span>·</span>
              <span>{company.industry}</span>
              <span>·</span>
              <span className="rounded bg-hs-canvas px-1.5 py-0.5 text-[11px] font-medium text-hs-muted">
                {job.applicantsNote}
              </span>
            </div>
            <h1 className="mt-1 text-xl font-bold leading-tight tracking-tight text-hs-ink sm:text-2xl">
              {job.title}
            </h1>
            <p className="mt-1 text-xs font-medium text-hs-green">
              {job.matchLabel}
            </p>
          </div>
        </div>

        {/* Action buttons row (Save, Apply, Test My Skills) */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-b border-hs-border pb-5">
          {application ? (
            <div className="inline-flex items-center gap-1.5 rounded-md bg-hs-green-soft px-4 py-2 text-sm font-semibold text-hs-green">
              <CheckCircle2 className="h-4 w-4" />
              Applied (demo) · {formatDateTime(application.submittedAt)}
            </div>
          ) : (
            <button
              type="button"
              onClick={onApply}
              className="inline-flex items-center gap-1.5 rounded-md bg-hs-lime px-5 py-2 text-sm font-bold text-hs-ink ring-1 ring-inset ring-black/15 transition hover:bg-hs-lime-hover"
            >
              Apply
            </button>
          )}

          <button
            type="button"
            onClick={onTestMySkills}
            className="inline-flex items-center gap-1.5 rounded-md bg-hs-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-hs-ink-soft"
          >
            <Code2 className="h-4 w-4" />
            Test My Skills
          </button>

          <button
            type="button"
            onClick={onToggleSave}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-medium transition',
              saved
                ? 'border-hs-ink bg-hs-nav-active text-hs-ink'
                : 'border-hs-border-strong bg-white text-hs-ink hover:bg-hs-canvas'
            )}
            aria-pressed={saved}
          >
            <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>

        {/* Quick facts grid ("At a glance") */}
        <section className="mt-5" aria-label="Role overview">
          <h2 className="text-sm font-bold text-hs-ink">At a glance</h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-md border border-hs-border bg-hs-canvas/60 p-3">
              <DollarSign className="mt-0.5 h-4 w-4 shrink-0 text-hs-slate" />
              <div>
                <p className="text-xs font-semibold text-hs-ink">
                  {job.compensation} ({job.compensationType})
                </p>
                <p className="text-[11px] text-hs-muted">Fictional estimated pay</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-md border border-hs-border bg-hs-canvas/60 p-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-hs-slate" />
              <div>
                <p className="text-xs font-semibold text-hs-ink">
                  {job.location}
                </p>
                <p className="text-[11px] text-hs-muted">{job.workMode}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-md border border-hs-border bg-hs-canvas/60 p-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-hs-slate" />
              <div>
                <p className="text-xs font-semibold text-hs-ink">{job.duration}</p>
                <p className="text-[11px] text-hs-muted">{job.term} Internship</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-md border border-hs-border bg-hs-canvas/60 p-3">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-hs-slate" />
              <div>
                <p className="text-xs font-semibold text-hs-ink">
                  Apply by {job.deadline}
                </p>
                <p className="text-[11px] text-hs-muted">{job.postedAgo}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interview Ready Feature Card (Native official addition!) */}
        <div className="mt-6">
          <InterviewReadyCard
            companyName={company.name}
            challenges={challenges}
            progressByChallenge={progressByChallenge}
            onStartPractice={onStartPractice}
            onStartMock={onStartMock}
          />
        </div>

        {/* Role Description */}
        <section className="mt-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-hs-ink">About the role</h2>
            <p className="mt-2 text-sm leading-relaxed text-hs-slate">
              {job.summary}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-hs-ink">What you’ll do</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-hs-slate">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hs-ink" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-hs-ink">Required technical skills</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {job.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-md border border-hs-border bg-white px-2.5 py-1 text-xs font-medium text-hs-ink"
                >
                  <Check className="h-3 w-3 text-hs-green" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-hs-ink">Preferred qualifications</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-hs-slate">
              {job.preferredQualifications.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hs-border-strong" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="rounded-md bg-hs-canvas px-3 py-2 text-xs text-hs-muted">
            {job.sponsorship}
          </p>
        </section>

        {/* About the Employer */}
        <section className="mt-7 rounded-lg border border-hs-border bg-hs-canvas/50 p-4">
          <div className="flex items-start gap-3">
            <CompanyLogo companyId={job.companyId} size="md" />
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-bold text-hs-ink">About {company.name}</h2>
              <p className="mt-1 text-xs text-hs-slate">{company.tagline}</p>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-hs-muted">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" />
                  {company.size}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  HQ: {company.hq}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5" />
                  {company.industry}
                </span>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-hs-blue hover:underline"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Careers site
                </a>
              </div>
              <p className="mt-2.5 border-t border-hs-border pt-2.5 text-xs text-hs-slate">
                <strong className="font-semibold text-hs-ink">Public interview style note:</strong>{' '}
                {company.interviewStyleNote}
              </p>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
