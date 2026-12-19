import { useMemo, useState } from 'react';
import type { AppView, CodingChallenge, Difficulty } from './types';
import { JOB_LISTINGS } from './data/jobs/jobs';
import { COMPANIES } from './data/companies/companies';
import {
  ALL_CHALLENGES,
  CHALLENGE_BY_ID,
  getChallengesForCompany,
} from './data/challenges';
import { useInterviewStore } from './hooks/useInterviewStore';
import { computePerformanceReport } from './services/scoring/scoringService';
import { getRecommendedChallenges } from './services/recommendations/recommendationService';
import { TopNav } from './components/navigation/TopNav';
import {
  SearchFilterBar,
  type JobFilters,
} from './components/jobs/SearchFilterBar';
import { JobCard } from './components/jobs/JobCard';
import { JobDetailsPanel } from './components/jobs/JobDetailsPanel';
import { ApplyModal } from './components/jobs/ApplyModal';
import { CodingWorkspace } from './components/editor/CodingWorkspace';
import { MockInterviewSetupModal } from './components/interview/MockInterviewSetupModal';
import { SessionCompleteModal } from './components/interview/SessionCompleteModal';
import { PerformanceReport } from './components/reports/PerformanceReport';
import { CompanyProgressView } from './components/reports/CompanyProgressView';
import { SavedJobsView } from './components/reports/SavedJobsView';
import { cn } from './utils/formatters';

export default function App() {
  const store = useInterviewStore(ALL_CHALLENGES);

  const [activeView, setActiveView] = useState<AppView>('jobs');
  // Reviewer starts on Handshake Jobs page with Google internship selected
  const [selectedJobId, setSelectedJobId] = useState<string>(JOB_LISTINGS[0].id);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);

  const [activeChallengeId, setActiveChallengeId] = useState<string>(
    ALL_CHALLENGES[0].id
  );
  const [applyJobId, setApplyJobId] = useState<string | null>(null);
  const [mockSetupCompanyId, setMockSetupCompanyId] = useState<string | null>(null);
  const [sessionCompleteJobId, setSessionCompleteJobId] = useState<string | null>(null);
  const [reportCompanyId, setReportCompanyId] = useState<string | undefined>(undefined);

  const [filters, setFilters] = useState<JobFilters>({
    query: '',
    location: '',
    workMode: 'All',
    skillFilter: 'All',
    onlySaved: false,
    onlyWithPractice: false,
  });

  const allSkills = useMemo(() => {
    const set = new Set<string>();
    for (const job of JOB_LISTINGS) {
      for (const s of job.requiredSkills) set.add(s);
    }
    return Array.from(set).sort();
  }, []);

  const filteredJobs = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const loc = filters.location.trim().toLowerCase();
    return JOB_LISTINGS.filter((job) => {
      const company = COMPANIES[job.companyId];
      if (filters.workMode !== 'All' && job.workMode !== filters.workMode) {
        return false;
      }
      if (
        filters.skillFilter !== 'All' &&
        !job.requiredSkills.includes(filters.skillFilter)
      ) {
        return false;
      }
      if (filters.onlySaved && !store.state.savedJobIds.includes(job.id)) {
        return false;
      }
      if (loc) {
        const hay = `${job.location} ${job.workMode}`.toLowerCase();
        if (!hay.includes(loc)) return false;
      }
      if (q) {
        const hay = [
          company.name,
          job.title,
          job.summary,
          job.location,
          ...job.requiredSkills,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filters, store.state.savedJobIds]);

  const selectedJob =
    JOB_LISTINGS.find((j) => j.id === selectedJobId) ?? JOB_LISTINGS[0];
  const selectedCompanyChallenges = useMemo(
    () => getChallengesForCompany(selectedJob.companyId),
    [selectedJob.companyId]
  );

  const activeChallenge =
    CHALLENGE_BY_ID[activeChallengeId] ?? ALL_CHALLENGES[0];
  const activeChallengeCompanyChallenges = useMemo(
    () => getChallengesForCompany(activeChallenge.companyId),
    [activeChallenge.companyId]
  );

  const openChallenge = (challenge: CodingChallenge) => {
    setActiveChallengeId(challenge.id);
    const job = JOB_LISTINGS.find((j) => j.companyId === challenge.companyId);
    if (job) setSelectedJobId(job.id);
    setActiveView('practice');
  };

  const handleTestMySkills = (jobId: string) => {
    const job = JOB_LISTINGS.find((j) => j.id === jobId) ?? selectedJob;
    setSelectedJobId(job.id);
    const challenges = getChallengesForCompany(job.companyId);
    const firstUnfinished =
      challenges.find((c) => !store.state.progressByChallenge[c.id]?.solved) ??
      challenges[0];
    if (firstUnfinished) {
      setActiveChallengeId(firstUnfinished.id);
      setActiveView('practice');
    }
  };

  const handleStartMock = (
    companyId: string,
    jobTitle: string,
    difficulty: Difficulty | 'Mixed',
    durationMinutes: 15 | 30 | 45 | 60
  ) => {
    const session = store.startMockSession(
      companyId,
      jobTitle,
      difficulty,
      durationMinutes
    );
    setMockSetupCompanyId(null);
    const firstId = session.challengeIds[0];
    if (firstId) {
      setActiveChallengeId(firstId);
      const job = JOB_LISTINGS.find((j) => j.companyId === companyId);
      if (job) setSelectedJobId(job.id);
      setActiveView('practice');
    }
  };

  const handleFinishMock = () => {
    const companyId = store.state.activeMockSession?.companyId;
    store.completeMockSession();
    const job = JOB_LISTINGS.find((j) => j.companyId === companyId) ?? selectedJob;
    setSessionCompleteJobId(job.id);
  };

  const handleResumeMock = () => {
    const s = store.state.activeMockSession;
    if (!s || s.completed) return;
    const chId = s.challengeIds[s.currentIndex] ?? s.challengeIds[0];
    if (chId) {
      setActiveChallengeId(chId);
      setActiveView('practice');
    }
  };

  const handleResetDemo = () => {
    const ok = window.confirm(
      'Reset all demo progress, saved code, mock interviews, and simulated applications?'
    );
    if (!ok) return;
    store.resetDemo();
    setSelectedJobId(JOB_LISTINGS[0].id);
    setActiveChallengeId(ALL_CHALLENGES[0].id);
    setActiveView('jobs');
    setApplyJobId(null);
    setSessionCompleteJobId(null);
    setMockSetupCompanyId(null);
  };

  const applyJob = applyJobId
    ? JOB_LISTINGS.find((j) => j.id === applyJobId) ?? null
    : null;
  const sessionCompleteJob = sessionCompleteJobId
    ? JOB_LISTINGS.find((j) => j.id === sessionCompleteJobId) ?? null
    : null;

  const hasActiveMock = Boolean(
    store.state.activeMockSession && !store.state.activeMockSession.completed
  );

  return (
    <div className="flex min-h-screen flex-col bg-hs-canvas text-hs-ink">
      <TopNav
        activeView={activeView}
        onNavigate={(view) => {
          if (view === 'report') setReportCompanyId(undefined);
          setActiveView(view);
        }}
        savedCount={store.state.savedJobIds.length}
        appliedCount={Object.keys(store.state.applications).length}
        onResetDemo={handleResetDemo}
        hasActiveMock={hasActiveMock}
        onResumeMock={handleResumeMock}
      />

      {/* JOBS SPLIT VIEW (Primary Handshake Student Experience) */}
      {activeView === 'jobs' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <SearchFilterBar
            filters={filters}
            onChange={setFilters}
            totalResults={filteredJobs.length}
            allSkills={allSkills}
          />

          <div className="mx-auto flex w-full max-w-[1440px] flex-1 overflow-hidden lg:h-[calc(100vh-193px)]">
            {/* Left Job Cards Column */}
            <aside
              className={cn(
                'w-full overflow-y-auto border-r border-hs-border bg-hs-canvas p-3 lg:w-[410px] lg:shrink-0 xl:w-[440px]',
                mobileShowDetail && 'hidden lg:block'
              )}
              aria-label="Internship listings"
            >
              {filteredJobs.length === 0 ? (
                <div className="rounded-lg border border-hs-border bg-white p-8 text-center">
                  <p className="text-sm font-semibold text-hs-ink">
                    No internships match your filters
                  </p>
                  <p className="mt-1 text-xs text-hs-muted">
                    Try clearing your search query or switching work mode back to All.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setFilters({
                        query: '',
                        location: '',
                        workMode: 'All',
                        skillFilter: 'All',
                        onlySaved: false,
                        onlyWithPractice: false,
                      })
                    }
                    className="mt-3 rounded-md bg-hs-ink px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredJobs.map((job) => {
                    const chs = getChallengesForCompany(job.companyId);
                    const done = chs.filter(
                      (c) => store.state.progressByChallenge[c.id]?.solved
                    ).length;
                    return (
                      <JobCard
                        key={job.id}
                        job={job}
                        selected={job.id === selectedJob.id}
                        saved={store.state.savedJobIds.includes(job.id)}
                        applied={Boolean(store.state.applications[job.id])}
                        completedCount={done}
                        totalChallenges={chs.length}
                        onSelect={() => {
                          setSelectedJobId(job.id);
                          setMobileShowDetail(true);
                        }}
                        onToggleSave={() => store.toggleSaveJob(job.id)}
                      />
                    );
                  })}
                </div>
              )}
            </aside>

            {/* Right Job Details Pane */}
            <section
              className={cn(
                'min-w-0 flex-1 overflow-hidden bg-white',
                !mobileShowDetail && 'hidden lg:block'
              )}
              aria-label="Selected internship details"
            >
              <JobDetailsPanel
                job={selectedJob}
                saved={store.state.savedJobIds.includes(selectedJob.id)}
                application={store.state.applications[selectedJob.id]}
                challenges={selectedCompanyChallenges}
                progressByChallenge={store.state.progressByChallenge}
                onToggleSave={() => store.toggleSaveJob(selectedJob.id)}
                onApply={() => setApplyJobId(selectedJob.id)}
                onTestMySkills={() => handleTestMySkills(selectedJob.id)}
                onStartPractice={openChallenge}
                onStartMock={() => setMockSetupCompanyId(selectedJob.companyId)}
                onBackMobile={() => setMobileShowDetail(false)}
              />
            </section>
          </div>
        </div>
      )}

      {/* CODING WORKSPACE */}
      {activeView === 'practice' && (
        <CodingWorkspace
          challenge={activeChallenge}
          companyChallenges={activeChallengeCompanyChallenges}
          progress={store.state.progressByChallenge[activeChallenge.id]}
          editorTheme={store.state.editorTheme}
          editorFontSize={store.state.editorFontSize}
          mockSession={store.state.activeMockSession}
          onSelectChallenge={openChallenge}
          onBackToJob={() => {
            const job = JOB_LISTINGS.find(
              (j) => j.companyId === activeChallenge.companyId
            );
            if (job) setSelectedJobId(job.id);
            setActiveView('jobs');
          }}
          onCodeChange={(code) => store.updateSavedCode(activeChallenge, code)}
          onToggleTheme={() =>
            store.setEditorTheme(
              store.state.editorTheme === 'vs-light' ? 'vs-dark' : 'vs-light'
            )
          }
          onChangeFontSize={store.setEditorFontSize}
          onRevealHint={(idx) => store.recordHintUsed(activeChallenge, idx)}
          onToggleSaveForLater={() =>
            store.toggleSaveChallengeForLater(activeChallenge)
          }
          onLoadExampleSolution={() =>
            store.markUsedExampleSolution(activeChallenge)
          }
          onAddTimeSpent={(secs) => store.addTimeSpent(activeChallenge, secs)}
          onRecordExecution={(code, res, opts) =>
            store.recordExecution(activeChallenge, code, res, opts)
          }
          onOpenReport={() => {
            setReportCompanyId(activeChallenge.companyId);
            setActiveView('report');
          }}
          onSessionComplete={() => {
            const job =
              JOB_LISTINGS.find(
                (j) => j.companyId === activeChallenge.companyId
              ) ?? selectedJob;
            setSessionCompleteJobId(job.id);
          }}
          onSaveFollowUp={store.saveFollowUpResponse}
          onFinishMock={handleFinishMock}
          onChangeMockIndex={(idx) => {
            store.setMockIndex(idx);
            const nextId = store.state.activeMockSession?.challengeIds[idx];
            if (nextId) setActiveChallengeId(nextId);
          }}
        />
      )}

      {/* COMPANY PROGRESS */}
      {activeView === 'progress' && (
        <CompanyProgressView
          jobs={JOB_LISTINGS}
          allChallenges={ALL_CHALLENGES}
          progressByChallenge={store.state.progressByChallenge}
          onStartChallenge={openChallenge}
          onOpenJob={(jobId) => {
            setSelectedJobId(jobId);
            setMobileShowDetail(true);
            setActiveView('jobs');
          }}
          onResetCompany={store.resetCompanyProgress}
        />
      )}

      {/* PERFORMANCE REPORT */}
      {activeView === 'report' && (
        <PerformanceReport
          allChallenges={ALL_CHALLENGES}
          jobs={JOB_LISTINGS}
          progressByChallenge={store.state.progressByChallenge}
          defaultCompanyId={reportCompanyId}
          onStartChallenge={openChallenge}
          onGoToJobs={() => setActiveView('jobs')}
        />
      )}

      {/* SAVED & SIMULATED APPLICATIONS */}
      {activeView === 'saved' && (
        <SavedJobsView
          jobs={JOB_LISTINGS}
          savedJobIds={store.state.savedJobIds}
          applications={store.state.applications}
          onOpenJob={(jobId) => {
            setSelectedJobId(jobId);
            setMobileShowDetail(true);
            setActiveView('jobs');
          }}
          onToggleSave={store.toggleSaveJob}
          onStartPracticeForCompany={(companyId) => {
            const ch = getChallengesForCompany(companyId)[0];
            if (ch) openChallenge(ch);
          }}
        />
      )}

      {/* MODALS */}
      {applyJob && (
        <ApplyModal
          job={applyJob}
          onClose={() => setApplyJobId(null)}
          onSubmit={(resume, note) =>
            store.submitFictionalApplication(
              applyJob.id,
              applyJob.companyId,
              resume,
              note
            )
          }
        />
      )}

      {mockSetupCompanyId && (
        <MockInterviewSetupModal
          jobs={JOB_LISTINGS}
          defaultCompanyId={mockSetupCompanyId}
          onClose={() => setMockSetupCompanyId(null)}
          onStart={handleStartMock}
        />
      )}

      {sessionCompleteJob && (
        <SessionCompleteModal
          job={sessionCompleteJob}
          saved={store.state.savedJobIds.includes(sessionCompleteJob.id)}
          report={computePerformanceReport(
            ALL_CHALLENGES,
            store.state.progressByChallenge,
            COMPANIES[sessionCompleteJob.companyId].name,
            sessionCompleteJob.companyId
          )}
          recommendations={getRecommendedChallenges(
            ALL_CHALLENGES,
            JOB_LISTINGS,
            store.state.progressByChallenge,
            sessionCompleteJob.companyId,
            3
          )}
          onClose={() => setSessionCompleteJobId(null)}
          onApplyNow={() => {
            const jid = sessionCompleteJob.id;
            setSessionCompleteJobId(null);
            setApplyJobId(jid);
          }}
          onContinuePracticing={() => {
            setSessionCompleteJobId(null);
            const chs = getChallengesForCompany(sessionCompleteJob.companyId);
            const next =
              chs.find(
                (c) => !store.state.progressByChallenge[c.id]?.solved
              ) ?? chs[0];
            if (next) openChallenge(next);
          }}
          onToggleSave={() => store.toggleSaveJob(sessionCompleteJob.id)}
          onViewReport={() => {
            setReportCompanyId(sessionCompleteJob.companyId);
            setSessionCompleteJobId(null);
            setActiveView('report');
          }}
        />
      )}
    </div>
  );
}
