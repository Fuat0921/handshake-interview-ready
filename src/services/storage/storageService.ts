import type { PersistedState } from '../../types';

const STORAGE_KEY = 'handshake_interview_ready_v1';

export const DEFAULT_STATE: PersistedState = {
  version: 1,
  savedJobIds: ['job-apple-swe-intern'],
  applications: {},
  progressByChallenge: {},
  activeMockSession: null,
  lastMockReportCompanyId: null,
  editorTheme: 'vs-light',
  editorFontSize: 14,
};

export function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_STATE };
    return {
      version: 1,
      savedJobIds: Array.isArray(parsed.savedJobIds) ? parsed.savedJobIds : [],
      applications: parsed.applications && typeof parsed.applications === 'object' ? parsed.applications : {},
      progressByChallenge:
        parsed.progressByChallenge && typeof parsed.progressByChallenge === 'object'
          ? parsed.progressByChallenge
          : {},
      activeMockSession: parsed.activeMockSession ?? null,
      lastMockReportCompanyId: parsed.lastMockReportCompanyId ?? null,
      editorTheme: parsed.editorTheme === 'vs-dark' ? 'vs-dark' : 'vs-light',
      editorFontSize:
        typeof parsed.editorFontSize === 'number'
          ? Math.min(22, Math.max(12, parsed.editorFontSize))
          : 14,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function savePersistedState(state: PersistedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota / privacy mode errors
  }
}

export function clearPersistedState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
