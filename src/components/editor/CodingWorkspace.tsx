import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  Timer,
  CheckCircle2,
  BarChart3,
  MessageSquare,
} from 'lucide-react';
import type {
  ChallengeProgress,
  CodingChallenge,
  ExecutionResult,
  MockInterviewSession,
} from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { pyodideRunner } from '../../services/codeRunner/pyodideRunner';
import { ProblemPanel } from './ProblemPanel';
import { EditorPanel } from './EditorPanel';
import { ConsolePanel } from './ConsolePanel';
import { MockInterviewFollowUp } from '../interview/MockInterviewFollowUp';
import { cn, formatDuration } from '../../utils/formatters';

interface CodingWorkspaceProps {
  challenge: CodingChallenge;
  companyChallenges: CodingChallenge[];
  progress?: ChallengeProgress;
  editorTheme: 'vs-light' | 'vs-dark';
  editorFontSize: number;
  mockSession: MockInterviewSession | null;
  onSelectChallenge: (challenge: CodingChallenge) => void;
  onBackToJob: () => void;
  onCodeChange: (code: string) => void;
  onToggleTheme: () => void;
  onChangeFontSize: (size: number) => void;
  onRevealHint: (hintIndex: number) => void;
  onToggleSaveForLater: () => void;
  onLoadExampleSolution: () => void;
  onAddTimeSpent: (seconds: number) => void;
  onRecordExecution: (
    code: string,
    result: ExecutionResult,
    options: { isSubmission: boolean; mode: 'practice' | 'mock'; timeSpentSeconds: number }
  ) => void;
  onOpenReport: () => void;
  onSessionComplete: () => void;
  onSaveFollowUp: (challengeId: string, questionId: string, text: string) => void;
  onFinishMock: () => void;
  onChangeMockIndex: (idx: number) => void;
}

export function CodingWorkspace({
  challenge,
  companyChallenges,
  progress,
  editorTheme,
  editorFontSize,
  mockSession,
  onSelectChallenge,
  onBackToJob,
  onCodeChange,
  onToggleTheme,
  onChangeFontSize,
  onRevealHint,
  onToggleSaveForLater,
  onLoadExampleSolution,
  onAddTimeSpent,
  onRecordExecution,
  onOpenReport,
  onSessionComplete,
  onSaveFollowUp,
  onFinishMock,
  onChangeMockIndex,
}: CodingWorkspaceProps) {
  const isMockMode = Boolean(mockSession && !mockSession.completed && mockSession.challengeIds.includes(challenge.id));
  const company = COMPANIES[challenge.companyId];

  const [code, setCode] = useState<string>(progress?.savedCode ?? challenge.starterCode);
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [runtimeStatus, setRuntimeStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [runtimeMessage, setRuntimeMessage] = useState('Worker idle');
  const [practiceTimerOn, setPracticeTimerOn] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [mockRemaining, setMockRemaining] = useState<number>(0);
  const [showFollowUps, setShowFollowUps] = useState(false);
  const [mobilePane, setMobilePane] = useState<'problem' | 'editor'>('problem');

  // Resizable panel state (desktop)
  const [leftPct, setLeftPct] = useState(42);
  const [consoleHeightPct, setConsoleHeightPct] = useState(34);
  const containerRef = useRef<HTMLDivElement>(null);
  const rightPaneRef = useRef<HTMLDivElement>(null);
  const [draggingX, setDraggingX] = useState(false);
  const [draggingY, setDraggingY] = useState(false);
  const pendingTimeRef = useRef(0);

  // Sync code when switching challenge
  useEffect(() => {
    setCode(progress?.savedCode ?? challenge.starterCode);
    setExecutionResult(null);
    setElapsedSeconds(0);
    setShowFollowUps(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.id]);

  // Subscribe to Pyodide worker runtime status
  useEffect(() => {
    return pyodideRunner.subscribeStatus((status, message) => {
      setRuntimeStatus(status);
      setRuntimeMessage(message);
    });
  }, []);

  // Practice elapsed timer & time tracking
  useEffect(() => {
    const id = window.setInterval(() => {
      pendingTimeRef.current += 1;
      if (practiceTimerOn && !isMockMode) {
        setElapsedSeconds((s) => s + 1);
      }
      if (isMockMode && mockSession) {
        const rem = Math.max(0, Math.floor((mockSession.endsAt - Date.now()) / 1000));
        setMockRemaining(rem);
      }
      if (pendingTimeRef.current >= 10) {
        onAddTimeSpent(pendingTimeRef.current);
        pendingTimeRef.current = 0;
      }
    }, 1000);

    return () => {
      window.clearInterval(id);
      if (pendingTimeRef.current > 0) {
        onAddTimeSpent(pendingTimeRef.current);
        pendingTimeRef.current = 0;
      }
    };
  }, [practiceTimerOn, isMockMode, mockSession, onAddTimeSpent]);

  // Initialize mock remaining immediately
  useEffect(() => {
    if (isMockMode && mockSession) {
      setMockRemaining(Math.max(0, Math.floor((mockSession.endsAt - Date.now()) / 1000)));
    }
  }, [isMockMode, mockSession]);

  // Drag handlers for horizontal & vertical split panes
  useEffect(() => {
    if (!draggingX && !draggingY) return;

    const onMove = (e: PointerEvent) => {
      if (draggingX && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / rect.width) * 100;
        setLeftPct(Math.min(62, Math.max(26, pct)));
      }
      if (draggingY && rightPaneRef.current) {
        const rect = rightPaneRef.current.getBoundingClientRect();
        const pct = ((rect.bottom - e.clientY) / rect.height) * 100;
        setConsoleHeightPct(Math.min(60, Math.max(18, pct)));
      }
    };

    const onUp = () => {
      setDraggingX(false);
      setDraggingY(false);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [draggingX, draggingY]);

  const handleCodeEdit = (next: string) => {
    setCode(next);
    onCodeChange(next);
  };

  const handleRun = async (isSubmission: boolean) => {
    if (isRunning) return;
    setIsRunning(true);
    setMobilePane('editor');
    const result = await pyodideRunner.executeChallenge(challenge, code, isSubmission);
    setIsRunning(false);
    setExecutionResult(result);

    onRecordExecution(code, result, {
      isSubmission,
      mode: isMockMode ? 'mock' : 'practice',
      timeSpentSeconds: elapsedSeconds,
    });

    if (
      isSubmission &&
      !isMockMode &&
      result.status === 'ok' &&
      result.totalCount > 0 &&
      result.passedCount === result.totalCount
    ) {
      onSessionComplete();
    }
  };

  const handleLoadExample = () => {
    setCode(challenge.referenceSolution);
    onLoadExampleSolution();
  };

  const handleReset = () => {
    setCode(challenge.starterCode);
    onCodeChange(challenge.starterCode);
    setExecutionResult(null);
  };

  const currentIdx = companyChallenges.findIndex((c) => c.id === challenge.id);
  const prevChallenge = currentIdx > 0 ? companyChallenges[currentIdx - 1] : null;
  const nextChallenge =
    currentIdx >= 0 && currentIdx < companyChallenges.length - 1
      ? companyChallenges[currentIdx + 1]
      : null;

  return (
    <div className="flex h-[calc(100vh-89px)] min-h-[560px] flex-col bg-hs-canvas">
      {/* Workspace Header Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-hs-border bg-white px-3 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onBackToJob}
            className="inline-flex items-center gap-1 rounded-md border border-hs-border px-2.5 py-1.5 text-xs font-medium text-hs-ink hover:bg-hs-canvas"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to {company?.name} Job</span>
            <span className="sm:hidden">Back</span>
          </button>

          <div className="hidden h-5 w-px bg-hs-border sm:block" />

          {isMockMode && mockSession ? (
            <div className="flex items-center gap-2">
              <span className="rounded bg-hs-lime px-2 py-0.5 text-[11px] font-bold uppercase text-hs-ink">
                Mock Interview
              </span>
              <span className="text-xs font-semibold text-hs-ink">
                Q{mockSession.currentIndex + 1}/{mockSession.challengeIds.length}
              </span>
              {mockSession.challengeIds.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={mockSession.currentIndex === 0}
                    onClick={() => onChangeMockIndex(mockSession.currentIndex - 1)}
                    className="rounded border border-hs-border p-1 disabled:opacity-40"
                    aria-label="Previous mock question"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={mockSession.currentIndex >= mockSession.challengeIds.length - 1}
                    onClick={() => onChangeMockIndex(mockSession.currentIndex + 1)}
                    className="rounded border border-hs-border p-1 disabled:opacity-40"
                    aria-label="Next mock question"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={!prevChallenge}
                onClick={() => prevChallenge && onSelectChallenge(prevChallenge)}
                className="rounded border border-hs-border p-1 text-hs-slate hover:bg-hs-canvas disabled:opacity-40"
                aria-label="Previous challenge"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="px-1.5 text-xs font-medium text-hs-slate">
                {company?.name} {currentIdx + 1}/{companyChallenges.length}
              </span>
              <button
                type="button"
                disabled={!nextChallenge}
                onClick={() => nextChallenge && onSelectChallenge(nextChallenge)}
                className="rounded border border-hs-border p-1 text-hs-slate hover:bg-hs-canvas disabled:opacity-40"
                aria-label="Next challenge"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Right Controls: Timer, Follow-ups, Report */}
        <div className="flex items-center gap-2">
          {isMockMode ? (
            <>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-bold',
                  mockRemaining <= 120
                    ? 'border-hs-red bg-hs-red-soft text-hs-red'
                    : 'border-hs-border-strong bg-hs-canvas text-hs-ink'
                )}
              >
                <Timer className="h-3.5 w-3.5" />
                {formatDuration(mockRemaining)}
              </span>
              <button
                type="button"
                onClick={() => setShowFollowUps((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition',
                  showFollowUps
                    ? 'border-hs-ink bg-hs-ink text-white'
                    : 'border-hs-border-strong bg-white text-hs-ink hover:bg-hs-canvas'
                )}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Interviewer Questions</span>
              </button>
              <button
                type="button"
                onClick={onFinishMock}
                className="inline-flex items-center gap-1 rounded-md bg-hs-ink px-3 py-1 text-xs font-semibold text-white hover:bg-hs-ink-soft"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Finish Mock
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setPracticeTimerOn((t) => !t)}
                className="inline-flex items-center gap-1.5 rounded-md border border-hs-border bg-hs-canvas px-2.5 py-1 font-mono text-xs text-hs-slate hover:text-hs-ink"
                title="Toggle optional practice timer"
              >
                <Clock className="h-3.5 w-3.5" />
                {practiceTimerOn ? formatDuration(elapsedSeconds) : 'Timer off'}
              </button>
              <button
                type="button"
                onClick={onOpenReport}
                className="inline-flex items-center gap-1 rounded-md border border-hs-border-strong bg-white px-2.5 py-1 text-xs font-semibold text-hs-ink hover:bg-hs-canvas"
              >
                <BarChart3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Report</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Problem / Editor switcher */}
      <div className="flex shrink-0 border-b border-hs-border bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePane('problem')}
          className={cn(
            'flex-1 py-2 text-xs font-semibold border-b-2',
            mobilePane === 'problem' ? 'border-hs-ink text-hs-ink' : 'border-transparent text-hs-muted'
          )}
        >
          Problem
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('editor')}
          className={cn(
            'flex-1 py-2 text-xs font-semibold border-b-2',
            mobilePane === 'editor' ? 'border-hs-ink text-hs-ink' : 'border-transparent text-hs-muted'
          )}
        >
          Code & Tests
        </button>
      </div>

      {/* Main Split Workspace */}
      <div ref={containerRef} className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Left: Problem panel */}
        <div
          className={cn(
            'h-full overflow-hidden border-r border-hs-border',
            mobilePane === 'problem' ? 'w-full lg:w-auto' : 'hidden lg:block'
          )}
          style={{ flexBasis: `${leftPct}%`, flexShrink: 0 }}
        >
          {showFollowUps && isMockMode && mockSession ? (
            <MockInterviewFollowUp
              challenge={challenge}
              responses={mockSession.followUpResponses[challenge.id] ?? {}}
              onSaveResponse={(qid, text) => onSaveFollowUp(challenge.id, qid, text)}
              onClose={() => setShowFollowUps(false)}
            />
          ) : (
            <ProblemPanel
              challenge={challenge}
              progress={progress}
              isMockMode={isMockMode}
              onRevealHint={onRevealHint}
              onToggleSaveForLater={onToggleSaveForLater}
            />
          )}
        </div>

        {/* Horizontal Resize Handle (Desktop) */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize problem and editor panels"
          data-dragging={draggingX}
          onPointerDown={() => setDraggingX(true)}
          className="resize-handle-x hidden w-1.5 shrink-0 bg-hs-border lg:block"
        />

        {/* Right: Editor + Console stack */}
        <div
          ref={rightPaneRef}
          className={cn(
            'flex min-w-0 flex-1 flex-col overflow-hidden',
            mobilePane === 'editor' ? 'flex' : 'hidden lg:flex'
          )}
        >
          <div className="min-h-0 flex-1">
            <EditorPanel
              code={code}
              onChange={handleCodeEdit}
              theme={editorTheme}
              onToggleTheme={onToggleTheme}
              fontSize={editorFontSize}
              onChangeFontSize={onChangeFontSize}
              isRunning={isRunning}
              runtimeStatus={runtimeStatus}
              runtimeMessage={runtimeMessage}
              onRunCode={() => handleRun(false)}
              onSubmit={() => handleRun(true)}
              onStop={() => pyodideRunner.terminate()}
              onResetCode={handleReset}
              onLoadExampleSolution={handleLoadExample}
              isAssisted={Boolean(progress?.usedExampleSolution)}
              isMockMode={isMockMode}
            />
          </div>

          {/* Vertical Resize Handle */}
          <div
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize editor and console panels"
            data-dragging={draggingY}
            onPointerDown={() => setDraggingY(true)}
            className="resize-handle-y h-1.5 shrink-0 bg-hs-border"
          />

          <div
            className="shrink-0 overflow-hidden"
            style={{ height: `${consoleHeightPct}%`, minHeight: '140px' }}
          >
            <ConsolePanel
              executionResult={executionResult}
              isRunning={isRunning}
              runtimeMessage={runtimeMessage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
