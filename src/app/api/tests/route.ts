import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth-helpers";
import { QUESTION_BANK_PAUSED_MESSAGE } from "@/lib/question-bank-status";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const attemptId = searchParams.get("attemptId");

  if (attemptId) {
    const attempt = await db.testAttempt.findUnique({
      where: { id: attemptId },
      include: { student: true },
    });
    if (!attempt || attempt.student.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({
      attempt,
      questions: [],
      paused: true,
      message: QUESTION_BANK_PAUSED_MESSAGE,
    });
  }

  return NextResponse.json({ tests: [], paused: true, message: QUESTION_BANK_PAUSED_MESSAGE });
}

export async function POST() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json(
    { paused: true, error: QUESTION_BANK_PAUSED_MESSAGE },
    { status: 503 }
  );
}
