import Editor from '@monaco-editor/react';
import {
  Play,
  Send,
  RotateCcw,
  Sun,
  Moon,
  Minus,
  Plus,
  Square,
  FlaskConical,
  Loader2,
} from 'lucide-react';

interface EditorPanelProps {
  code: string;
  onChange: (value: string) => void;
  theme: 'vs-light' | 'vs-dark';
  onToggleTheme: () => void;
  fontSize: number;
  onChangeFontSize: (size: number) => void;
  isRunning: boolean;
  runtimeStatus: 'idle' | 'loading' | 'ready' | 'error';
  runtimeMessage: string;
  onRunCode: () => void;
  onSubmit: () => void;
  onStop: () => void;
  onResetCode: () => void;
  onLoadExampleSolution: () => void;
  isAssisted: boolean;
  isMockMode: boolean;
}

export function EditorPanel({
  code,
  onChange,
  theme,
  onToggleTheme,
  fontSize,
  onChangeFontSize,
  isRunning,
  runtimeStatus,
  runtimeMessage,
  onRunCode,
  onSubmit,
  onStop,
  onResetCode,
  onLoadExampleSolution,
  isAssisted,
  isMockMode,
}: EditorPanelProps) {
  return (
    <div className="flex h-full flex-col bg-white">
      {/* Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-hs-border bg-white px-3 py-2">
        <div className="flex items-center gap-2">
          <select
            value="python"
            disabled={false}
            onChange={() => {}}
            className="h-8 rounded-md border border-hs-border-strong bg-white px-2 text-xs font-semibold text-hs-ink"
            aria-label="Programming language"
          >
            <option value="python">Python 3 (Pyodide · Live)</option>
            <option value="cpp" disabled>
              C++ (Planned · Judge0 sandbox)
            </option>
            <option value="java" disabled>
              Java (Planned · Judge0 sandbox)
            </option>
            <option value="javascript" disabled>
              JavaScript (Planned · Judge0 sandbox)
            </option>
          </select>

          <span
            className="hidden items-center gap-1.5 rounded border border-hs-border bg-hs-canvas px-2 py-1 text-[11px] text-hs-slate xl:inline-flex"
            title={runtimeMessage}
          >
            <span
              className={
                runtimeStatus === 'ready'
                  ? 'h-2 w-2 rounded-full bg-hs-green'
                  : runtimeStatus === 'loading'
                    ? 'h-2 w-2 animate-pulse rounded-full bg-hs-amber'
                    : runtimeStatus === 'error'
                      ? 'h-2 w-2 rounded-full bg-hs-red'
                      : 'h-2 w-2 rounded-full bg-hs-border-strong'
              }
            />
            {runtimeStatus === 'ready'
              ? 'Pyodide ready'
              : runtimeStatus === 'loading'
                ? 'Loading WASM...'
                : runtimeStatus === 'error'
                  ? 'Runtime error'
                  : 'Worker idle'}
          </span>
        </div>

        {/* Editor controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center rounded-md border border-hs-border bg-hs-canvas">
            <button
              type="button"
              onClick={() => onChangeFontSize(fontSize - 1)}
              className="p-1.5 text-hs-slate hover:text-hs-ink"
              aria-label="Decrease font size"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-1 font-mono text-[11px] font-medium text-hs-ink">
              {fontSize}px
            </span>
            <button
              type="button"
              onClick={() => onChangeFontSize(fontSize + 1)}
              className="p-1.5 text-hs-slate hover:text-hs-ink"
              aria-label="Increase font size"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hs-border text-hs-slate hover:bg-hs-canvas hover:text-hs-ink"
            aria-label={theme === 'vs-light' ? 'Switch to dark editor theme' : 'Switch to light editor theme'}
            title="Toggle editor theme"
          >
            {theme === 'vs-light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onResetCode}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-hs-border px-2.5 text-xs font-medium text-hs-slate hover:bg-hs-canvas hover:text-hs-ink"
            title="Reset editor to starter code"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {!isMockMode && (
            <button
              type="button"
              onClick={onLoadExampleSolution}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-hs-border-strong bg-white px-2.5 text-xs font-medium text-hs-ink hover:bg-hs-amber-soft"
              title="Demo helper: loads the reference solution and marks this challenge Assisted (excluded from independent score)"
            >
              <FlaskConical className="h-3.5 w-3.5 text-hs-amber" />
              <span className="hidden sm:inline">Load Example Solution</span>
            </button>
          )}
        </div>
      </div>

      {/* Assisted banner if example solution loaded */}
      {isAssisted && (
        <div className="shrink-0 border-b border-hs-amber/30 bg-hs-amber-soft px-3 py-1.5 text-[11px] font-medium text-hs-amber">
          Demo assisted solution loaded — runs execute real Python in Pyodide, but this problem is excluded from your independent practice score.
        </div>
      )}

      {/* Monaco Editor */}
      <div className="relative min-h-0 flex-1">
        <Editor
          height="100%"
          defaultLanguage="python"
          language="python"
          theme={theme}
          value={code}
          onChange={(val) => onChange(val ?? '')}
          loading={
            <div className="flex h-full items-center justify-center gap-2 bg-hs-canvas text-xs text-hs-slate">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading code editor...
            </div>
          }
          options={{
            fontSize,
            fontFamily: '"JetBrains Mono", "Fira Code", Menlo, Monaco, monospace',
            minimap: { enabled: false },
            lineNumbers: 'on',
            autoIndent: 'full',
            matchBrackets: 'always',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            tabSize: 4,
            insertSpaces: true,
            padding: { top: 12, bottom: 12 },
            wordWrap: 'on',
            renderLineHighlight: 'line',
          }}
        />
      </div>

      {/* Bottom Run / Submit Action Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-hs-border bg-hs-canvas px-3 py-2">
        <div className="flex items-center gap-2 text-[11px] text-hs-muted">
          <span>Auto-saved locally</span>
          <span>·</span>
          <span>5s timeout protection</span>
        </div>

        <div className="flex items-center gap-2">
          {isRunning && (
            <button
              type="button"
              onClick={onStop}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-hs-red bg-hs-red-soft px-3 text-xs font-semibold text-hs-red hover:bg-hs-red hover:text-white"
            >
              <Square className="h-3 w-3 fill-current" />
              Stop
            </button>
          )}
          <button
            type="button"
            onClick={onRunCode}
            disabled={isRunning}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-hs-border-strong bg-white px-3.5 text-xs font-semibold text-hs-ink transition hover:bg-hs-nav-active disabled:opacity-50"
          >
            {isRunning ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            Run Code
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={isRunning}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-hs-lime px-4 text-xs font-bold text-hs-ink ring-1 ring-inset ring-black/15 transition hover:bg-hs-lime-hover disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            Submit Solution
          </button>
        </div>
      </div>
    </div>
  );
}
