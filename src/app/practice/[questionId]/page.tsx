"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getQuestionById } from "@/data/questions";
import { QuestionWorkspace } from "@/components/QuestionWorkspace";

export default function PracticeQuestionPage() {
  const params = useParams<{ questionId: string }>();
  const question = getQuestionById(params.questionId);

  if (!question) {
    return (
      <div className="p-8 text-center space-y-3">
        <h1 className="text-xl font-bold">Question Not Found</h1>
        <Link href="/practice" className="text-orange-400 hover:underline text-sm">
          Back to Practice Mode
        </Link>
      </div>
    );
  }

  return <QuestionWorkspace question={question} mode="PRACTICE" />;
}
