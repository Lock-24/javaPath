import { ALL_LESSONS, getLessonByTopicId } from "@/data/lessons";
import { getQuestionById } from "@/data/questions";
import { getTopicById } from "@/data/curriculum";
import { resolveLessonRecommendation } from "./prompts";
import type { HybridTutorRequest, HybridTutorResult } from "./types";

const ERROR_REFERENCE: { pattern: RegExp; title: string; guide: string }[] = [
  {
    pattern: /cannot find symbol/i,
    title: "Compiler Error: `cannot find symbol`",
    guide:
      "Java cannot find a variable, method, or class name.\n- Check spelling and capitalization (Java is case-sensitive).\n- Ensure the variable is declared in the current `{}` block.\n- Add missing imports such as `import java.util.Scanner;` or `import java.util.Arrays;`.",
  },
  {
    pattern: /';' expected/i,
    title: "Compiler Error: `';' expected`",
    guide: "A semicolon `;` is missing at the end of the statement on or just above the reported line.",
  },
  {
    pattern: /reached end of file while parsing/i,
    title: "Compiler Error: Missing closing brace `}`",
    guide: "Every `{` for a class, method, `if`, or loop must have a matching `}`.",
  },
  {
    pattern: /missing return statement/i,
    title: "Compiler Error: `missing return statement`",
    guide: "A non-`void` method must `return` a value on **every** execution path, including `else`.",
  },
  {
    pattern: /incompatible types/i,
    title: "Compiler Error: `incompatible types`",
    guide: "The assigned or returned value's type does not match the declared type (e.g., `double` into `int` needs `(int)` cast, or `String` vs `int`).",
  },
  {
    pattern: /ArrayIndexOutOfBoundsException/i,
    title: "Runtime Error: `ArrayIndexOutOfBoundsException`",
    guide: "You accessed an array index `< 0` or `>= array.length`. Valid indices are `0` to `array.length - 1`.",
  },
  {
    pattern: /NullPointerException/i,
    title: "Runtime Error: `NullPointerException`",
    guide: "You called a method or accessed a field on a `null` reference. Initialize objects with `new` or guard with `if (obj != null)`.",
  },
  {
    pattern: /ArithmeticException/i,
    title: "Runtime Error: `ArithmeticException`",
    guide: "Usually caused by integer division by zero (`a / 0`). Check `if (b != 0)` before dividing.",
  },
  {
    pattern: /NumberFormatException/i,
    title: "Runtime Error: `NumberFormatException`",
    guide: "`Integer.parseInt(...)` or `Double.parseDouble(...)` received a string that is not a valid number.",
  },
];

function diagnoseErrorOffline(err: string): string {
  for (const item of ERROR_REFERENCE) {
    if (item.pattern.test(err)) {
      return `**[Knowledge Assistant — Offline Error Reference]**\n\n**${item.title}**\n${item.guide}`;
    }
  }
  return `**[Knowledge Assistant — Offline Error Reference]**\n\nError reported:\n\`${err.slice(0, 260)}\`\n\nCheck the reported line number for syntax, missing semicolons/braces, variable types, or array bounds.`;
}

function findMatchingLesson(query: string) {
  const q = query.toLowerCase();
  return ALL_LESSONS.find((l) => {
    const hay = `${l.title} ${l.introduction} ${l.quickRevisionNotes.join(" ")}`.toLowerCase();
    const keywords = q.split(/\s+/).filter((w) => w.length >= 4);
    return keywords.some((kw) => hay.includes(kw));
  });
}

export function runKnowledgeAssistant(
  req: HybridTutorRequest,
  fallbackReason?: string
): HybridTutorResult {
  const q = req.questionId ? getQuestionById(req.questionId) : undefined;
  const topic = req.topicId
    ? getTopicById(req.topicId)
    : q
      ? getTopicById(q.topicId)
      : undefined;
  const topicLesson = topic ? getLessonByTopicId(topic.id) : undefined;
  const rec = resolveLessonRecommendation(req);

  const header = `*[Built-in Offline Java Knowledge Assistant — Non-Generative Reference]*\n\n`;

  if (req.compilerError && req.compilerError.trim()) {
    return {
      reply: diagnoseErrorOffline(req.compilerError),
      source: "KNOWLEDGE_ASSISTANT",
      isFallback: Boolean(fallbackReason),
      fallbackReason,
      ...rec,
    };
  }

  if (req.mode === "QUESTION_HELP" && q) {
    if (req.action === "HINT") {
      return {
        reply:
          header +
          `**Progressive Hint for "${q.title}"** *(solution remains hidden)*:\n` +
          `- **Conceptual Direction:** ${q.hints.hint1}\n` +
          `- **Logical Approach:** ${q.hints.hint2}\n\n` +
          `Try applying this logic and run your code to verify!`,
        source: "KNOWLEDGE_ASSISTANT",
        isFallback: Boolean(fallbackReason),
        fallbackReason,
        ...rec,
      };
    }

    if (req.action === "LINE_BY_LINE" && req.userCode) {
      const lines = req.userCode
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith("//"))
        .slice(0, 8);
      const breakdown = lines.map((l, i) => `${i + 1}. \`${l}\``).join("\n");
      return {
        reply:
          header +
          `**Code Structure Checklist for "${q.title}":**\n${breakdown}\n\n` +
          `Verify your input matches \`${q.inputFormat}\` and your output matches \`${q.outputFormat}\`.`,
        source: "KNOWLEDGE_ASSISTANT",
        isFallback: Boolean(fallbackReason),
        fallbackReason,
        ...rec,
      };
    }

    if (req.action === "ALTERNATIVE") {
      return {
        reply:
          header +
          `**Related Concepts for "${q.title}":**\n` +
          `- Key concepts: ${q.relatedConcepts.join(", ")}\n` +
          `- Approach tip: ${q.hints.hint2}`,
        source: "KNOWLEDGE_ASSISTANT",
        isFallback: Boolean(fallbackReason),
        fallbackReason,
        ...rec,
      };
    }

    return {
      reply:
        header +
        `**Question Reference — ${q.title}** (${q.difficulty})\n\n` +
        `- **Goal:** ${q.description}\n` +
        `- **Hint 1:** ${q.hints.hint1}\n` +
        `- **Constraints:** ${q.constraints}`,
      source: "KNOWLEDGE_ASSISTANT",
      isFallback: Boolean(fallbackReason),
      fallbackReason,
      ...rec,
    };
  }

  // General learning lookup from cached curriculum & lessons
  const matchedLesson = topicLesson ?? findMatchingLesson(req.message);
  if (matchedLesson) {
    const ex = matchedLesson.codeExamples[0];
    return {
      reply:
        header +
        `**${matchedLesson.title}**\n\n` +
        `${matchedLesson.simpleExplanation}\n\n` +
        `**Syntax:**\n\`\`\`java\n${matchedLesson.syntax}\n\`\`\`\n\n` +
        (ex
          ? `**Example (${ex.title}):**\n\`\`\`java\n${ex.code}\n\`\`\`\n\n`
          : "") +
        `**Quick Revision Notes:**\n` +
        matchedLesson.quickRevisionNotes.map((n) => `- ${n}`).join("\n"),
      source: "KNOWLEDGE_ASSISTANT",
      isFallback: Boolean(fallbackReason),
      fallbackReason,
      recommendedLessonId: matchedLesson.id,
      recommendedLessonTitle: matchedLesson.title,
    };
  }

  return {
    reply:
      header +
      `I couldn't find an exact lesson match for **"${req.message.slice(0, 70)}"**, ` +
      `so here is a general Java checklist:\n` +
      `- Check types (\`int\`, \`long\`, \`double\`, \`String\`, \`boolean\`).\n` +
      `- Remember String comparison uses \`.equals()\`, not \`==\`.\n` +
      `- Array indices run from \`0\` to \`arr.length - 1\`.\n` +
      `- Try asking about a specific topic like *loops*, *arrays*, *String pool*, *inheritance*, *exceptions*, or *threads*.`,
    source: "KNOWLEDGE_ASSISTANT",
    isFallback: Boolean(fallbackReason),
    fallbackReason,
    ...rec,
  };
}
