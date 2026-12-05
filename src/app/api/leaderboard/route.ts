import { type NextRequest } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const period = searchParams.get("period") || "all";

  const where =
    period === "week"
      ? {
          lastActiveDate: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          },
        }
      : {};

  const topStudents = await db.studentProfile.findMany({
    where,
    orderBy: { totalXp: "desc" },
    take: 20,
    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          avatarUrl: true,
        },
      },
    },
  });

  const leaderboard = topStudents.map((s, i) => ({
    rank: i + 1,
    userId: s.userId,
    firstName: s.user.firstName,
    lastName: s.user.lastName,
    avatarUrl: s.user.avatarUrl,
    totalXp: s.totalXp,
    streakDays: s.streakDays,
    level: Math.floor(s.totalXp / 500) + 1,
  }));

  const currentUserId = (session.user as Record<string, unknown>).id as string;
  const isInTop20 = leaderboard.some((e) => e.userId === currentUserId);

  let currentUserEntry = null;

  if (!isInTop20) {
    // Count how many students have more XP than the current user
    const currentStudent = await db.studentProfile.findUnique({
      where: { userId: currentUserId },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },
      },
    });

    if (currentStudent) {
      const rank = await db.studentProfile.count({
        where: {
          ...where,
          totalXp: { gt: currentStudent.totalXp },
        },
      });

      currentUserEntry = {
        rank: rank + 1,
        userId: currentStudent.userId,
        firstName: currentStudent.user.firstName,
        lastName: currentStudent.user.lastName,
        avatarUrl: currentStudent.user.avatarUrl,
        totalXp: currentStudent.totalXp,
        streakDays: currentStudent.streakDays,
        level: Math.floor(currentStudent.totalXp / 500) + 1,
      };
    }
  }

  return Response.json({ leaderboard, currentUserEntry });
}
