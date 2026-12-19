import { useState } from 'react';
import {
  Briefcase,
  Bookmark,
  BarChart3,
  Code2,
  FolderKanban,
  RotateCcw,
  ChevronDown,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';
import type { AppView } from '../../types';
import { FICTIONAL_STUDENT } from '../../data/student';
import { cn } from '../../utils/formatters';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  savedCount: number;
  appliedCount: number;
  onResetDemo: () => void;
  hasActiveMock: boolean;
  onResumeMock: () => void;
}

export function TopNav({
  activeView,
  onNavigate,
  savedCount,
  appliedCount,
  onResetDemo,
  hasActiveMock,
  onResumeMock,
}: TopNavProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{
    id: AppView;
    label: string;
    icon: typeof Briefcase;
    badge?: number;
  }> = [
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'saved', label: 'Saved', icon: Bookmark, badge: savedCount > 0 ? savedCount : undefined },
    { id: 'progress', label: 'Company Progress', icon: FolderKanban },
    { id: 'report', label: 'Report', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-hs-border bg-white">
      {/* Compact permanent disclosure strip */}
      <div className="border-b border-hs-border bg-hs-canvas px-4 py-1 text-[11px] text-hs-slate sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded border border-hs-border-strong bg-white px-1.5 py-0.5 font-semibold text-hs-ink">
              Prototype with made-up data
            </span>
            <span className="hidden text-hs-muted sm:inline">
              Don’t just apply. Apply with confidence. · Practice results stay private and never go to employers.
            </span>
          </div>
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium text-hs-slate transition hover:bg-hs-nav-active hover:text-hs-ink"
            title="Clear all saved progress, submissions, and fictional applications"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Demo
          </button>
        </div>
      </div>

      {/* Main Handshake student navigation bar */}
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="flex items-center gap-2.5 text-left"
            aria-label="Handshake Interview Ready Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-hs-lime text-lg font-extrabold tracking-tight text-hs-ink ring-1 ring-inset ring-black/10">
              H
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-tight text-hs-ink">
                Handshake
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-hs-muted">
                Interview Ready
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition',
                    isActive
                      ? 'bg-hs-nav-active text-hs-ink font-semibold'
                      : 'text-hs-slate hover:bg-hs-canvas hover:text-hs-ink'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-hs-ink px-1 text-[10px] font-semibold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition',
                activeView === 'practice'
                  ? 'bg-hs-lime text-hs-ink font-semibold'
                  : 'text-hs-slate hover:bg-hs-canvas hover:text-hs-ink'
              )}
              aria-current={activeView === 'practice' ? 'page' : undefined}
            >
              <Code2 className="h-4 w-4" />
              <span>Workspace</span>
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveMock && activeView !== 'practice' && (
            <button
              type="button"
              onClick={onResumeMock}
              className="hidden items-center gap-1.5 rounded-md border border-hs-ink bg-hs-lime px-2.5 py-1.5 text-xs font-semibold text-hs-ink transition hover:bg-hs-lime-hover sm:inline-flex"
            >
              Resume Mock Interview
            </button>
          )}

          {/* Profile dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((o) => !o)}
              className="flex items-center gap-2 rounded-full border border-hs-border bg-white py-1 pl-1 pr-2.5 text-xs transition hover:border-hs-border-strong"
              aria-expanded={profileOpen}
              aria-haspopup="menu"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-hs-ink text-[11px] font-semibold text-white">
                {FICTIONAL_STUDENT.initials}
              </span>
              <span className="hidden text-left leading-tight sm:block">
                <span className="block font-semibold text-hs-ink">
                  {FICTIONAL_STUDENT.name}
                </span>
                <span className="block text-[10px] text-hs-muted">
                  {appliedCount} simulated {appliedCount === 1 ? 'app' : 'apps'}
                </span>
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-hs-muted" />
            </button>

            {profileOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setProfileOpen(false)}
                  aria-hidden="true"
                />
                <div
                  className="absolute right-0 z-20 mt-2 w-72 rounded-lg border border-hs-border bg-white p-4 shadow-popover"
                  role="menu"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-hs-ink text-sm font-semibold text-white">
                      {FICTIONAL_STUDENT.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-hs-ink">
                        {FICTIONAL_STUDENT.name}
                      </p>
                      <p className="truncate text-xs text-hs-slate">
                        {FICTIONAL_STUDENT.major} · {FICTIONAL_STUDENT.gradYear}
                      </p>
                      <p className="truncate text-xs text-hs-muted">
                        {FICTIONAL_STUDENT.school}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 rounded-md bg-hs-canvas p-2.5 text-[11px] text-hs-slate">
                    <div className="flex items-center gap-1.5 font-semibold text-hs-ink">
                      <ShieldCheck className="h-3.5 w-3.5 text-hs-green" />
                      Fictional demo profile
                    </div>
                    <p className="mt-1">
                      GPA {FICTIONAL_STUDENT.gpa} · {FICTIONAL_STUDENT.location}.
                      Practice attempts are stored only in your browser’s local storage.
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {FICTIONAL_STUDENT.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-hs-border bg-white px-2 py-0.5 text-[11px] font-medium text-hs-slate"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onResetDemo();
                    }}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md border border-hs-border px-3 py-1.5 text-xs font-medium text-hs-slate transition hover:bg-hs-canvas hover:text-hs-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Demo Data
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hs-border text-hs-ink md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-hs-border bg-white px-4 py-2 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    'flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium',
                    isActive
                      ? 'bg-hs-nav-active text-hs-ink font-semibold'
                      : 'text-hs-slate'
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-hs-ink px-2 py-0.5 text-[11px] font-semibold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onNavigate('practice');
                setMobileMenuOpen(false);
              }}
              className={cn(
                'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium',
                activeView === 'practice'
                  ? 'bg-hs-lime text-hs-ink font-semibold'
                  : 'text-hs-slate'
              )}
            >
              <Code2 className="h-4 w-4" />
              Workspace
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
