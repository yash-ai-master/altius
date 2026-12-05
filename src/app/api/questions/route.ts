import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { QUESTION_BANK_PAUSED_MESSAGE } from "@/lib/question-bank-status";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    questions: [],
    total: 0,
    paused: true,
    message: QUESTION_BANK_PAUSED_MESSAGE,
  });
}
