import { useState } from 'react';
import { X, Timer, Play, Info } from 'lucide-react';
import type { Difficulty, JobListing } from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { CompanyLogo } from '../jobs/CompanyLogo';
import { cn } from '../../utils/formatters';

interface MockInterviewSetupModalProps {
  jobs: JobListing[];
  defaultCompanyId: string;
  onClose: () => void;
  onStart: (
    companyId: string,
    jobTitle: string,
    difficulty: Difficulty | 'Mixed',
    durationMinutes: 15 | 30 | 45 | 60
  ) => void;
}

const DURATIONS: Array<{ value: 15 | 30 | 45 | 60; label: string; countNote: string }> = [
  { value: 15, label: '15 min', countNote: '1 problem' },
  { value: 30, label: '30 min', countNote: '2 problems' },
  { value: 45, label: '45 min', countNote: '2 problems' },
  { value: 60, label: '60 min', countNote: '3 problems' },
];

export function MockInterviewSetupModal({
  jobs,
  defaultCompanyId,
  onClose,
  onStart,
}: MockInterviewSetupModalProps) {
  const [companyId, setCompanyId] = useState(defaultCompanyId);
  const [difficulty, setDifficulty] = useState<Difficulty | 'Mixed'>('Mixed');
  const [duration, setDuration] = useState<15 | 30 | 45 | 60>(30);

  const selectedJob = jobs.find((j) => j.companyId === companyId) ?? jobs[0];
  const company = COMPANIES[selectedJob.companyId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-setup-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-hs-border bg-white shadow-popover">
        <div className="flex items-start justify-between border-b border-hs-border p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-hs-lime text-hs-ink ring-1 ring-inset ring-black/10">
              <Timer className="h-5 w-5" />
            </div>
            <div>
              <h2 id="mock-setup-title" className="text-base font-bold text-hs-ink">
                Start Mock Interview Simulation
              </h2>
              <p className="text-xs text-hs-slate">
                Timed practice with hidden explanations & scripted follow-up questions
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-hs-muted hover:bg-hs-canvas hover:text-hs-ink"
            aria-label="Close mock interview setup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {/* Company / Role selector */}
          <div>
            <label htmlFor="mock-company" className="block text-xs font-semibold text-hs-ink">
              Company & Role
            </label>
            <div className="mt-1.5 flex items-center gap-2.5">
              <CompanyLogo companyId={selectedJob.companyId} size="sm" />
              <select
                id="mock-company"
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value)}
                className="h-9 flex-1 rounded-md border border-hs-border-strong bg-white px-3 text-xs font-medium text-hs-ink"
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.companyId}>
                    {COMPANIES[job.companyId].name} — {job.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Language */}
          <div>
            <label htmlFor="mock-lang" className="block text-xs font-semibold text-hs-ink">
              Programming language
            </label>
            <select
              id="mock-lang"
              value="python"
              onChange={() => {}}
              className="mt-1.5 h-9 w-full rounded-md border border-hs-border-strong bg-white px-3 text-xs font-medium text-hs-ink"
            >
              <option value="python">Python 3 (Pyodide Web Worker · Live)</option>
              <option value="cpp" disabled>C++ (Planned · Judge0 sandbox)</option>
              <option value="java" disabled>Java (Planned · Judge0 sandbox)</option>
              <option value="javascript" disabled>JavaScript (Planned · Judge0 sandbox)</option>
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <span className="block text-xs font-semibold text-hs-ink">Difficulty focus</span>
            <div className="mt-1.5 grid grid-cols-4 gap-2">
              {(['Mixed', 'Easy', 'Medium', 'Hard'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={cn(
                    'rounded-md border py-2 text-xs font-semibold transition',
                    difficulty === d
                      ? 'border-hs-ink bg-hs-ink text-white'
                      : 'border-hs-border-strong bg-white text-hs-ink hover:bg-hs-canvas'
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <span className="block text-xs font-semibold text-hs-ink">Interview duration</span>
            <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {DURATIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDuration(opt.value)}
                  className={cn(
                    'rounded-md border p-2.5 text-center transition',
                    duration === opt.value
                      ? 'border-hs-ink bg-hs-lime-soft text-hs-ink ring-1 ring-inset ring-hs-ink'
                      : 'border-hs-border-strong bg-white text-hs-ink hover:bg-hs-canvas'
                  )}
                >
                  <span className="block text-xs font-bold">{opt.label}</span>
                  <span className="block text-[10px] text-hs-muted">{opt.countNote}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-md border border-hs-border bg-hs-canvas p-3 text-[11px] text-hs-slate">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hs-blue" />
            <p>
              <strong>Simulated feedback notice:</strong> This mock session uses prepared interviewer follow-up questions for {company.name} so it works without an AI API key. Solution explanations stay hidden until you finish.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-hs-border px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-hs-border-strong px-4 py-2 text-xs font-semibold text-hs-ink hover:bg-hs-canvas"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onStart(selectedJob.companyId, selectedJob.title, difficulty, duration)}
            className="inline-flex items-center gap-1.5 rounded-md bg-hs-ink px-4 py-2 text-xs font-semibold text-white hover:bg-hs-ink-soft"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Begin Simulation
          </button>
        </div>
      </div>
    </div>
  );
}
