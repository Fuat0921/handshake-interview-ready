import { useState } from 'react';
import { X, FileText, Lock, CheckCircle2 } from 'lucide-react';
import type { JobListing } from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { FICTIONAL_STUDENT } from '../../data/student';
import { CompanyLogo } from './CompanyLogo';

interface ApplyModalProps {
  job: JobListing;
  onClose: () => void;
  onSubmit: (resumeFileName: string, note: string) => void;
}

export function ApplyModal({ job, onClose, onSubmit }: ApplyModalProps) {
  const company = COMPANIES[job.companyId];
  const [resume, setResume] = useState('Maya_Lin_CS_Resume_2027_DEMO.pdf');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(resume, note);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-hs-border bg-white shadow-popover">
        <div className="flex items-start justify-between border-b border-hs-border p-5">
          <div className="flex items-start gap-3">
            <CompanyLogo companyId={job.companyId} size="md" />
            <div>
              <h2 id="apply-modal-title" className="text-base font-bold text-hs-ink">
                {submitted ? 'Simulated Application Submitted' : `Apply to ${company.name}`}
              </h2>
              <p className="text-xs text-hs-slate">{job.title}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-hs-muted hover:bg-hs-canvas hover:text-hs-ink"
            aria-label="Close application modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-hs-green-soft text-hs-green">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-bold text-hs-ink">
              You’re all set (Demo simulation)
            </h3>
            <p className="mt-1.5 text-sm text-hs-slate">
              No real application was sent to {company.name}. Your fictional application status is saved locally so you can preview the full Handshake workflow.
            </p>
            <div className="mt-4 rounded-md border border-hs-border bg-hs-canvas p-3 text-left text-xs text-hs-slate">
              <div className="flex items-center gap-1.5 font-semibold text-hs-ink">
                <Lock className="h-3.5 w-3.5 text-hs-green" />
                Practice privacy confirmed
              </div>
              <p className="mt-1">
                Zero Interview Ready scores, attempts, or code submissions were included in this simulated application.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-md bg-hs-ink px-4 py-2 text-sm font-semibold text-white hover:bg-hs-ink-soft"
            >
              Return to Jobs
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            <div className="rounded-md border border-hs-border bg-hs-canvas p-3 text-xs text-hs-slate">
              <p className="font-semibold text-hs-ink">Fictional simulation only</p>
              <p className="mt-0.5">
                This prototype never submits a real application and never requires a passing practice score to apply.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-hs-ink">
                Applicant profile (fictional)
              </label>
              <p className="mt-1 rounded-md border border-hs-border bg-white px-3 py-2 text-xs text-hs-slate">
                {FICTIONAL_STUDENT.name} · {FICTIONAL_STUDENT.major} ({FICTIONAL_STUDENT.gradYear}) · {FICTIONAL_STUDENT.email}
              </p>
            </div>

            <div>
              <label htmlFor="resume-select" className="block text-xs font-semibold text-hs-ink">
                Resume (fictional)
              </label>
              <div className="mt-1 flex items-center gap-2 rounded-md border border-hs-border-strong bg-white px-3 py-2">
                <FileText className="h-4 w-4 text-hs-slate" />
                <select
                  id="resume-select"
                  value={resume}
                  onChange={(e) => setResume(e.target.value)}
                  className="w-full bg-transparent text-xs text-hs-ink focus:outline-none"
                >
                  <option value="Maya_Lin_CS_Resume_2027_DEMO.pdf">
                    Maya_Lin_CS_Resume_2027_DEMO.pdf
                  </option>
                  <option value="Maya_Lin_Systems_Resume_DEMO.pdf">
                    Maya_Lin_Systems_Resume_DEMO.pdf
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="app-note" className="block text-xs font-semibold text-hs-ink">
                Optional note to recruiter (demo only)
              </label>
              <textarea
                id="app-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Share a quick note about your interest in the team..."
                className="mt-1 w-full rounded-md border border-hs-border-strong px-3 py-2 text-xs text-hs-ink placeholder:text-hs-muted"
              />
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-hs-muted">
              <Lock className="h-3.5 w-3.5 text-hs-green" />
              Interview Ready practice results are private and excluded from applications.
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-hs-border-strong px-4 py-2 text-xs font-semibold text-hs-ink hover:bg-hs-canvas"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-hs-lime px-5 py-2 text-xs font-bold text-hs-ink ring-1 ring-inset ring-black/15 hover:bg-hs-lime-hover"
              >
                Submit Simulated Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
