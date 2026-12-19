import { useState } from 'react';
import { MessageSquare, ArrowLeft, CheckCircle2, Info } from 'lucide-react';
import type { CodingChallenge } from '../../types';

interface MockInterviewFollowUpProps {
  challenge: CodingChallenge;
  responses: Record<string, string>;
  onSaveResponse: (questionId: string, text: string) => void;
  onClose: () => void;
}

export function MockInterviewFollowUp({
  challenge,
  responses,
  onSaveResponse,
  onClose,
}: MockInterviewFollowUpProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex shrink-0 items-center justify-between border-b border-hs-border px-4 py-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-hs-ink" />
          <h2 className="text-sm font-bold text-hs-ink">
            Interviewer Follow-Up Questions
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1 rounded border border-hs-border px-2 py-1 text-xs font-medium text-hs-slate hover:bg-hs-canvas"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to Problem
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        <div className="flex items-start gap-2 rounded-md border border-hs-border bg-hs-canvas p-3 text-[11px] text-hs-slate">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hs-blue" />
          <p>
            <strong>Simulated feedback:</strong> These prompts and sample points are scripted locally so mock interviews work without an AI API key. Practice articulating your reasoning out loud before viewing guidance.
          </p>
        </div>

        {challenge.followUpQuestions.map((fq, idx) => {
          const val = responses[fq.id] ?? '';
          const matchedKeywords = fq.keywords.filter((kw) =>
            val.toLowerCase().includes(kw.toLowerCase())
          );
          const isRevealed = Boolean(revealed[fq.id]);

          return (
            <div key={fq.id} className="rounded-md border border-hs-border bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-hs-muted">
                Question {idx + 1}
              </p>
              <p className="mt-1 text-sm font-semibold text-hs-ink">
                “{fq.question}”
              </p>
              <textarea
                value={val}
                onChange={(e) => onSaveResponse(fq.id, e.target.value)}
                rows={3}
                placeholder="Type your talking points here (auto-saved locally)..."
                className="mt-2.5 w-full rounded-md border border-hs-border-strong p-2.5 text-xs text-hs-ink placeholder:text-hs-muted"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setRevealed((prev) => ({ ...prev, [fq.id]: !prev[fq.id] }))
                  }
                  className="text-xs font-semibold text-hs-blue hover:underline"
                >
                  {isRevealed ? 'Hide scripted guidance' : 'Check scripted guidance'}
                </button>
                {val.trim().length > 0 && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-hs-green">
                    <CheckCircle2 className="h-3 w-3" />
                    Response saved
                  </span>
                )}
              </div>

              {isRevealed && (
                <div className="mt-3 rounded-md border border-hs-border bg-hs-canvas p-3 text-xs text-hs-slate">
                  <p className="font-semibold text-hs-ink">
                    Simulated interviewer rubric notes:
                  </p>
                  <p className="mt-1 leading-relaxed">{fq.sampleGuidance}</p>
                  {val.trim().length > 0 && (
                    <p className="mt-2 border-t border-hs-border pt-2 text-[11px]">
                      Keyword coverage check (scripted):{' '}
                      <strong className="text-hs-ink">
                        {matchedKeywords.length}/{fq.keywords.length}
                      </strong>
                      {matchedKeywords.length > 0 && ` (${matchedKeywords.join(', ')})`}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
