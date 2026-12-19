export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type TrackedTopic =
  | 'Arrays'
  | 'Strings'
  | 'Hash Maps'
  | 'Linked Lists'
  | 'Trees'
  | 'Graphs'
  | 'Dynamic Programming'
  | 'Sorting'
  | 'Recursion';

export const ALL_TRACKED_TOPICS: TrackedTopic[] = [
  'Arrays',
  'Strings',
  'Hash Maps',
  'Linked Lists',
  'Trees',
  'Graphs',
  'Dynamic Programming',
  'Sorting',
  'Recursion',
];

export type SourceCategory =
  | 'Candidate-reported interview problem'
  | 'Similar practice problem'
  | 'Role-related exercise';

export type SupportedLanguage = 'python';

export type PlannedLanguage = 'cpp' | 'java' | 'javascript';

export type ComparisonMode =
  | 'exact'
  | 'float_tol'
  | 'unordered_string_lists'
  | 'unordered_ints'
  | 'matrix_exact';

export interface SourceMetadata {
  company: string;
  position: string;
  interviewYear: string;
  region: string;
  sourceUrl: string;
  sourceLabel: string;
  dateResearched: string;
  directOrSimilar: 'Directly reported' | 'Similar pattern' | 'Role-related';
  recommendationReason: string;
  leetcodeUrl?: string;
  leetcodeLabel?: string;
}

export interface TestCase {
  id: string;
  label: string;
  args: unknown[];
  expected: unknown;
  isBoundary?: boolean;
  displayInput: string;
  displayExpected: string;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface FollowUpQuestion {
  id: string;
  question: string;
  sampleGuidance: string;
  keywords: string[];
}

export interface CodingChallenge {
  id: string;
  companyId: string;
  title: string;
  difficulty: Difficulty;
  topics: TrackedTopic[];
  estimatedMinutes: number;
  sourceCategory: SourceCategory;
  sourceMetadata: SourceMetadata;
  description: string;
  simpleExplanation: string;
  examples: ProblemExample[];
  constraints: string[];
  functionName: string;
  starterCode: string;
  hints: [string, string, string];
  exampleWalkthrough: string;
  referenceSolution: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  visibleTests: TestCase[];
  hiddenTests: TestCase[];
  comparisonMode?: ComparisonMode;
  /** Optional custom Python wrapper snippet converting JSON args to domain objects and return value back */
  pythonSetupCode?: string;
  pythonInvokeTemplate?: string;
  followUpQuestions: FollowUpQuestion[];
}

export interface CompanyInfo {
  id: string;
  name: string;
  shortName: string;
  industry: string;
  size: string;
  hq: string;
  website: string;
  logoColor: string;
  logoTextColor: string;
  tagline: string;
  interviewStyleNote: string;
}

export interface JobListing {
  id: string;
  companyId: string;
  title: string;
  compensation: string;
  compensationType: 'Hourly' | 'Monthly';
  location: string;
  workMode: 'On-site' | 'Hybrid' | 'Remote';
  duration: string;
  term: string;
  deadline: string;
  postedAgo: string;
  applicantsNote: string;
  summary: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredQualifications: string[];
  majorMatch: string[];
  matchLabel: string;
  estimatedPracticeMinutes: number;
  sponsorship: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  initials: string;
  school: string;
  major: string;
  gradYear: string;
  gpa: string;
  location: string;
  email: string;
  skills: string[];
  isFictional: true;
}

export interface TestResult {
  testId: string;
  label: string;
  isHidden: boolean;
  isBoundary: boolean;
  passed: boolean;
  inputDisplay: string;
  expectedDisplay: string;
  actualDisplay: string;
  error?: string;
  runtimeMs: number;
}

export interface ExecutionResult {
  status:
    | 'ok'
    | 'syntax_error'
    | 'runtime_error'
    | 'timeout'
    | 'load_error'
    | 'validation_error';
  results: TestResult[];
  stdout: string;
  errorMessage?: string;
  friendlyHint?: string;
  totalRuntimeMs: number;
  passedCount: number;
  totalCount: number;
}

export interface SubmissionRecord {
  id: string;
  challengeId: string;
  companyId: string;
  timestamp: number;
  language: SupportedLanguage;
  code: string;
  passedCount: number;
  totalCount: number;
  allPassed: boolean;
  assisted: boolean;
  hintsUsed: number;
  timeSpentSeconds: number;
  mode: 'practice' | 'mock';
  runtimeMs: number;
  isSubmission: boolean;
  failedTopics: TrackedTopic[];
  testResults: TestResult[];
}

export interface ChallengeProgress {
  challengeId: string;
  companyId: string;
  savedCode: string;
  solved: boolean;
  solvedIndependently: boolean;
  usedExampleSolution: boolean;
  savedForLater: boolean;
  attempts: number;
  hintsUsed: number;
  bestPassedCount: number;
  totalTestCount: number;
  latestPassedCount: number;
  latestTotalCount: number;
  timeSpentSeconds: number;
  lastAttemptAt: number | null;
  submissions: SubmissionRecord[];
}

export interface MockInterviewSession {
  id: string;
  companyId: string;
  jobTitle: string;
  language: SupportedLanguage;
  difficulty: Difficulty | 'Mixed';
  durationMinutes: 15 | 30 | 45 | 60;
  challengeIds: string[];
  currentIndex: number;
  startedAt: number;
  endsAt: number;
  completed: boolean;
  followUpResponses: Record<string, Record<string, string>>;
  attemptsByChallenge: Record<string, number>;
  completedChallengeIds: string[];
}

export interface ApplicationRecord {
  jobId: string;
  companyId: string;
  submittedAt: number;
  resumeFileName: string;
  note: string;
  isFictional: true;
}

export interface TopicMetric {
  topic: TrackedTopic;
  assessed: boolean;
  passedTests: number;
  attemptedTests: number;
  accuracyPercent: number | null;
  solvedChallenges: number;
  totalChallenges: number;
}

export interface PerformanceReportData {
  scopeLabel: string;
  companyId?: string;
  problemsAttempted: number;
  problemsSolved: number;
  problemsSolvedIndependently: number;
  totalAssignedProblems: number;
  completionPercent: number;
  testCasesPassed: number;
  testCasesAttempted: number;
  overallTestAccuracy: number | null;
  timeSpentSeconds: number;
  totalAttempts: number;
  hintsUsed: number;
  assistedCount: number;
  topicMetrics: TopicMetric[];
  strengths: TrackedTopic[];
  needsImprovement: TrackedTopic[];
}

export interface RecommendationItem {
  challenge: CodingChallenge;
  companyName: string;
  jobId: string;
  reason: string;
  priorityScore: number;
  focusTopic: TrackedTopic;
}

export type AppView = 'jobs' | 'practice' | 'progress' | 'report' | 'saved';

export interface PersistedState {
  version: number;
  savedJobIds: string[];
  applications: Record<string, ApplicationRecord>;
  progressByChallenge: Record<string, ChallengeProgress>;
  activeMockSession: MockInterviewSession | null;
  lastMockReportCompanyId: string | null;
  editorTheme: 'vs-light' | 'vs-dark';
  editorFontSize: number;
}
