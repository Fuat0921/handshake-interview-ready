import type { CodingChallenge, ExecutionResult, TestResult } from '../../types';
import { explainPythonError } from './syntaxExplainer';

const EXECUTION_TIMEOUT_MS = 5000;
const INIT_TIMEOUT_MS = 45000;

export type RuntimeStatusListener = (status: 'idle' | 'loading' | 'ready' | 'error', message: string) => void;

class PyodideRunnerService {
  private worker: Worker | null = null;
  private isReady = false;
  private statusListeners = new Set<RuntimeStatusListener>();
  private currentStatus: 'idle' | 'loading' | 'ready' | 'error' = 'idle';
  private currentMessage = 'Python engine initializes on first run';
  private pending = new Map<
    string,
    {
      resolve: (val: ExecutionResult) => void;
      timer: number;
    }
  >();

  subscribeStatus(listener: RuntimeStatusListener): () => void {
    this.statusListeners.add(listener);
    listener(this.currentStatus, this.currentMessage);
    return () => {
      this.statusListeners.delete(listener);
    };
  }

  private emitStatus(status: 'idle' | 'loading' | 'ready' | 'error', message: string) {
    this.currentStatus = status;
    this.currentMessage = message;
    this.statusListeners.forEach((l) => l(status, message));
  }

  private createWorker(): Worker {
    const worker = new Worker(new URL('../../workers/pyodide.worker.ts', import.meta.url), {
      type: 'module',
    });

    worker.addEventListener('message', (event: MessageEvent) => {
      const data = event.data as {
        type: string;
        id?: string;
        status?: 'loading' | 'ready';
        message?: string;
        result?: {
          status: ExecutionResult['status'];
          results: TestResult[];
          stdout: string;
          errorMessage?: string;
          totalRuntimeMs: number;
        };
        error?: string;
      };

      if (data.type === 'status' && data.status) {
        if (data.status === 'ready') this.isReady = true;
        this.emitStatus(data.status, data.message ?? '');
        return;
      }

      if (!data.id) return;
      const entry = this.pending.get(data.id);
      if (!entry) return;
      window.clearTimeout(entry.timer);
      this.pending.delete(data.id);

      if (data.type === 'init_ok') {
        this.isReady = true;
        this.emitStatus('ready', 'Python 3 runtime ready');
        entry.resolve({
          status: 'ok',
          results: [],
          stdout: '',
          totalRuntimeMs: 0,
          passedCount: 0,
          totalCount: 0,
        });
        return;
      }

      if (data.type === 'run_ok' && data.result) {
        const res = data.result;
        const passedCount = res.results.filter((r) => r.passed).length;
        const firstErr = res.errorMessage ?? res.results.find((r) => r.error)?.error ?? '';
        entry.resolve({
          status: res.status,
          results: res.results,
          stdout: res.stdout,
          errorMessage: res.errorMessage,
          friendlyHint: explainPythonError(firstErr),
          totalRuntimeMs: res.totalRuntimeMs,
          passedCount,
          totalCount: res.results.length,
        });
        return;
      }

      if (data.type === 'error') {
        this.emitStatus('error', 'Failed to load Python runtime');
        entry.resolve({
          status: 'load_error',
          results: [],
          stdout: '',
          errorMessage: `Python WebAssembly runtime (Pyodide) failed to load: ${data.error ?? 'Unknown error'}. Check your network connection or try again.`,
          friendlyHint:
            'Pyodide downloads its Python WASM bundle from jsDelivr CDN on first execution inside an isolated Web Worker.',
          totalRuntimeMs: 0,
          passedCount: 0,
          totalCount: 0,
        });
      }
    });

    worker.addEventListener('error', (err) => {
      this.emitStatus('error', 'Worker crashed unexpectedly');
      this.flushPendingWithError(
        'runtime_error',
        `Isolated execution worker error: ${err.message || 'Unknown error'}`
      );
      this.terminateWorker();
    });

    return worker;
  }

  private getWorker(): Worker {
    if (!this.worker) {
      this.worker = this.createWorker();
    }
    return this.worker;
  }

  private terminateWorker() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.isReady = false;
    }
  }

  private flushPendingWithError(status: ExecutionResult['status'], errorMessage: string) {
    this.pending.forEach((entry) => {
      window.clearTimeout(entry.timer);
      entry.resolve({
        status,
        results: [],
        stdout: '',
        errorMessage,
        totalRuntimeMs: 0,
        passedCount: 0,
        totalCount: 0,
      });
    });
    this.pending.clear();
  }

  async warmUp(): Promise<void> {
    if (this.isReady) return;
    const worker = this.getWorker();
    const id = `init-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    await new Promise<void>((resolve) => {
      const timer = window.setTimeout(() => {
        this.pending.delete(id);
        this.terminateWorker();
        this.emitStatus('error', 'Runtime initialization timed out');
        resolve();
      }, INIT_TIMEOUT_MS);

      this.pending.set(id, {
        resolve: () => resolve(),
        timer,
      });
      worker.postMessage({ id, type: 'init' });
    });
  }

  async executeChallenge(
    challenge: CodingChallenge,
    userCode: string,
    includeHiddenTests: boolean
  ): Promise<ExecutionResult> {
    // Client-side pre-validation
    if (!userCode || !userCode.trim()) {
      return {
        status: 'validation_error',
        results: [],
        stdout: '',
        errorMessage: 'Please write Python code before running tests.',
        friendlyHint: 'Click "Reset Code" to restore the starter function signature.',
        totalRuntimeMs: 0,
        passedCount: 0,
        totalCount: 0,
      };
    }

    if (userCode.length > 50000) {
      return {
        status: 'validation_error',
        results: [],
        stdout: '',
        errorMessage: 'Submission exceeds maximum allowed size (50,000 characters).',
        totalRuntimeMs: 0,
        passedCount: 0,
        totalCount: 0,
      };
    }

    const worker = this.getWorker();
    const id = `run-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const timeoutMs = this.isReady ? EXECUTION_TIMEOUT_MS : INIT_TIMEOUT_MS;

    const tests = [
      ...challenge.visibleTests.map((t) => ({
        ...t,
        isHidden: false,
        isBoundary: Boolean(t.isBoundary),
      })),
      ...(includeHiddenTests
        ? challenge.hiddenTests.map((t) => ({
            ...t,
            isHidden: true,
            isBoundary: Boolean(t.isBoundary),
          }))
        : []),
    ];

    return new Promise<ExecutionResult>((resolve) => {
      const timer = window.setTimeout(() => {
        this.pending.delete(id);
        // Hard worker termination for infinite loop protection
        this.terminateWorker();
        this.emitStatus('idle', 'Worker reset after timeout');
        resolve({
          status: 'timeout',
          results: [],
          stdout: '',
          errorMessage: this.isReady
            ? `Execution exceeded the ${EXECUTION_TIMEOUT_MS / 1000}s time limit. The isolated worker was terminated to stop a possible infinite loop or excessive computation.`
            : 'Python runtime took too long to load. Please retry when your connection is stable.',
          friendlyHint:
            'Check while-loops and recursion base cases to make sure every loop progresses toward termination.',
          totalRuntimeMs: timeoutMs,
          passedCount: 0,
          totalCount: tests.length,
        });
      }, timeoutMs);

      this.pending.set(id, { resolve, timer });

      worker.postMessage({
        id,
        type: 'run',
        payload: {
          userCode,
          functionName: challenge.functionName,
          tests,
          comparisonMode: challenge.comparisonMode ?? 'exact',
          pythonSetupCode: challenge.pythonSetupCode,
          pythonInvokeTemplate: challenge.pythonInvokeTemplate,
        },
      });
    });
  }

  terminate() {
    this.flushPendingWithError(
      'timeout',
      'Execution stopped manually. The isolated Python worker was terminated.'
    );
    this.terminateWorker();
    this.emitStatus('idle', 'Execution stopped — worker reset');
  }
}

export const pyodideRunner = new PyodideRunnerService();
