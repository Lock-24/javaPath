import React from "react";
import Link from "next/link";
import { getQuestionById } from "@/data/questions";
import { getTopicQuestionNav, toPublicQuestion } from "@/lib/question-sanitizer";
import { QuestionWorkspace } from "@/components/QuestionWorkspace";

export default async function PracticeQuestionPage({
  params,
}: {
  params: Promise<{ questionId: string }>;
}) {
  const { questionId } = await params;
  const raw = getQuestionById(questionId);

  if (!raw) {
    return (
      <div className="p-8 text-center space-y-3">
        <h1 className="text-xl font-bold">Question Not Found</h1>
        <Link href="/practice" className="text-orange-400 hover:underline text-sm">
          Back to Practice Mode
        </Link>
      </div>
    );
  }

  const publicQuestion = toPublicQuestion(raw);
  const nav = getTopicQuestionNav(raw.topicId, raw.id);

  return <QuestionWorkspace key={publicQuestion.id} question={publicQuestion} nav={nav} mode="PRACTICE" />;
}
