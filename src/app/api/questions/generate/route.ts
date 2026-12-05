import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { QUESTION_BANK_PAUSED_MESSAGE } from "@/lib/question-bank-status";

export async function POST() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(
    { questions: [], paused: true, error: QUESTION_BANK_PAUSED_MESSAGE },
    { status: 503 }
  );
}
