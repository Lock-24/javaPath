import { NextRequest, NextResponse } from "next/server";
import { getQuestionById } from "@/data/questions";
import { getCurrentUser } from "@/lib/auth";
import { withServerTiming } from "@/lib/perf-server";

export async function POST(req: NextRequest) {
  return withServerTiming("api/questions/solution#POST", async () => {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await req.json()) as { questionId?: string; confirmReveal?: boolean };
    if (!body.questionId) {
      return NextResponse.json({ error: "questionId is required." }, { status: 400 });
    }
    if (!body.confirmReveal) {
      return NextResponse.json(
        { error: "Explicit confirmation is required to reveal the solution." },
        { status: 400 }
      );
    }

    const question = getQuestionById(body.questionId);
    if (!question) {
      return NextResponse.json({ error: "Question not found." }, { status: 404 });
    }

    const correctOption =
      question.format === "MCQ" &&
      question.options &&
      question.correctOptionIndex !== undefined
        ? question.options[question.correctOptionIndex]
        : undefined;

    return NextResponse.json({
      optimizedSolution: question.optimizedSolution,
      detailedExplanation: question.detailedExplanation,
      correctOption,
      expectedTextAnswer: question.expectedTextAnswer,
    });
  });
}
