import { type NextRequest } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { currentStreakDays } from "@/lib/streaks";

function studentId(session: NonNullable<Awaited<ReturnType<typeof getSession>>>) {
  const user = session.user as typeof session.user & { id: string; role?: string };
  return user.role === "STUDENT" ? user.id : null;
}

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const userId = studentId(session);
  if (!userId) return Response.json({ error: "Student account required" }, { status: 403 });

  const student = await db.studentProfile.findUnique({
    where: { userId },
    select: { parentId: true, leaderboardOptIn: true, leaderboardDisplayName: true },
  });
  if (!student) return Response.json({ error: "Student profile not found" }, { status: 404 });
  if (!student.parentId) {
    return Response.json({
      leaderboard: [], currentUserEntry: null, optIn: student.leaderboardOptIn,
      displayName: student.leaderboardDisplayName ?? "", groupAvailable: false,
    });
  }

  const period = request.nextUrl.searchParams.get("period") === "all" ? "all" : "week";
  const where = {
    parentId: student.parentId,
    leaderboardOptIn: true,
    ...(period === "week" ? { lastActiveDate: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } } : {}),
  };
  const students = await db.studentProfile.findMany({
    where, orderBy: [{ totalXp: "desc" }, { id: "asc" }], take: 20,
    select: { userId: true, leaderboardDisplayName: true, totalXp: true, streakDays: true, lastActiveDate: true },
  });
  const leaderboard = students.map((s, index) => ({
    rank: index + 1, displayName: s.leaderboardDisplayName ?? "Learner",
    totalXp: s.totalXp, streakDays: currentStreakDays(s.streakDays, s.lastActiveDate),
    level: Math.floor(s.totalXp / 500) + 1, isCurrentUser: s.userId === userId,
  }));

  let currentUserEntry = null;
  if (student.leaderboardOptIn && student.leaderboardDisplayName) {
    const current = await db.studentProfile.findUnique({ where: { userId }, select: { totalXp: true, streakDays: true, lastActiveDate: true } });
    if (current) {
      const rank = await db.studentProfile.count({ where: { ...where, totalXp: { gt: current.totalXp } } });
      if (rank >= 20) currentUserEntry = {
        rank: rank + 1, displayName: student.leaderboardDisplayName,
        totalXp: current.totalXp, streakDays: currentStreakDays(current.streakDays, current.lastActiveDate),
        level: Math.floor(current.totalXp / 500) + 1, isCurrentUser: true,
      };
    }
  }
  return Response.json({
    leaderboard, currentUserEntry, optIn: student.leaderboardOptIn,
    displayName: student.leaderboardDisplayName ?? "", groupAvailable: true,
  });
}

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session?.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const userId = studentId(session);
  if (!userId) return Response.json({ error: "Student account required" }, { status: 403 });

  let body: unknown;
  try { body = await request.json(); }
  catch { return Response.json({ error: "Invalid request body" }, { status: 400 }); }
  const parsed = z.object({ optIn: z.boolean(), displayName: z.string().trim().min(1).max(24).optional() }).safeParse(body);
  if (!parsed.success || (parsed.data.optIn && !parsed.data.displayName)) {
    return Response.json({ error: "Choose a nickname (up to 24 characters) to opt in." }, { status: 400 });
  }

  const student = await db.studentProfile.findUnique({ where: { userId }, select: { id: true, parentId: true } });
  if (!student) return Response.json({ error: "Student profile not found" }, { status: 404 });
  if (parsed.data.optIn && !student.parentId) {
    return Response.json({ error: "A parent must link this student account before joining a family leaderboard." }, { status: 409 });
  }
  await db.studentProfile.update({
    where: { id: student.id },
    data: {
      leaderboardOptIn: parsed.data.optIn,
      leaderboardDisplayName: parsed.data.optIn ? parsed.data.displayName : null,
    },
  });
  return Response.json({
    optIn: parsed.data.optIn,
    displayName: parsed.data.optIn ? parsed.data.displayName : "",
  });
}
