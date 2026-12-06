export type Difficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type LearningMode = "GUIDED" | "PRACTICE";

export type UserRole = "ADMIN" | "USER";
export type AccountStatus = "ACTIVE" | "SUSPENDED";

export type QuestionFormat =
  | "MCQ"
  | "PREDICT_OUTPUT"
  | "FIND_ERROR"
  | "COMPLETE_CODE"
  | "WRITE_PROGRAM"
  | "DEBUG_PROGRAM"
  | "CONCEPTUAL"
  | "REAL_WORLD";

export interface LessonCodeExample {
  title: string;
  code: string;
  lineByLine: { line: string; explanation: string }[];
  expectedOutput: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  chapterId: string;
  topicId: string;
  title: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  prerequisites: string[];
  introduction: string;
  simpleExplanation: string;
  whyItMatters: string;
  syntax: string;
  codeExamples: LessonCodeExample[];
  realWorldApplications: string[];
  visualExplanation: {
    summary: string;
    diagramType: "flow" | "memory" | "table" | "hierarchy";
    nodes: { label: string; detail: string }[];
    visualizationId?: string;
  };
  commonMistakes: { mistake: string; fix: string }[];
  interviewConcepts: string[];
  quickRevisionNotes: string[];
  relatedQuestionIds: string[];
}

export interface Topic {
  id: string;
  moduleId: string;
  chapterId: string;
  title: string;
  order: number;
  difficulty: Difficulty;
  lessonId: string;
}

export interface Chapter {
  id: string;
  moduleId: string;
  title: string;
  order: number;
  topics: Topic[];
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  description: string;
  milestoneTitle: string;
  estimatedHours: number;
  prerequisites: string[];
  chapters: Chapter[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  description?: string;
}

export interface HintSet {
  hint1: string;
  hint2: string;
  hint3: string;
}

export interface Question {
  id: string;
  moduleId: string;
  topicId: string;
  difficulty: Difficulty;
  format: QuestionFormat;
  title: string;
  description: string;
  codeSnippet?: string;
  starterCode?: string;
  options?: string[];
  correctOptionIndex?: number;
  expectedTextAnswer?: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  sampleInput: string;
  sampleOutput: string;
  testCases: TestCase[];
  hints: HintSet;
  detailedExplanation: string;
  optimizedSolution: string;
  relatedConcepts: string[];
  xpReward: number;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  accountStatus: AccountStatus;
  preferredMode: LearningMode;
  theme: "dark" | "light";
  xp: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  weeklyGoal: number;
  createdAt: string;
}

export interface TopicPerformance {
  topicId: string;
  topicTitle: string;
  moduleId: string;
  attempted: number;
  solved: number;
  accuracy: number;
}

export interface RecommendationItem {
  type: "LESSON" | "QUESTION" | "REVISION";
  title: string;
  reason: string;
  targetId: string;
  moduleId: string;
  topicId: string;
  difficulty: Difficulty;
  priority: "HIGH" | "MEDIUM" | "LOW";
}

export interface VisualizationStep {
  stepNumber: number;
  title: string;
  explanation: string;
  activeLine: number;
  stackFrames?: {
    method: string;
    variables: { name: string; type: string; value: string; highlight?: boolean }[];
  }[];
  heapObjects?: {
    id: string;
    label: string;
    type: string;
    fields: { name: string; value: string }[];
    highlight?: boolean;
  }[];
  arrayCells?: {
    name: string;
    cells: { index: string; value: string; active?: boolean }[];
  }[];
  stringPool?: {
    literal: string;
    address: string;
    refs: string[];
    active?: boolean;
  }[];
  threads?: {
    name: string;
    state: "NEW" | "RUNNABLE" | "RUNNING" | "BLOCKED" | "WAITING" | "TIMED_WAITING" | "TERMINATED";
    note: string;
  }[];
  consoleOutput?: string;
}

export interface VisualizationScenario {
  id: string;
  title: string;
  category: string;
  moduleId: string;
  description: string;
  code: string;
  steps: VisualizationStep[];
}
