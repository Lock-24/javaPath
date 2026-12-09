import type { Difficulty, Question, QuestionFormat } from "@/types";
import { QUESTIONS_PART_1 } from "./part1";
import { QUESTIONS_PART_2 } from "./part2";
import { QUESTIONS_PART_3 } from "./part3";
import { QUESTIONS_MOD_01_04 } from "./mod01-04";
import { QUESTIONS_MOD_05_08 } from "./mod05-08";
import { QUESTIONS_MOD_09_14 } from "./mod09-14";

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_MOD_01_04,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_MOD_05_08,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_MOD_09_14,
];

const QUESTION_MAP = new Map<string, Question>(ALL_QUESTIONS.map((q) => [q.id, q]));

export function getQuestionById(id: string): Question | undefined {
  return QUESTION_MAP.get(id);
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
