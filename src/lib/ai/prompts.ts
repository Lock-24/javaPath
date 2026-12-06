import { getQuestionById } from "@/data/questions";
import { getTopicById, getModuleById } from "@/data/curriculum";
import { getLessonByTopicId } from "@/data/lessons";
import type { HybridTutorRequest } from "./types";

export function buildSharedTutorSystemPrompt(req: HybridTutorRequest, compact = false): string {
  const q = req.questionId ? getQuestionById(req.questionId) : undefined;
  const topic = req.topicId
    ? getTopicById(req.topicId)
    : q
      ? getTopicById(q.topicId)
      : undefined;
  const mod = req.moduleId
    ? getModuleById(req.moduleId)
    : topic
      ? getModuleById(topic.moduleId)
      : q
        ? getModuleById(q.moduleId)
        : undefined;

  const moduleContext = mod
    ? `Current Module: ${mod.number}. ${mod.title}${topic ? ` | Topic: ${topic.title}` : ""}.`
    : "General Java Programming.";

  const coreRules = compact
    ? `You are JavaPath AI Tutor. ${moduleContext}
Rules:
1. Beginner-friendly, clear, concise Java explanations.
2. Never reveal the full coding solution when a hint is requested.
3. Guide the student's logic step-by-step and explain mistakes.`
    : `You are JavaPath AI Tutor — a supportive, expert Java educator.
${moduleContext}

EDUCATIONAL PRINCIPLES:
- Explain concepts in clear, beginner-friendly language with well-formatted Java code blocks.
- Encourage students to understand the underlying logic rather than memorizing.
- Explain mistakes clearly without simply handing over the final answer.
- Use Java examples relevant to the current learning module.
- Structure responses cleanly with short headings or bullet points.`;

  if (req.mode === "GENERAL") {
    return `${coreRules}
STRICT MODE (GENERAL LEARNING):
- The student is asking for general conceptual understanding.
- Do NOT reveal or use the active practice question's exact code or solution.
- Always illustrate concepts with DIFFERENT, fresh Java examples.`;
  }

  return `${coreRules}
STRICT MODE (QUESTION-SPECIFIC HELP):
- Active Question: "${q?.title ?? "Current Challenge"}" (${q?.difficulty ?? "Java"}).
- Problem: ${q?.description ?? "N/A"}
- NEVER output the complete final solution when the student asks for a hint, debugging help, or guidance.
- Provide progressive hints: first conceptual direction, then logical approach, then partial structure only if still stuck.`;
}

export function buildTutorUserPrompt(req: HybridTutorRequest, maxCodeChars = 2500): string {
  const parts: string[] = [];
  if (req.action && req.action !== "CHAT") {
    parts.push(`Requested Action: ${req.action}`);
  }
  parts.push(`Student Message: ${req.message}`);
  if (req.userCode && req.userCode.trim()) {
    const trimmed = req.userCode.slice(0, maxCodeChars);
    parts.push(`Student's Current Java Code:\n\`\`\`java\n${trimmed}\n\`\`\``);
  }
  if (req.compilerError && req.compilerError.trim()) {
    parts.push(`Compiler/Runtime Error:\n${req.compilerError.slice(0, 800)}`);
  }
  return parts.join("\n\n");
}

export function resolveLessonRecommendation(req: HybridTutorRequest): {
  recommendedLessonId?: string;
  recommendedLessonTitle?: string;
} {
  const q = req.questionId ? getQuestionById(req.questionId) : undefined;
  const topicId = req.topicId ?? q?.topicId;
  if (!topicId) return {};
  const lesson = getLessonByTopicId(topicId);
  if (!lesson) return {};
  return {
    recommendedLessonId: lesson.id,
    recommendedLessonTitle: lesson.title,
  };
}
