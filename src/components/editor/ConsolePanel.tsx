import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Terminal,
  Clock,
  Lock,
  Loader2,
} from 'lucide-react';
import type { ExecutionResult } from '../../types';
import { cn } from '../../utils/formatters';

interface ConsolePanelProps {
  executionResult: ExecutionResult | null;
  isRunning: boolean;
  runtimeMessage: string;
}

export function ConsolePanel({
  executionResult,
  isRunning,
  runtimeMessage,
}: ConsolePanelProps) {
  const [activeTab, setActiveTab] = useState<'tests' | 'stdout'>('tests');
  const [selectedTestIdx, setSelectedTestIdx] = useState(0);

  if (isRunning) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-4 text-center">
        <Loader2 className="h-5 w-5 animate-spin text-hs-ink" />
        <p className="mt-2 text-xs font-semibold text-hs-ink">
          Executing Python in isolated Web Worker...
        </p>
        <p className="mt-0.5 text-[11px] text-hs-muted">{runtimeMessage}</p>
      </div>
    );
  }

  if (!executionResult) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-white p-4 text-center text-xs text-hs-muted">
        <Terminal className="h-5 w-5 text-hs-border-strong" />
        <p className="mt-2 font-medium text-hs-slate">
          Click <strong className="text-hs-ink">Run Code</strong> to test visible examples, or{' '}
          <strong className="text-hs-ink">Submit Solution</strong> to evaluate all visible & hidden tests.
        </p>
        <p className="mt-1 text-[11px]">
          Real Python 3 execution runs locally inside a sandboxed Pyodide Web Worker.
        </p>
      </div>
    );
  }

  const visibleResults = executionResult.results;
  const currentTest = visibleResults[Math.min(selectedTestIdx, Math.max(0, visibleResults.length - 1))];
  const allPassed =
    executionResult.status === 'ok' &&
    executionResult.totalCount > 0 &&
    executionResult.passedCount === executionResult.totalCount;

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Header tabs & summary */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-hs-border bg-hs-canvas px-3 py-1.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('tests')}
            className={cn(
              'rounded px-2.5 py-1 text-xs font-semibold transition',
              activeTab === 'tests'
                ? 'bg-white text-hs-ink shadow-card'
                : 'text-hs-muted hover:text-hs-ink'
            )}
          >
            Test Results
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('stdout')}
            className={cn(
              'rounded px-2.5 py-1 text-xs font-semibold transition',
              activeTab === 'stdout'
                ? 'bg-white text-hs-ink shadow-card'
                : 'text-hs-muted hover:text-hs-ink'
            )}
          >
            Console Output
            {executionResult.stdout && (
              <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-hs-blue" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          {executionResult.status === 'ok' ? (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold',
                allPassed
                  ? 'bg-hs-green-soft text-hs-green'
                  : 'bg-hs-red-soft text-hs-red'
              )}
            >
              {allPassed ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <XCircle className="h-3.5 w-3.5" />
              )}
              {executionResult.passedCount}/{executionResult.totalCount} tests passed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded bg-hs-red-soft px-2 py-0.5 font-semibold text-hs-red">
              <AlertTriangle className="h-3.5 w-3.5" />
              {executionResult.status.replace('_', ' ')}
            </span>
          )}
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-hs-muted">
            <Clock className="h-3 w-3" />
            {executionResult.totalRuntimeMs.toFixed(1)} ms
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {executionResult.status !== 'ok' && (
          <div className="space-y-2.5">
            <pre className="overflow-x-auto rounded-md border border-hs-red/30 bg-hs-red-soft p-3 font-mono text-xs text-hs-red whitespace-pre-wrap">
              {executionResult.errorMessage}
            </pre>
            {executionResult.friendlyHint && (
              <div className="rounded-md border border-hs-border bg-hs-canvas p-3 text-xs text-hs-ink">
                <strong className="font-semibold">Helpful hint: </strong>
                <span className="text-hs-slate">{executionResult.friendlyHint}</span>
              </div>
            )}
          </div>
        )}

        {executionResult.status === 'ok' && activeTab === 'tests' && visibleResults.length > 0 && (
          <div className="space-y-3">
            {/* Case pills */}
            <div className="flex flex-wrap gap-1.5">
              {visibleResults.map((res, idx) => (
                <button
                  key={res.testId}
                  type="button"
                  onClick={() => setSelectedTestIdx(idx)}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition',
                    selectedTestIdx === idx
                      ? 'border-hs-ink bg-hs-nav-active text-hs-ink'
                      : 'border-hs-border bg-white text-hs-slate hover:bg-hs-canvas'
                  )}
                >
                  {res.passed ? (
                    <CheckCircle2 className="h-3 w-3 text-hs-green" />
                  ) : (
                    <XCircle className="h-3 w-3 text-hs-red" />
                  )}
                  {res.isHidden ? (
                    <span className="inline-flex items-center gap-0.5">
                      <Lock className="h-2.5 w-2.5" />
                      Hidden {idx + 1}
                    </span>
                  ) : (
                    `Case ${idx + 1}`
                  )}
                </button>
              ))}
            </div>

            {/* Selected test detail */}
            {currentTest && (
              <div className="rounded-md border border-hs-border bg-hs-canvas p-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-hs-ink">
                    {currentTest.isHidden ? 'Hidden evaluation test' : currentTest.label}
                    {currentTest.isBoundary && (
                      <span className="ml-2 rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-hs-slate border border-hs-border">
                        Boundary case
                      </span>
                    )}
                  </p>
                  <span className="font-mono text-[11px] text-hs-muted">
                    {currentTest.runtimeMs.toFixed(2)} ms
                  </span>
                </div>

                {currentTest.isHidden ? (
                  <p className="mt-2 text-hs-slate">
                    Status:{' '}
                    <strong className={currentTest.passed ? 'text-hs-green' : 'text-hs-red'}>
                      {currentTest.passed ? 'Passed' : 'Failed'}
                    </strong>
                    {currentTest.error ? ` — ${currentTest.error}` : ''}
                  </p>
                ) : (
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                    <div className="rounded border border-hs-border bg-white p-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-hs-muted">
                        Input
                      </p>
                      <code className="mt-1 block break-all font-mono text-[11px] text-hs-ink">
                        {currentTest.inputDisplay}
                      </code>
                    </div>
                    <div className="rounded border border-hs-border bg-white p-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-hs-muted">
                        Expected
                      </p>
                      <code className="mt-1 block break-all font-mono text-[11px] text-hs-green">
                        {currentTest.expectedDisplay}
                      </code>
                    </div>
                    <div className="rounded border border-hs-border bg-white p-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-hs-muted">
                        Actual
                      </p>
                      <code
                        className={cn(
                          'mt-1 block break-all font-mono text-[11px]',
                          currentTest.passed ? 'text-hs-green' : 'text-hs-red'
                        )}
                      >
                        {currentTest.error ? currentTest.error : currentTest.actualDisplay}
                      </code>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'stdout' && (
          <pre className="min-h-[80px] rounded-md border border-hs-border bg-hs-canvas p-3 font-mono text-xs text-hs-ink whitespace-pre-wrap">
            {executionResult.stdout || '(No stdout printed. Use print(...) in your Python code to debug.)'}
          </pre>
        )}
      </div>
    </div>
  );
}
