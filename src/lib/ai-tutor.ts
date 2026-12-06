import { getQuestionById } from "@/data/questions";
import { getLessonById, getLessonByTopicId } from "@/data/lessons";
import { getTopicById } from "@/data/curriculum";

export interface TutorRequest {
  mode: "GENERAL" | "QUESTION_HELP";
  message: string;
  questionId?: string;
  topicId?: string;
  userCode?: string;
  compilerError?: string;
  action?: "EXPLAIN_CONCEPT" | "EXPLAIN_ERROR" | "LINE_BY_LINE" | "HINT" | "ALTERNATIVE" | "SIMILAR_QUESTION";
}

export interface TutorResponse {
  reply: string;
  mode: "GENERAL" | "QUESTION_HELP";
  provider: "openai" | "gemini" | "javapath-tutor";
  recommendedLessonId?: string;
  recommendedLessonTitle?: string;
}

function buildSystemPrompt(req: TutorRequest): string {
  const base = `You are JavaPath AI Tutor — a supportive, expert Java educator.
Keep explanations clear, concise, and beginner-friendly with well-formatted Java code blocks.`;

  if (req.mode === "GENERAL") {
    return `${base}
STRICT RULE (GENERAL LEARNING MODE):
- The student is asking for general conceptual understanding.
- Do NOT use or spoil the current practice problem's exact code or solution.
- Always illustrate concepts with DIFFERENT, fresh Java examples.`;
  }

  const q = req.questionId ? getQuestionById(req.questionId) : undefined;
  return `${base}
STRICT RULE (QUESTION-SPECIFIC HELP MODE):
- The student explicitly asked for help on question "${q?.title ?? "current problem"}".
- Problem: ${q?.description ?? "N/A"}
- NEVER output the complete final solution when the student asks for a hint or guidance.
- Guide them step-by-step with conceptual direction, logical approach, or debugging clues.`;
}

async function callOpenAI(systemPrompt: string, userPrompt: string): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.4,
        max_tokens: 700,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}

async function callGemini(systemPrompt: string, userPrompt: string): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 700 },
        }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    return data.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
  } catch {
    return null;
  }
}

function diagnoseCompilerError(err: string): string {
  if (/cannot find symbol/i.test(err)) {
    return "**Compiler Error: `cannot find symbol`**\nJava doesn't recognize a variable, method, or class name.\n- Check for typos or capitalization differences (Java is case-sensitive).\n- Ensure the variable is declared in the current `{}` scope.\n- If using `Scanner`, `Arrays`, or `ArrayList`, make sure you added `import java.util.*;`.";
  }
  if (/';' expected/i.test(err)) {
    return "**Compiler Error: `';' expected`**\nA semicolon is missing at the end of a statement on or just before the reported line.";
  }
  if (/reached end of file while parsing/i.test(err)) {
    return "**Compiler Error: Missing closing brace `}`**\nYou opened a `{` for a class, method, or loop without closing it.";
  }
  if (/missing return statement/i.test(err)) {
    return "**Compiler Error: `missing return statement`**\nA non-`void` method must `return` a value on **every** possible branch (including `else`).";
  }
  if (/incompatible types/i.test(err)) {
    return "**Compiler Error: `incompatible types`**\nYou're assigning or returning a value whose type doesn't match (e.g., `double` into `int` without an explicit `(int)` cast, or `String` into `int`).";
  }
  if (/ArrayIndexOutOfBoundsException/i.test(err)) {
    return "**Runtime Error: `ArrayIndexOutOfBoundsException`**\nYour code accessed an index `< 0` or `>= array.length`. Remember valid indices are `0` to `array.length - 1`.";
  }
  if (/NullPointerException/i.test(err)) {
    return "**Runtime Error: `NullPointerException`**\nYou called a method or accessed a field on a `null` reference. Check that your object is initialized with `new` before using it.";
  }
  if (/ArithmeticException/i.test(err)) {
    return "**Runtime Error: `ArithmeticException`**\nUsually caused by integer division by zero (`x / 0`). Guard with `if (divisor != 0)` before dividing.";
  }
  if (/NumberFormatException/i.test(err)) {
    return "**Runtime Error: `NumberFormatException`**\n`Integer.parseInt()` received text that isn't a valid integer.";
  }
  return `**Error Diagnosis:**\n\`${err.slice(0, 300)}\`\nCheck the line number mentioned in the error message for syntax, types, or boundary conditions.`;
}

function localTutorReply(req: TutorRequest): TutorResponse {
  const q = req.questionId ? getQuestionById(req.questionId) : undefined;
  const topic = req.topicId
    ? getTopicById(req.topicId)
    : q
      ? getTopicById(q.topicId)
      : undefined;
  const lesson = topic ? getLessonByTopicId(topic.id) : undefined;

  if (req.compilerError && req.compilerError.trim()) {
    return {
      reply: diagnoseCompilerError(req.compilerError),
      mode: req.mode,
      provider: "javapath-tutor",
      recommendedLessonId: lesson?.id,
      recommendedLessonTitle: lesson?.title,
    };
  }

  if (req.mode === "QUESTION_HELP" && q) {
    if (req.action === "HINT") {
      return {
        reply: `**Guided Hint for "${q.title}"** *(without spoiling the solution)*:\n\n1. **Concept:** ${q.hints.hint1}\n2. **Approach:** ${q.hints.hint2}\n\nTry updating your code with this direction and click **Run Code** to test!`,
        mode: "QUESTION_HELP",
        provider: "javapath-tutor",
        recommendedLessonId: lesson?.id,
        recommendedLessonTitle: lesson?.title,
      };
    }

    if (req.action === "LINE_BY_LINE" && req.userCode) {
      const lines = req.userCode
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith("//"))
        .slice(0, 8);
      const breakdown = lines
        .map((l, i) => `- **Line ${i + 1}:** \`${l}\``)
        .join("\n");
      return {
        reply: `**Line-by-Line Walkthrough of Your Code:**\n${breakdown}\n\nCheck that your input reading matches \`${q.inputFormat}\` and your output format matches \`${q.outputFormat}\`.`,
        mode: "QUESTION_HELP",
        provider: "javapath-tutor",
        recommendedLessonId: lesson?.id,
        recommendedLessonTitle: lesson?.title,
      };
    }

    if (req.action === "ALTERNATIVE") {
      return {
        reply: `**Alternative Ways to Think About "${q.title}":**\n- Related concepts: ${q.relatedConcepts.join(", ")}.\n- Consider whether you can simplify state variables, use an early \`return\`, or switch between an iterative loop and a helper method.`,
        mode: "QUESTION_HELP",
        provider: "javapath-tutor",
        recommendedLessonId: lesson?.id,
        recommendedLessonTitle: lesson?.title,
      };
    }

    return {
      reply: `**Question Help — ${q.title}**\n\n- **Goal:** ${q.description}\n- **Direction:** ${q.hints.hint1}\n- **Tip:** Double-check edge cases in constraints (\`${q.constraints}\`).`,
      mode: "QUESTION_HELP",
      provider: "javapath-tutor",
      recommendedLessonId: lesson?.id,
      recommendedLessonTitle: lesson?.title,
    };
  }

  // GENERAL LEARNING MODE (never uses current question's solution; uses fresh examples)
  const msg = req.message.toLowerCase();
  if (req.action === "SIMILAR_QUESTION") {
    return {
      reply: `**Practice Variation Idea (${topic?.title ?? "Java"}):**\nTry writing a small standalone program that reads \`n\` values from \`Scanner\`, filters them with a condition, and prints the count and sum. This builds the exact same muscle without repeating your active question!`,
      mode: "GENERAL",
      provider: "javapath-tutor",
      recommendedLessonId: lesson?.id,
      recommendedLessonTitle: lesson?.title,
    };
  }

  if (lesson) {
    const example = lesson.codeExamples[0];
    return {
      reply: `**Concept Guide: ${lesson.title}**\n\n${lesson.simpleExplanation}\n\n**Fresh Example (${example?.title ?? "Demo"}):**\n\`\`\`java\n${example?.code ?? lesson.syntax}\n\`\`\`\n\n**Key Takeaway:** ${lesson.quickRevisionNotes[0] ?? lesson.whyItMatters}`,
      mode: "GENERAL",
      provider: "javapath-tutor",
      recommendedLessonId: lesson.id,
      recommendedLessonTitle: lesson.title,
    };
  }

  if (msg.includes("string") || msg.includes("equals")) {
    return {
      reply: `**Strings in Java (General Example):**\nAlways compare \`String\` contents with \`.equals()\` rather than \`==\`:\n\`\`\`java\nString a = new String("Java");\nString b = "Java";\nSystem.out.println(a.equals(b)); // true\nSystem.out.println(a == b);      // false (different references)\n\`\`\``,
      mode: "GENERAL",
      provider: "javapath-tutor",
    };
  }

  if (msg.includes("loop") || msg.includes("for") || msg.includes("while")) {
    return {
      reply: `**Loops in Java (General Example):**\nUse \`for\` when you know the iteration count, and \`while\` when looping until a condition changes:\n\`\`\`java\nfor (int i = 1; i <= 3; i++) {\n    System.out.println("Step " + i);\n}\n\`\`\``,
      mode: "GENERAL",
      provider: "javapath-tutor",
    };
  }

  return {
    reply: `**JavaPath Tutor (General Learning Mode):**\nHere is a clean principle to keep in mind for **"${req.message.slice(0, 80)}"**:\n\n1. Break the problem into **input -> processing -> output**.\n2. Verify types (\`int\`, \`long\`, \`double\`, \`String\`) and boundary conditions (\`0\`, negative numbers, \`length - 1\`).\n3. Test with a small sample input first.\n\nAsk me about any specific Java topic (e.g. *recursion*, *inheritance*, *String pool*, *synchronized*) or paste a compiler error to diagnose it!`,
    mode: "GENERAL",
    provider: "javapath-tutor",
  };
}

export async function askAiTutor(req: TutorRequest): Promise<TutorResponse> {
  const systemPrompt = buildSystemPrompt(req);
  const userPrompt = [
    `Action: ${req.action ?? "CHAT"}`,
    `Student question: ${req.message}`,
    req.userCode ? `Student code:\n\`\`\`java\n${req.userCode}\n\`\`\`` : "",
    req.compilerError ? `Compiler/Runtime error:\n${req.compilerError}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  const openAiReply = await callOpenAI(systemPrompt, userPrompt);
  if (openAiReply) {
    const q = req.questionId ? getQuestionById(req.questionId) : undefined;
    const lesson = q ? getLessonByTopicId(q.topicId) : req.topicId ? getLessonById(req.topicId) : undefined;
    return {
      reply: openAiReply,
      mode: req.mode,
      provider: "openai",
      recommendedLessonId: lesson?.id,
      recommendedLessonTitle: lesson?.title,
    };
  }

  const geminiReply = await callGemini(systemPrompt, userPrompt);
  if (geminiReply) {
    const q = req.questionId ? getQuestionById(req.questionId) : undefined;
    const lesson = q ? getLessonByTopicId(q.topicId) : req.topicId ? getLessonById(req.topicId) : undefined;
    return {
      reply: geminiReply,
      mode: req.mode,
      provider: "gemini",
      recommendedLessonId: lesson?.id,
      recommendedLessonTitle: lesson?.title,
    };
  }

  return localTutorReply(req);
}
