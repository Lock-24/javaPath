import type { Difficulty, HintSet, QuestionFormat } from "@/types";

export function isCodingFormat(format: QuestionFormat): boolean {
  return (
    format === "WRITE_PROGRAM" ||
    format === "COMPLETE_CODE" ||
    format === "FIND_ERROR" ||
    format === "DEBUG_PROGRAM" ||
    format === "REAL_WORLD"
  );
}

export function formatDifficultyLabel(difficulty: Difficulty): string {
  if (difficulty === "BEGINNER") return "Easy";
  if (difficulty === "INTERMEDIATE") return "Medium";
  return "Hard";
}

export interface PublicTestCase {
  index: number;
  input: string;
  expectedOutput: string;
  description?: string;
}

/**
 * Sanitized question shape safe for client components & network responses.
 * Explicitly omits solution code, detailed explanation, MCQ answer index,
 * expected text answer, and hidden test cases.
 */
export interface PublicQuestion {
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
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  sampleInput: string;
  sampleOutput: string;
  sampleTestCases: PublicTestCase[];
  totalTestCases: number;
  hiddenTestCasesCount: number;
  hints: HintSet;
  relatedConcepts: string[];
  xpReward: number;
}

export interface QuestionSummary {
  id: string;
  moduleId: string;
  topicId: string;
  difficulty: Difficulty;
  format: QuestionFormat;
  title: string;
  description: string;
  xpReward: number;
  relatedConcepts: string[];
}

export interface TopicQuestionNav {
  prevQuestionId: string | null;
  nextQuestionId: string | null;
  currentIndex: number;
  totalInTopic: number;
  topicQuestions: {
    id: string;
    title: string;
    difficulty: Difficulty;
    format: QuestionFormat;
  }[];
}
