import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth-helpers";
import { nextStreakDays } from "@/lib/streaks";

const submitSchema = z.object({
  attemptId: z.string().min(1),
  answers: z.record(z.string(), z.enum(["A", "B", "C", "D"])),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = session.user as typeof session.user & { id: string; role?: string };
  if (user.role !== "STUDENT") {
    return NextResponse.json({ error: "Student account required" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = submitSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid answers" }, { status: 400 });

  const attempt = await db.testAttempt.findFirst({
    where: {
      id: parsed.data.attemptId,
      status: "IN_PROGRESS",
      student: { userId: user.id },
      test: { isPublished: true, id: { startsWith: "supplied-" } },
    },
  });
  if (!attempt) {
    return NextResponse.json({ error: "Practice attempt not found or already submitted" }, { status: 404 });
  }

  if (Object.keys(parsed.data.answers).some((id) => !attempt.questionIds.includes(id))) {
    return NextResponse.json({ error: "Answers contain a question outside this test" }, { status: 400 });
  }

  const rows = await db.question.findMany({
    where: { id: { in: attempt.questionIds } },
    select: { id: true, questionText: true, options: true, correctAnswer: true, explanation: true },
  });
  const questionsById = new Map(rows.map((question) => [question.id, question]));
  const questions = attempt.questionIds.flatMap((id) => {
    const question = questionsById.get(id);
    return question ? [question] : [];
  });
  if (questions.length !== attempt.questionIds.length || questions.length === 0) {
    return NextResponse.json({ error: "Some questions are missing from this test" }, { status: 409 });
  }

  const results = questions.map((question) => {
    const givenAnswer = parsed.data.answers[question.id] ?? null;
    return {
      questionId: question.id,
      questionText: question.questionText,
      options: Array.isArray(question.options) ? question.options.map(String) : [],
      givenAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect: givenAnswer === question.correctAnswer,
      explanation: question.explanation,
    };
  });
  const score = results.filter((result) => result.isCorrect).length;
  const totalMarks = questions.length;
  const percentage = Math.round((score / totalMarks) * 100);
  const xpEarned = score * 10 + (score === totalMarks ? 30 : 0);
  const timeTaken = Math.max(0, Math.floor((Date.now() - attempt.startedAt.getTime()) / 1000));

  const completed = await db.$transaction(async (tx) => {
    const claimed = await tx.testAttempt.updateMany({
      where: { id: attempt.id, studentId: attempt.studentId, status: "IN_PROGRESS" },
      data: {
        status: "COMPLETED",
        score,
        totalMarks,
        percentage,
        timeTaken,
        completedAt: new Date(),
      },
    });
    if (claimed.count !== 1) return false;

    await tx.testAnswer.createMany({
      data: results.map((result) => ({
        attemptId: attempt.id,
        questionId: result.questionId,
        givenAnswer: result.givenAnswer,
        isCorrect: result.isCorrect,
      })),
    });
    const profile = await tx.studentProfile.findUnique({
      where: { id: attempt.studentId },
      select: { streakDays: true, lastActiveDate: true },
    });
    const now = new Date();
    await tx.studentProfile.update({
      where: { id: attempt.studentId },
      data: {
        totalXp: { increment: xpEarned },
        streakDays: nextStreakDays(profile?.streakDays ?? 0, profile?.lastActiveDate ?? null, now),
        lastActiveDate: now,
      },
    });
    return true;
  });

  if (!completed) {
    return NextResponse.json({ error: "This attempt has already been submitted" }, { status: 409 });
  }

  return NextResponse.json({ score, totalMarks, percentage, xpEarned, timeTaken, results });
}
