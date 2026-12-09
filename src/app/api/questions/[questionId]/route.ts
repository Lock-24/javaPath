import { NextRequest, NextResponse } from "next/server";
import { getQuestionById } from "@/data/questions";
import { getTopicQuestionNav, toPublicQuestion } from "@/lib/question-sanitizer";
import { withServerTiming } from "@/lib/perf-server";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ questionId: string }> }
) {
  return withServerTiming("api/questions/[questionId]#GET", async () => {
    const { questionId } = await context.params;
    const raw = getQuestionById(questionId);
    if (!raw) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }
    return NextResponse.json({
      question: toPublicQuestion(raw),
      nav: getTopicQuestionNav(raw.topicId, raw.id),
    });
  });
}
