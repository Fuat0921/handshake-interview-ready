import { Bookmark, CheckCircle2, ArrowRight, Code2 } from 'lucide-react';
import type { ApplicationRecord, JobListing } from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { CompanyLogo } from '../jobs/CompanyLogo';
import { formatDateTime } from '../../utils/formatters';

interface SavedJobsViewProps {
  jobs: JobListing[];
  savedJobIds: string[];
  applications: Record<string, ApplicationRecord>;
  onOpenJob: (jobId: string) => void;
  onToggleSave: (jobId: string) => void;
  onStartPracticeForCompany: (companyId: string) => void;
}

export function SavedJobsView({
  jobs,
  savedJobIds,
  applications,
  onOpenJob,
  onToggleSave,
  onStartPracticeForCompany,
}: SavedJobsViewProps) {
  const savedJobs = jobs.filter((j) => savedJobIds.includes(j.id));
  const appliedJobs = jobs.filter((j) => Boolean(applications[j.id]));

  return (
    <main className="mx-auto max-w-[1000px] space-y-6 px-4 py-6 sm:px-6">
      <div className="border-b border-hs-border pb-4">
        <h1 className="text-xl font-bold tracking-tight text-hs-ink sm:text-2xl">
          Saved Jobs & Simulated Applications
        </h1>
        <p className="mt-1 text-sm text-hs-slate">
          Keep track of roles you want to prepare for and fictional applications you have submitted in this prototype.
        </p>
      </div>

      {/* Saved jobs */}
      <section>
        <h2 className="text-sm font-bold text-hs-ink">
          Saved Internships ({savedJobs.length})
        </h2>
        {savedJobs.length === 0 ? (
          <div className="mt-3 rounded-lg border border-hs-border bg-white p-6 text-center text-sm text-hs-muted">
            No saved internships yet. Click the bookmark icon on any listing to save it here.
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {savedJobs.map((job) => {
              const company = COMPANIES[job.companyId];
              return (
                <div
                  key={job.id}
                  className="flex flex-col gap-3 rounded-lg border border-hs-border bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <CompanyLogo companyId={job.companyId} size="md" />
                    <div>
                      <p className="text-xs font-medium text-hs-slate">{company.name}</p>
                      <h3 className="text-sm font-bold text-hs-ink">{job.title}</h3>
                      <p className="mt-0.5 text-xs text-hs-muted">
                        {job.location} · {job.workMode} · {job.compensation}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(job.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-hs-border px-2.5 py-1.5 text-xs font-medium text-hs-slate hover:bg-hs-canvas"
                    >
                      <Bookmark className="h-3.5 w-3.5 fill-current" />
                      Remove
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartPracticeForCompany(job.companyId)}
                      className="inline-flex items-center gap-1 rounded-md bg-hs-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-hs-ink-soft"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Practice
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenJob(job.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-hs-border-strong bg-white px-3 py-1.5 text-xs font-semibold text-hs-ink hover:bg-hs-canvas"
                    >
                      Open Job
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Simulated applications */}
      <section>
        <h2 className="text-sm font-bold text-hs-ink">
          Simulated Applications ({appliedJobs.length})
        </h2>
        {appliedJobs.length === 0 ? (
          <div className="mt-3 rounded-lg border border-hs-border bg-white p-6 text-center text-sm text-hs-muted">
            No simulated applications yet. You can apply to any internship at any time without completing practice exercises.
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {appliedJobs.map((job) => {
              const app = applications[job.id];
              const company = COMPANIES[job.companyId];
              return (
                <div
                  key={job.id}
                  className="flex flex-col gap-3 rounded-lg border border-hs-border bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <CompanyLogo companyId={job.companyId} size="md" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs font-semibold text-hs-ink">{company.name}</p>
                        <span className="inline-flex items-center gap-1 rounded bg-hs-green-soft px-2 py-0.5 text-[10px] font-semibold text-hs-green">
                          <CheckCircle2 className="h-3 w-3" />
                          Submitted (demo)
                        </span>
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold text-hs-ink">{job.title}</h3>
                      <p className="mt-0.5 text-xs text-hs-muted">
                        {formatDateTime(app.submittedAt)} · Resume: {app.resumeFileName}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenJob(job.id)}
                    className="inline-flex items-center gap-1 self-start rounded-md border border-hs-border-strong px-3 py-1.5 text-xs font-semibold text-hs-ink hover:bg-hs-canvas sm:self-auto"
                  >
                    View Role
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
