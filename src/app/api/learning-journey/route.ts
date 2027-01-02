import { NextResponse } from "next/server";
import { getSession, ensureStudentProfile } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { currentStreakDays, nextStreakDays } from "@/lib/streaks";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureStudentProfile(session.user.id);
  const student = await db.studentProfile.findUnique({
    where: { userId: session.user.id },
    include: { skillScores: true, learningJourney: { include: { lessons: true } } },
  });
  if (!student) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }

  const examMode = student.examMode || "ELEVEN_PLUS";

  const subjectScores: Record<string, number> = {};
  for (const subj of ["MATHS", "ENGLISH", "VERBAL_REASONING", "NON_VERBAL_REASONING"]) {
    const scores = student.skillScores.filter(s => s.subject === subj);
    subjectScores[subj] = scores.length > 0
      ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
      : 50;
  }

  const completedPapers = (student.learningJourney?.lessons || [])
    .filter(l => l.completed)
    .map(l => ({
      subject: l.subject,
      topicSlug: l.topicSlug,
      paperNumber: l.dayNumber,
      score: l.score ?? 0,
      totalMarks: l.totalMarks ?? 0,
    }));

  return NextResponse.json({
    completedPapers,
    subjectScores,
    examMode,
    stats: {
      totalXp: student.totalXp,
      streakDays: currentStreakDays(student.streakDays, student.lastActiveDate),
    },
  });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { subject, topicSlug, paperNumber, answers } = await req.json();

  if (!subject || !topicSlug || !paperNumber || !answers) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  await ensureStudentProfile(session.user.id);
  const student = await db.studentProfile.findUnique({
    where: { userId: session.user.id },
    include: { learningJourney: true },
  });
  if (!student) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }

  let journey = student.learningJourney;
  if (!journey) {
    journey = await db.learningJourney.create({
      data: { studentId: student.id, currentDay: 1 },
    });
  }

  let score = 0;
  const totalMarks = Object.keys(answers).length;
  for (const [, result] of Object.entries(answers)) {
    if ((result as { correct: boolean }).correct) score++;
  }

  await db.learningJourneyDay.create({
    data: {
      journeyId: journey.id,
      dayNumber: paperNumber,
      subject: subject as "ENGLISH" | "MATHS" | "VERBAL_REASONING" | "NON_VERBAL_REASONING",
      topicSlug,
      title: `Paper ${paperNumber}`,
      description: `${topicSlug} practice paper`,
      questionsIds: [],
      completed: true,
      score,
      totalMarks,
      completedAt: new Date(),
    },
  });

  const pct = totalMarks > 0 ? Math.round((score / totalMarks) * 100) : 0;
  const xpEarned = score * 10 + (score === totalMarks ? 30 : 0);

  await db.studentProfile.update({
    where: { id: student.id },
    data: {
      totalXp: { increment: xpEarned },
      streakDays: nextStreakDays(student.streakDays, student.lastActiveDate),
      lastActiveDate: new Date(),
    },
  });

  const existing = await db.skillScore.findUnique({
    where: { studentId_topicSlug: { studentId: student.id, topicSlug } },
  });

  if (existing) {
    const newScore = Math.round((existing.score * 0.6) + (pct * 0.4));
    await db.skillScore.update({
      where: { id: existing.id },
      data: { score: newScore, attempts: { increment: 1 }, lastUpdated: new Date() },
    });
  } else {
    await db.skillScore.create({
      data: {
        studentId: student.id,
        subject: subject as "ENGLISH" | "MATHS" | "VERBAL_REASONING" | "NON_VERBAL_REASONING",
        topicSlug,
        score: pct,
        attempts: 1,
        lastUpdated: new Date(),
      },
    });
  }

  return NextResponse.json({
    score,
    totalMarks,
    percentage: pct,
    xpEarned,
  });
}
