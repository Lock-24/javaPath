import type { Difficulty, Question, QuestionFormat } from "@/types";
import { QUESTIONS_PART_1 } from "./part1";
import { QUESTIONS_PART_2 } from "./part2";
import { QUESTIONS_PART_3 } from "./part3";

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
];

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

export function filterQuestions(filters: {
  moduleId?: string;
  topicId?: string;
  difficulty?: Difficulty;
  format?: QuestionFormat;
  search?: string;
}): Question[] {
  return ALL_QUESTIONS.filter((q) => {
    if (filters.moduleId && q.moduleId !== filters.moduleId) return false;
    if (filters.topicId && q.topicId !== filters.topicId) return false;
    if (filters.difficulty && q.difficulty !== filters.difficulty) return false;
    if (filters.format && q.format !== filters.format) return false;
    if (filters.search) {
      const s = filters.search.toLowerCase();
      const hay = `${q.title} ${q.description} ${q.relatedConcepts.join(" ")}`.toLowerCase();
      if (!hay.includes(s)) return false;
    }
    return true;
  });
}

export function isCodingFormat(format: QuestionFormat): boolean {
  return (
    format === "WRITE_PROGRAM" ||
    format === "COMPLETE_CODE" ||
    format === "FIND_ERROR" ||
    format === "DEBUG_PROGRAM" ||
    format === "REAL_WORLD"
  );
}

