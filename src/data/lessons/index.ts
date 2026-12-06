import type { Lesson } from "@/types";
import { LESSONS_PART_1 } from "./part1";
import { LESSONS_PART_2 } from "./part2";
import { LESSONS_PART_3 } from "./part3";
import { LESSONS_PART_4 } from "./part4";

export const ALL_LESSONS: Lesson[] = [
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
  ...LESSONS_PART_3,
  ...LESSONS_PART_4,
];

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getLessonByTopicId(topicId: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.topicId === topicId);
}

export function getLessonsByModuleId(moduleId: string): Lesson[] {
  return ALL_LESSONS.filter((l) => l.moduleId === moduleId);
}

