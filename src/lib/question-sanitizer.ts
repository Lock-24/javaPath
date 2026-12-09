import { ALL_QUESTIONS, getQuestionById } from "@/data/questions";
import {
  isCodingFormat,
  type PublicQuestion,
  type QuestionSummary,
  type TopicQuestionNav,
} from "./question-utils";
import type { Question } from "@/types";

export function toPublicQuestion(q: Question): PublicQuestion {
  const coding = isCodingFormat(q.format);
  const publicCases = q.testCases
    .map((tc, i) => ({
      index: i + 1,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      description: tc.description,
      isHidden: Boolean(tc.isHidden),
    }))
    .filter((tc) => !tc.isHidden)
    .map(({ index, input, expectedOutput, description }) => ({
      index,
      input,
      expectedOutput,
      description,
    }));

  const hiddenCount = q.testCases.filter((tc) => tc.isHidden).length;

  return {
    id: q.id,
    moduleId: q.moduleId,
    topicId: q.topicId,
    difficulty: q.difficulty,
    format: q.format,
    title: q.title,
    description: q.description,
    codeSnippet: q.codeSnippet,
    starterCode: q.starterCode,
    options: q.options,
    inputFormat: q.inputFormat,
    outputFormat: q.outputFormat,
    constraints: q.constraints,
    // Non-coding formats (MCQ, PREDICT_OUTPUT, CONCEPTUAL) must never expose answers in Sample Output
    sampleInput: coding ? q.sampleInput : "N/A",
    sampleOutput: coding ? q.sampleOutput : "N/A",
    sampleTestCases: coding ? publicCases : [],
    totalTestCases: coding ? q.testCases.length : 0,
    hiddenTestCasesCount: coding ? hiddenCount : 0,
    hints: q.hints,
    relatedConcepts: q.relatedConcepts,
    xpReward: q.xpReward,
  };
}

export function toQuestionSummary(q: Question): QuestionSummary {
  return {
    id: q.id,
    moduleId: q.moduleId,
    topicId: q.topicId,
    difficulty: q.difficulty,
    format: q.format,
    title: q.title,
    description: q.description,
    xpReward: q.xpReward,
    relatedConcepts: q.relatedConcepts,
  };
}

export function getPublicQuestionById(id: string): PublicQuestion | undefined {
  const q = getQuestionById(id);
  return q ? toPublicQuestion(q) : undefined;
}

export function getTopicQuestionNav(topicId: string, currentId: string): TopicQuestionNav {
  const list = ALL_QUESTIONS.filter((q) => q.topicId === topicId);
  const idx = list.findIndex((q) => q.id === currentId);
  return {
    prevQuestionId: idx > 0 ? list[idx - 1].id : null,
    nextQuestionId: idx >= 0 && idx < list.length - 1 ? list[idx + 1].id : null,
    currentIndex: idx >= 0 ? idx + 1 : 1,
    totalInTopic: list.length,
    topicQuestions: list.map((q) => ({
      id: q.id,
      title: q.title,
      difficulty: q.difficulty,
      format: q.format,
    })),
  };
}
