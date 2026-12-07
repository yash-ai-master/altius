import { requireRole } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { Users, Trophy, Flame, Target, BookOpen } from "lucide-react";
import { getSubjectLabel, getGrade } from "@/lib/utils";
import { currentStreakDays } from "@/lib/streaks";

export default async function ChildrenPage() {
  const session = await requireRole("PARENT");

  const parent = await db.parentProfile.findUnique({
    where: { userId: session.user.id },
    include: {
      children: {
        include: {
          user: { select: { firstName: true, lastName: true, email: true } },
          skillScores: true,
          achievements: { orderBy: { earnedAt: "desc" }, take: 5 },
          testAttempts: {
            where: { status: "COMPLETED" },
            orderBy: { completedAt: "desc" },
            take: 20,
          },
        },
      },
    },
  });

  if (!parent) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-[#0f172a]">Parent profile not found</h2>
      </div>
    );
  }

  const children = parent.children;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0f172a]">My Children</h1>
        <p className="text-gray-500 mt-1">View and manage linked student accounts</p>
      </div>

      {children.length === 0 ? (
        <Card className="p-12 text-center">
          <Users className="h-12 w-12 text-gray-200 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#0f172a]">No Children Linked</h3>
          <p className="text-gray-500 mt-2 max-w-md mx-auto">
            To link a child&apos;s account, ask them to add your email address in their settings page.
            Once linked, you&apos;ll be able to monitor their progress here.
          </p>
        </Card>
      ) : (
        children.map((child) => {
          const streak = currentStreakDays(child.streakDays, child.lastActiveDate);
          const totalTests = child.testAttempts.length;
          const avgScore = totalTests > 0
            ? Math.round(child.testAttempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / totalTests)
            : 0;

          const subjectAverages = ["ENGLISH", "MATHS", "VERBAL_REASONING", "NON_VERBAL_REASONING"].map((subject) => {
            const scores = child.skillScores.filter((s) => s.subject === subject);
            const avg = scores.length > 0
              ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
              : 0;
            return { subject, average: avg };
          });

          return (
            <Card key={child.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                      {child.user.firstName[0]}
                    </div>
                    <div>
                      <CardTitle>{child.user.firstName} {child.user.lastName}</CardTitle>
                      <p className="text-sm text-gray-400 mt-0.5">{child.user.email}</p>
                    </div>
                  </div>
                  <Badge variant="blue">{child.targetExamBoard}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg bg-gray-50">
                    <Target className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                    <p className="text-lg font-bold text-[#0f172a]">{avgScore}%</p>
                    <p className="text-xs text-gray-500">Avg Score</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-gray-50">
                    <BookOpen className="h-5 w-5 text-emerald-600 mx-auto mb-1" />
                    <p className="text-lg font-bold text-[#0f172a]">{totalTests}</p>
                    <p className="text-xs text-gray-500">Tests Done</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-gray-50">
                    <Trophy className="h-5 w-5 text-amber-500 mx-auto mb-1" />
                    <p className="text-lg font-bold text-[#0f172a]">{child.totalXp.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">XP Earned</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-gray-50">
                    <Flame className="h-5 w-5 text-orange-500 mx-auto mb-1" />
                    <p className="text-lg font-bold text-[#0f172a]">{streak}</p>
                    <p className="text-xs text-gray-500">Day Streak</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#0f172a] mb-3">Subject Progress</h4>
                  <div className="space-y-3">
                    {subjectAverages.map(({ subject, average }) => {
                      const grade = getGrade(average);
                      return (
                        <div key={subject} className="flex items-center gap-3">
                          <SubjectIcon subject={subject} size="sm" />
                          <div className="flex-1">
                            <div className="flex justify-between mb-1">
                              <span className="text-sm text-[#0f172a]">{getSubjectLabel(subject)}</span>
                              <span className={`text-sm font-bold ${grade.color}`}>{average}%</span>
                            </div>
                            <ProgressBar value={average} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {child.achievements.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-[#0f172a] mb-3">Recent Achievements</h4>
                    <div className="flex flex-wrap gap-2">
                      {child.achievements.map((a) => (
                        <Badge key={a.id} variant="success">{a.name}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}
