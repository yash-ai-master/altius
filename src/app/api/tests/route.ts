import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { ensureStudentProfile, getSession } from "@/lib/auth-helpers";

function studentUser(session: NonNullable<Awaited<ReturnType<typeof getSession>>>) {
  const user = session.user as typeof session.user & { id: string; role?: string };
  return user.role === "STUDENT" ? user : null;
}

function publicQuestion(question: {
  id: string;
  questionText: string;
  options: unknown;
}) {
  return {
    id: question.id,
    questionText: question.questionText,
    options: Array.isArray(question.options) ? question.options.map(String) : [],
  };
}

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = studentUser(session);
  if (!user) return NextResponse.json({ error: "Student account required" }, { status: 403 });

  const { searchParams } = new URL(req.url);
  const attemptId = searchParams.get("attemptId");

  if (attemptId) {
    const attempt = await db.testAttempt.findUnique({
      where: { id: attemptId },
      include: {
        student: { select: { userId: true } },
        answers: { select: { questionId: true, givenAnswer: true, isCorrect: true } },
      },
    });
    if (!attempt || attempt.student.userId !== user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const rows = await db.question.findMany({
      where: { id: { in: attempt.questionIds } },
      select: { id: true, questionText: true, options: true, correctAnswer: true, explanation: true },
    });
    const questionsById = new Map(rows.map((question) => [question.id, question]));
    const answerById = new Map(attempt.answers.map((answer) => [answer.questionId, answer]));
    const questions = attempt.questionIds.flatMap((id) => {
      const question = questionsById.get(id);
      if (!question) return [];
      if (attempt.status !== "COMPLETED") return [publicQuestion(question)];
      const answer = answerById.get(id);
      return [{
        ...publicQuestion(question),
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
        givenAnswer: answer?.givenAnswer ?? null,
        isCorrect: answer?.isCorrect ?? false,
      }];
    });

    return NextResponse.json({
      attempt: {
        id: attempt.id,
        testId: attempt.testId,
        status: attempt.status,
        score: attempt.score,
        totalMarks: attempt.totalMarks,
        percentage: attempt.percentage,
        startedAt: attempt.startedAt,
        timeTaken: attempt.timeTaken,
      },
      questions,
    });
  }

  const tests = await db.test.findMany({
    where: { isPublished: true, id: { startsWith: "supplied-" } },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      description: true,
      difficulty: true,
      timeLimit: true,
      questionCount: true,
    },
  });
  return NextResponse.json({ tests });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = studentUser(session);
  if (!user) return NextResponse.json({ error: "Student account required" }, { status: 403 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = z.object({ testId: z.string().min(1) }).safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "A testId is required" }, { status: 400 });

  const test = await db.test.findFirst({
    where: {
      id: parsed.data.testId,
      isPublished: true,
      AND: [{ id: { startsWith: "supplied-" } }],
    },
  });
  if (!test) return NextResponse.json({ error: "Practice test not found" }, { status: 404 });

  const rows = await db.question.findMany({
    where: { id: { in: test.questionIds } },
    select: { id: true, questionText: true, options: true },
  });
  const questionsById = new Map(rows.map((question) => [question.id, question]));
  const questions = test.questionIds.flatMap((id) => {
    const question = questionsById.get(id);
    return question ? [publicQuestion(question)] : [];
  });
  if (questions.length !== test.questionCount || questions.length === 0) {
    return NextResponse.json({ error: "This test is not ready yet. Run the question seed command." }, { status: 503 });
  }

  const student = await ensureStudentProfile(user.id);
  if (!student) return NextResponse.json({ error: "Student profile not found" }, { status: 404 });

  const attempt = await db.testAttempt.create({
    data: {
      testId: test.id,
      studentId: student.id,
      type: test.type,
      subject: test.subject,
      status: "IN_PROGRESS",
      timeTaken: 0,
      totalMarks: test.questionCount,
      questionIds: test.questionIds,
    },
  });

  return NextResponse.json({ attemptId: attempt.id, questions });
}
