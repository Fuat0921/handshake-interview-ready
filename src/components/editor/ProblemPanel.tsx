import { useState } from 'react';
import {
  Lightbulb,
  ExternalLink,
  BookOpen,
  Code,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Eye,
  ShieldAlert,
  Sparkles,
  Info,
} from 'lucide-react';
import type { ChallengeProgress, CodingChallenge } from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { cn } from '../../utils/formatters';

interface ProblemPanelProps {
  challenge: CodingChallenge;
  progress?: ChallengeProgress;
  isMockMode: boolean;
  onRevealHint: (index: number) => void;
  onToggleSaveForLater: () => void;
}

const DIFF_BADGE: Record<CodingChallenge['difficulty'], string> = {
  Easy: 'bg-hs-green-soft text-hs-green',
  Medium: 'bg-hs-amber-soft text-hs-amber',
  Hard: 'bg-hs-red-soft text-hs-red',
};

const HINT_LABELS = [
  'Hint 1 · General direction',
  'Hint 2 · Data structure',
  'Hint 3 · Algorithm outline',
];

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded bg-hs-nav-active px-1 py-0.5 font-mono text-[12px] text-hs-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-hs-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function ProblemPanel({
  challenge,
  progress,
  isMockMode,
  onRevealHint,
  onToggleSaveForLater,
}: ProblemPanelProps) {
  const [tab, setTab] = useState<'problem' | 'hints' | 'solution' | 'source'>('problem');
  const [simpleMode, setSimpleMode] = useState(false);
  const [openHintIdx, setOpenHintIdx] = useState<number>(progress?.hintsUsed ?? 0);

  const company = COMPANIES[challenge.companyId];
  const canViewSolution =
    !isMockMode && ((progress?.attempts ?? 0) > 0 || Boolean(progress?.usedExampleSolution));
  const hintsUnlocked = progress?.hintsUsed ?? 0;

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Sub-navigation tabs */}
      <div
        className="flex shrink-0 items-center justify-between border-b border-hs-border px-3"
        role="tablist"
        aria-label="Problem details tabs"
      >
        <div className="flex items-center gap-0.5 overflow-x-auto">
          {[
            { id: 'problem', label: 'Description', icon: BookOpen },
            { id: 'hints', label: `Hints (${hintsUnlocked}/3)`, icon: Lightbulb },
            { id: 'solution', label: 'Explanation', icon: Code, hidden: isMockMode },
            { id: 'source', label: 'Source', icon: Info },
          ]
            .filter((t) => !t.hidden)
            .map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.id as typeof tab)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold transition',
                    active
                      ? 'border-hs-ink text-hs-ink'
                      : 'border-transparent text-hs-muted hover:text-hs-ink'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
        </div>

        <button
          type="button"
          onClick={onToggleSaveForLater}
          className={cn(
            'ml-2 inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition',
            progress?.savedForLater
              ? 'bg-hs-nav-active text-hs-ink'
              : 'text-hs-muted hover:bg-hs-canvas hover:text-hs-ink'
          )}
          title="Save challenge for later review"
        >
          <Bookmark className={cn('h-3.5 w-3.5', progress?.savedForLater && 'fill-current')} />
          <span className="hidden sm:inline">
            {progress?.savedForLater ? 'Saved' : 'Save'}
          </span>
        </button>
      </div>

      {/* Scrollable panel body */}
      <div className="flex-1 overflow-y-auto p-5">
        {tab === 'problem' && (
          <div className="space-y-5">
            {/* Title + meta */}
            <div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-hs-muted">
                <span className="font-semibold text-hs-ink">{company?.name}</span>
                <span>·</span>
                <span>{challenge.sourceMetadata.position}</span>
              </div>
              <h2 className="mt-1 text-lg font-bold leading-snug text-hs-ink">
                {challenge.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className={cn('rounded px-2 py-0.5 text-[11px] font-semibold', DIFF_BADGE[challenge.difficulty])}>
                  {challenge.difficulty}
                </span>
                {challenge.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded border border-hs-border bg-hs-canvas px-2 py-0.5 text-[11px] font-medium text-hs-slate"
                  >
                    {topic}
                  </span>
                ))}
                <span className="rounded bg-hs-blue-soft px-2 py-0.5 text-[11px] font-medium text-hs-blue">
                  {challenge.sourceCategory}
                </span>
                {progress?.usedExampleSolution && (
                  <span className="rounded bg-hs-amber-soft px-2 py-0.5 text-[11px] font-semibold text-hs-amber">
                    Assisted solution loaded
                  </span>
                )}
              </div>
            </div>

            {/* Beginner-friendly toggle */}
            <div className="flex items-center justify-between rounded-md border border-hs-border bg-hs-canvas px-3 py-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-hs-ink">
                <Sparkles className="h-3.5 w-3.5 text-hs-slate" />
                <span>Simple English explanation</span>
              </div>
              <button
                type="button"
                onClick={() => setSimpleMode((s) => !s)}
                className={cn(
                  'rounded px-2.5 py-1 text-[11px] font-semibold transition',
                  simpleMode
                    ? 'bg-hs-ink text-white'
                    : 'border border-hs-border-strong bg-white text-hs-ink hover:bg-hs-nav-active'
                )}
                aria-pressed={simpleMode}
              >
                {simpleMode ? 'Hide' : 'Show'}
              </button>
            </div>

            {simpleMode && (
              <div className="rounded-md border border-hs-border-strong bg-hs-lime-soft/60 p-3.5 text-xs leading-relaxed text-hs-ink">
                <p className="font-bold">Plain-English summary</p>
                <p className="mt-1">{challenge.simpleExplanation}</p>
              </div>
            )}

            {/* Description */}
            <div className="space-y-2.5 text-sm leading-relaxed text-hs-slate">
              {challenge.description.split('\n\n').map((para, idx) => (
                <p key={idx}>{renderInlineCode(para)}</p>
              ))}
            </div>

            {/* Examples */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wide text-hs-muted">
                Examples
              </h3>
              {challenge.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-md border border-hs-border bg-hs-canvas p-3 font-mono text-xs"
                >
                  <div className="text-hs-slate">
                    <span className="font-sans font-semibold text-hs-ink">Input: </span>
                    {ex.input}
                  </div>
                  <div className="mt-1 text-hs-ink">
                    <span className="font-sans font-semibold">Output: </span>
                    {ex.output}
                  </div>
                  {ex.explanation && (
                    <div className="mt-1.5 font-sans text-[11px] text-hs-muted">
                      <strong className="text-hs-slate">Explanation:</strong> {ex.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Constraints */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wide text-hs-muted">
                Constraints
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-hs-slate">
                {challenge.constraints.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-hs-ink" />
                    <code className="font-mono text-[11px] text-hs-ink">{c}</code>
                  </li>
                ))}
              </ul>
            </div>

            {/* Browser-delivered hidden test disclosure */}
            <div className="rounded-md border border-hs-border bg-hs-canvas/70 p-3 text-[11px] text-hs-muted">
              <p className="font-semibold text-hs-slate">
                Test suite: {challenge.visibleTests.length} visible + {challenge.hiddenTests.length} hidden evaluation tests
              </p>
              <p className="mt-0.5">
                Prototype note: Tests execute locally inside an isolated Pyodide Web Worker, so hidden test definitions are inspectable via browser DevTools. A production deployment would execute hidden tests server-side.
              </p>
            </div>
          </div>
        )}

        {tab === 'hints' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-bold text-hs-ink">Progressive Hints</h2>
              <p className="mt-1 text-xs text-hs-slate">
                Reveal one step at a time. Opening hints is tracked honestly in your personal performance report.
              </p>
            </div>

            {challenge.hints.map((hint, idx) => {
              const unlocked = idx < openHintIdx;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-md border border-hs-border bg-white"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!unlocked) {
                        setOpenHintIdx(idx + 1);
                        onRevealHint(idx);
                      } else {
                        setOpenHintIdx(idx);
                      }
                    }}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-hs-ink hover:bg-hs-canvas"
                  >
                    <span className="flex items-center gap-2">
                      <Lightbulb
                        className={cn(
                          'h-3.5 w-3.5',
                          unlocked ? 'text-hs-amber' : 'text-hs-muted'
                        )}
                      />
                      {HINT_LABELS[idx]}
                    </span>
                    {unlocked ? (
                      <ChevronUp className="h-3.5 w-3.5 text-hs-muted" />
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-hs-blue">
                        <Eye className="h-3 w-3" />
                        Reveal
                        <ChevronDown className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                  {unlocked && (
                    <div className="border-t border-hs-border bg-hs-canvas px-4 py-3 text-xs leading-relaxed text-hs-slate">
                      {renderInlineCode(hint)}
                    </div>
                  )}
                </div>
              );
            })}

            {!isMockMode && (
              <div className="rounded-md border border-hs-border bg-hs-canvas p-4">
                <h3 className="text-xs font-bold text-hs-ink">Example walkthrough</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-hs-slate">
                  {renderInlineCode(challenge.exampleWalkthrough)}
                </p>
              </div>
            )}
          </div>
        )}

        {tab === 'solution' && !isMockMode && (
          <div className="space-y-4">
            {!canViewSolution ? (
              <div className="rounded-md border border-hs-border bg-hs-canvas p-5 text-center">
                <ShieldAlert className="mx-auto h-6 w-6 text-hs-muted" />
                <h3 className="mt-2 text-sm font-bold text-hs-ink">
                  Submit an attempt first
                </h3>
                <p className="mt-1 text-xs text-hs-slate">
                  To encourage genuine problem-solving, the full solution explanation unlocks after you click <strong>Submit Solution</strong> at least once (or load the demo example).
                </p>
              </div>
            ) : (
              <>
                <div>
                  <h2 className="text-sm font-bold text-hs-ink">Approach & Explanation</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-hs-slate">
                    {renderInlineCode(challenge.explanation)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-md border border-hs-border bg-hs-canvas p-3">
                    <p className="text-[11px] font-medium text-hs-muted">Time complexity</p>
                    <p className="mt-0.5 font-mono text-xs font-bold text-hs-ink">
                      {challenge.timeComplexity}
                    </p>
                  </div>
                  <div className="rounded-md border border-hs-border bg-hs-canvas p-3">
                    <p className="text-[11px] font-medium text-hs-muted">Space complexity</p>
                    <p className="mt-0.5 font-mono text-xs font-bold text-hs-ink">
                      {challenge.spaceComplexity}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-hs-muted">
                    Example walkthrough
                  </h3>
                  <p className="mt-1.5 rounded-md border border-hs-border bg-hs-canvas p-3 text-xs leading-relaxed text-hs-slate">
                    {renderInlineCode(challenge.exampleWalkthrough)}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-hs-muted">
                    Reference Python implementation
                  </h3>
                  <pre className="mt-1.5 overflow-x-auto rounded-md border border-hs-border bg-[#1E1E1E] p-3 font-mono text-[11px] leading-relaxed text-[#E5E7EB]">
                    <code>{challenge.referenceSolution}</code>
                  </pre>
                </div>
              </>
            )}
          </div>
        )}

        {tab === 'source' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-bold text-hs-ink">Research & Provenance</h2>
              <p className="mt-1 text-xs text-hs-slate">
                Interview Ready never guarantees a question will appear and never fabricates frequency statistics.
              </p>
            </div>

            <dl className="divide-y divide-hs-border rounded-md border border-hs-border text-xs">
              <div className="flex justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-hs-muted">Category</dt>
                <dd className="text-right font-semibold text-hs-ink">
                  {challenge.sourceCategory}
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-hs-muted">Company</dt>
                <dd className="text-right font-medium text-hs-ink">
                  {challenge.sourceMetadata.company}
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-hs-muted">Position</dt>
                <dd className="text-right font-medium text-hs-ink">
                  {challenge.sourceMetadata.position}
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-hs-muted">Interview year</dt>
                <dd className="text-right font-medium text-hs-ink">
                  {challenge.sourceMetadata.interviewYear}
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-hs-muted">Region</dt>
                <dd className="text-right font-medium text-hs-ink">
                  {challenge.sourceMetadata.region}
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-hs-muted">Direct vs. similar</dt>
                <dd className="text-right font-medium text-hs-ink">
                  {challenge.sourceMetadata.directOrSimilar}
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-3.5 py-2.5">
                <dt className="text-hs-muted">Date researched</dt>
                <dd className="text-right font-medium text-hs-ink">
                  {challenge.sourceMetadata.dateResearched}
                </dd>
              </div>
            </dl>

            <div className="rounded-md border border-hs-border bg-hs-canvas p-3.5 text-xs">
              <p className="font-semibold text-hs-ink">Why this problem was recommended</p>
              <p className="mt-1 leading-relaxed text-hs-slate">
                {challenge.sourceMetadata.recommendationReason}
              </p>
            </div>

            <a
              href={challenge.sourceMetadata.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-md border border-hs-border-strong bg-white px-3.5 py-2.5 text-xs font-semibold text-hs-blue transition hover:bg-hs-canvas"
            >
              <span className="truncate">{challenge.sourceMetadata.sourceLabel}</span>
              <ExternalLink className="ml-2 h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
