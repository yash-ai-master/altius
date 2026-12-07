import { requireRole } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { Users, Target, BookOpen, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSubjectLabel, formatDate, getGrade } from "@/lib/utils";
import { currentStreakDays } from "@/lib/streaks";
import Link from "next/link";

export default async function ParentDashboardPage() {
  const session = await requireRole("PARENT");

  const parent = await db.parentProfile.findUnique({
    where: { userId: session.user.id },
    include: {
      children: {
        include: {
          user: { select: { firstName: true, lastName: true } },
          skillScores: true,
          testAttempts: {
            where: { status: "COMPLETED" },
            orderBy: { completedAt: "desc" },
            take: 10,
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
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0f172a]">Parent Dashboard</h1>
        <p className="text-gray-500 mt-1">Monitor your children&apos;s 11+ preparation progress</p>
      </div>

      {children.length === 0 ? (
        <Card className="p-12 text-center">
          <Users className="h-12 w-12 text-gray-200 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#0f172a]">No Children Linked</h3>
          <p className="text-gray-500 mt-2 max-w-md mx-auto">
            Link your child&apos;s student account to see their progress here.
            Ask them to add your email in their settings.
          </p>
        </Card>
      ) : (
        children.map((child) => {
          const streak = currentStreakDays(child.streakDays, child.lastActiveDate);
          const totalTests = child.testAttempts.length;
          const avgScore = totalTests > 0
            ? Math.round(child.testAttempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / totalTests)
            : 0;
          const latestScore = child.testAttempts[0]?.percentage || 0;
          const readiness = Math.min(100, Math.round(avgScore * 1.1));

          const subjectAverages = ["ENGLISH", "MATHS", "VERBAL_REASONING", "NON_VERBAL_REASONING"].map((subject) => {
            const scores = child.skillScores.filter((s) => s.subject === subject);
            const avg = scores.length > 0
              ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
              : 0;
            return { subject, average: avg };
          });

          return (
            <div key={child.id} className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
                    {child.user.firstName[0]}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-[#0f172a]">
                      {child.user.firstName} {child.user.lastName}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {child.targetExamBoard} preparation
                      {streak > 0 && ` · ${streak} day streak`}
                    </p>
                  </div>
                </div>
                <Link href="/parent/reports">
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    Full Report <ArrowRight className="h-3 w-3" />
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Average Score" value={`${avgScore}%`} icon={Target} />
                <StatCard title="Tests Completed" value={totalTests} icon={BookOpen} />
                <StatCard title="Latest Score" value={`${latestScore}%`} icon={TrendingUp} />
                <StatCard
                  title="Readiness Score"
                  value={`${readiness}%`}
                  icon={Target}
                  className={readiness >= 75 ? "border-emerald-200" : readiness >= 50 ? "border-amber-200" : "border-red-200"}
                />
              </div>

              {/* Subject Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Subject Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    {subjectAverages.map(({ subject, average }) => {
                      const grade = getGrade(average);
                      return (
                        <div key={subject} className="flex items-center gap-4">
                          <SubjectIcon subject={subject} />
                          <div className="flex-1">
                            <div className="flex justify-between mb-1">
                              <span className="text-sm font-medium text-[#0f172a]">{getSubjectLabel(subject)}</span>
                              <div className="flex items-center gap-2">
                                <span className={`text-sm font-bold ${grade.color}`}>{grade.grade}</span>
                                <span className="text-sm text-gray-500">{average}%</span>
                              </div>
                            </div>
                            <ProgressBar value={average} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  {child.testAttempts.length === 0 ? (
                    <p className="text-center py-6 text-sm text-gray-500">No tests completed yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {child.testAttempts.slice(0, 5).map((attempt) => (
                        <div key={attempt.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                          <div className="flex items-center gap-3">
                            {attempt.subject && <SubjectIcon subject={attempt.subject} size="sm" />}
                            <div>
                              <p className="text-sm font-medium text-[#0f172a]">
                                {attempt.subject ? getSubjectLabel(attempt.subject) : "Mixed"}{" "}
                                {attempt.type === "MOCK_EXAM" ? "Mock" : "Test"}
                              </p>
                              <p className="text-xs text-gray-400">
                                {attempt.completedAt ? formatDate(attempt.completedAt) : ""}
                              </p>
                            </div>
                          </div>
                          <Badge variant={
                            (attempt.percentage || 0) >= 80 ? "success" :
                            (attempt.percentage || 0) >= 60 ? "blue" : "warning"
                          }>
                            {attempt.percentage}%
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          );
        })
      )}
    </div>
  );
}
