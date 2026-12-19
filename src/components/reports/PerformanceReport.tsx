import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import {
  ArrowRight,
  Lock,
  Clock,
  Lightbulb,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import type {
  ChallengeProgress,
  CodingChallenge,
  JobListing,
} from '../../types';
import { COMPANIES } from '../../data/companies/companies';
import { computePerformanceReport } from '../../services/scoring/scoringService';
import {
  buildRecommendationSummary,
  getRecommendedChallenges,
} from '../../services/recommendations/recommendationService';
import { formatDuration, cn } from '../../utils/formatters';

interface PerformanceReportProps {
  allChallenges: CodingChallenge[];
  jobs: JobListing[];
  progressByChallenge: Record<string, ChallengeProgress>;
  defaultCompanyId?: string;
  onStartChallenge: (challenge: CodingChallenge) => void;
  onGoToJobs: () => void;
}

export function PerformanceReport({
  allChallenges,
  jobs,
  progressByChallenge,
  defaultCompanyId,
  onStartChallenge,
  onGoToJobs,
}: PerformanceReportProps) {
  const [scopeCompanyId, setScopeCompanyId] = useState<string>(defaultCompanyId ?? 'all');

  const scopedId = scopeCompanyId === 'all' ? undefined : scopeCompanyId;
  const scopeLabel = scopedId ? COMPANIES[scopedId]?.name ?? scopedId : 'All Companies';

  const report = computePerformanceReport(
    allChallenges,
    progressByChallenge,
    scopeLabel,
    scopedId
  );

  const recommendations = getRecommendedChallenges(
    allChallenges,
    jobs,
    progressByChallenge,
    scopedId,
    3
  );
  const recSummary = buildRecommendationSummary(allChallenges, progressByChallenge);

  const chartData = report.topicMetrics.map((m) => ({
    topic: m.topic === 'Dynamic Programming' ? 'DP' : m.topic === 'Linked Lists' ? 'Lists' : m.topic,
    fullTopic: m.topic,
    accuracy: m.assessed ? m.accuracyPercent ?? 0 : 0,
    assessed: m.assessed,
  }));

  return (
    <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-hs-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-hs-ink sm:text-2xl">
            Personal Performance Report
          </h1>
          <p className="mt-1 text-sm text-hs-slate">
            Calculated exclusively from your real test-case outcomes in Pyodide. Assisted runs are excluded from independent scores.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="report-scope" className="text-xs font-semibold text-hs-slate">
            Scope:
          </label>
          <select
            id="report-scope"
            value={scopeCompanyId}
            onChange={(e) => setScopeCompanyId(e.target.value)}
            className="h-9 rounded-md border border-hs-border-strong bg-white px-3 text-xs font-semibold text-hs-ink"
          >
            <option value="all">All 10 companies ({allChallenges.length} problems)</option>
            {jobs.map((job) => (
              <option key={job.companyId} value={job.companyId}>
                {COMPANIES[job.companyId].name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Required honesty / non-prediction disclaimer */}
      <div className="mt-4 flex items-start gap-2.5 rounded-md border border-hs-border bg-white px-4 py-3 text-xs text-hs-slate">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-hs-green" />
        <p>
          <strong className="font-semibold text-hs-ink">
            Your results reflect your performance on these practice exercises. They do not predict hiring outcomes.
          </strong>{' '}
          All data stays privately in your browser and is never shared with employers.
        </p>
      </div>

      {/* KPI Cards */}
      <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="Summary metrics">
        <div className="rounded-lg border border-hs-border bg-white p-4">
          <p className="text-[11px] font-medium text-hs-muted">Attempted</p>
          <p className="mt-1 text-2xl font-bold text-hs-ink">
            {report.problemsAttempted}
          </p>
          <p className="text-[11px] text-hs-slate">of {report.totalAssignedProblems} assigned</p>
        </div>
        <div className="rounded-lg border border-hs-border bg-white p-4">
          <p className="text-[11px] font-medium text-hs-muted">Solved (indep.)</p>
          <p className="mt-1 text-2xl font-bold text-hs-ink">
            {report.problemsSolvedIndependently}
          </p>
          <p className="text-[11px] text-hs-slate">
            {report.assistedCount > 0
              ? `+${report.assistedCount} assisted`
              : '0 assisted'}
          </p>
        </div>
        <div className="rounded-lg border border-hs-border bg-white p-4">
          <p className="text-[11px] font-medium text-hs-muted">Completion</p>
          <p className="mt-1 text-2xl font-bold text-hs-ink">
            {report.completionPercent}%
          </p>
          <p className="text-[11px] text-hs-slate">Indep. solved / total</p>
        </div>
        <div className="rounded-lg border border-hs-border bg-white p-4">
          <p className="text-[11px] font-medium text-hs-muted">Tests passed</p>
          <p className="mt-1 text-2xl font-bold text-hs-ink">
            {report.testCasesAttempted > 0
              ? `${report.testCasesPassed}/${report.testCasesAttempted}`
              : '—'}
          </p>
          <p className="text-[11px] text-hs-slate">
            {report.overallTestAccuracy !== null
              ? `${report.overallTestAccuracy}% accuracy`
              : 'Not assessed'}
          </p>
        </div>
        <div className="rounded-lg border border-hs-border bg-white p-4">
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-hs-muted">
            <Clock className="h-3 w-3" /> Time spent
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-hs-ink">
            {formatDuration(report.timeSpentSeconds)}
          </p>
          <p className="text-[11px] text-hs-slate">{report.totalAttempts} submissions</p>
        </div>
        <div className="rounded-lg border border-hs-border bg-white p-4">
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-hs-muted">
            <Lightbulb className="h-3 w-3" /> Hints used
          </p>
          <p className="mt-1 text-2xl font-bold text-hs-ink">
            {report.hintsUsed}
          </p>
          <p className="text-[11px] text-hs-slate">Progressive hints</p>
        </div>
      </section>

      {/* Topic Strengths & Needs Improvement */}
      <section className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-hs-border bg-white p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-hs-ink">
            <TrendingUp className="h-4 w-4 text-hs-green" />
            Topic Strengths (≥ 80% accuracy)
          </h2>
          {report.strengths.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {report.strengths.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-md bg-hs-green-soft px-2.5 py-1 text-xs font-semibold text-hs-green"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {t}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-hs-muted">
              No strengths assessed yet. Submit solutions to problems in any topic to build your real profile.
            </p>
          )}
        </div>

        <div className="rounded-lg border border-hs-border bg-white p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-hs-ink">
            <AlertCircle className="h-4 w-4 text-hs-amber" />
            Topics Needing Improvement (&lt; 80% accuracy)
          </h2>
          {report.needsImprovement.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {report.needsImprovement.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-md bg-hs-amber-soft px-2.5 py-1 text-xs font-semibold text-hs-amber"
                >
                  <Target className="h-3.5 w-3.5" />
                  {t}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs text-hs-muted">
              {report.problemsAttempted > 0
                ? 'All assessed topics are currently at or above 80% test accuracy!'
                : 'No topics assessed yet.'}
            </p>
          )}
        </div>
      </section>

      {/* Topic Progress Bars + Chart */}
      <section className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="rounded-lg border border-hs-border bg-white p-5 lg:col-span-7">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-bold text-hs-ink">Accuracy by Core Topic</h2>
            <span className="text-[11px] text-hs-muted">
              Passed tests ÷ attempted tests
            </span>
          </div>

          <div className="mt-4 space-y-3.5">
            {report.topicMetrics.map((m) => (
              <div key={m.topic}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-hs-ink">{m.topic}</span>
                  {m.assessed ? (
                    <span className="font-mono text-[11px] font-semibold text-hs-slate">
                      {m.accuracyPercent}% ({m.passedTests}/{m.attemptedTests} tests)
                    </span>
                  ) : (
                    <span className="rounded bg-hs-canvas px-1.5 py-0.5 text-[11px] font-medium text-hs-muted">
                      Not assessed
                    </span>
                  )}
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-hs-nav-active">
                  {m.assessed && m.accuracyPercent !== null && (
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-300',
                        m.accuracyPercent >= 80
                          ? 'bg-hs-green'
                          : m.accuracyPercent >= 50
                            ? 'bg-hs-amber'
                            : 'bg-hs-red'
                      )}
                      style={{ width: `${m.accuracyPercent}%` }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-hs-border bg-white p-5 lg:col-span-5">
          <h2 className="text-sm font-bold text-hs-ink">Topic Coverage Chart</h2>
          <p className="mt-0.5 text-[11px] text-hs-muted">
            Unassessed topics remain at 0 (no artificial scores).
          </p>
          <div className="mt-4 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 28 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4E7EC" vertical={false} />
                <XAxis
                  dataKey="topic"
                  tick={{ fontSize: 10, fill: '#4B5563' }}
                  angle={-30}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: '#6B7280' }}
                />
                <Tooltip
                  formatter={(value: number, _name, props) => {
                    const item = props.payload as { assessed: boolean; fullTopic: string };
                    return [item.assessed ? `${value}%` : 'Not assessed', item.fullTopic];
                  }}
                  contentStyle={{
                    fontSize: '12px',
                    borderRadius: '6px',
                    border: '1px solid #E4E7EC',
                  }}
                />
                <Bar dataKey="accuracy" fill="#0F1115" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Deterministic Next 3 Recommendations */}
      <section className="mt-5 rounded-lg border border-hs-border bg-white p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-hs-ink">
              Recommended Next Challenges
            </h2>
            <p className="mt-0.5 text-xs text-hs-slate">{recSummary}</p>
          </div>
          <span className="text-[11px] font-medium text-hs-muted">
            Deterministic rule-based ranking
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {recommendations.map((rec) => (
            <div
              key={rec.challenge.id}
              className="flex flex-col justify-between rounded-md border border-hs-border bg-hs-canvas/60 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold text-hs-ink">{rec.companyName}</span>
                  <span className="rounded border border-hs-border bg-white px-1.5 py-0.5 font-semibold text-hs-slate">
                    {rec.challenge.difficulty}
                  </span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-hs-ink">
                  {rec.challenge.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-hs-slate">
                  {rec.reason}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] text-hs-muted">
                  <span className="rounded bg-white px-1.5 py-0.5 border border-hs-border font-medium text-hs-ink">
                    {rec.focusTopic}
                  </span>
                  <span>~{rec.challenge.estimatedMinutes} min</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartChallenge(rec.challenge)}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-hs-ink px-3 py-2 text-xs font-semibold text-white hover:bg-hs-ink-soft"
              >
                Start Practice
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {report.problemsAttempted === 0 && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={onGoToJobs}
              className="text-xs font-semibold text-hs-blue hover:underline"
            >
              Or return to Jobs to browse all 10 company practice sets
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
