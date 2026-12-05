import { requireRole } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { ProgressBar } from "@/components/ui/progress-bar";
import { BarChart3, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { getSubjectLabel, getGrade, formatDate } from "@/lib/utils";

export default async function ReportsPage() {
  const session = await requireRole("PARENT");

  const parent = await db.parentProfile.findUnique({
    where: { userId: session.user.id },
    include: {
      children: {
        include: {
          user: { select: { firstName: true, lastName: true } },
          skillScores: { orderBy: { lastUpdated: "desc" } },
          testAttempts: {
            where: { status: "COMPLETED" },
            orderBy: { completedAt: "desc" },
            take: 20,
          },
        },
      },
    },
  });

  if (!parent || parent.children.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">No children linked to your account.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0f172a]">Progress Reports</h1>
        <p className="text-gray-500 mt-1">Detailed performance analysis for each child</p>
      </div>

      {parent.children.map((child) => {
        const attempts = child.testAttempts;
        const recentAttempts = attempts.slice(0, 5);
        const olderAttempts = attempts.slice(5, 10);
        const recentAvg = recentAttempts.length > 0
          ? Math.round(recentAttempts.reduce((s, a) => s + (a.percentage || 0), 0) / recentAttempts.length)
          : 0;
        const olderAvg = olderAttempts.length > 0
          ? Math.round(olderAttempts.reduce((s, a) => s + (a.percentage || 0), 0) / olderAttempts.length)
          : 0;
        const trend = recentAvg - olderAvg;

        const subjectBreakdown = ["ENGLISH", "MATHS", "VERBAL_REASONING", "NON_VERBAL_REASONING"].map((subject) => {
          const scores = child.skillScores.filter((s) => s.subject === subject);
          const avg = scores.length > 0
            ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
            : 0;
          const topicCount = scores.length;
          const weakTopics = scores.filter((s) => s.score < 60).length;
          return { subject, average: avg, topicCount, weakTopics, grade: getGrade(avg) };
        });

        return (
          <div key={child.id} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
                {child.user.firstName[0]}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0f172a]">
                  {child.user.firstName} {child.user.lastName}
                </h2>
                <div className="flex items-center gap-2">
                  <Badge variant={trend > 0 ? "success" : trend < 0 ? "danger" : "secondary"}>
                    {trend > 0 ? <TrendingUp className="h-3 w-3 mr-1" /> :
                     trend < 0 ? <TrendingDown className="h-3 w-3 mr-1" /> :
                     <Minus className="h-3 w-3 mr-1" />}
                    {trend > 0 ? "+" : ""}{trend}% trend
                  </Badge>
                </div>
              </div>
            </div>

            {/* Subject Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjectBreakdown.map(({ subject, average, topicCount, weakTopics, grade }) => (
                <Card key={subject} className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <SubjectIcon subject={subject} showLabel />
                    <span className={`text-2xl font-bold ${grade.color}`}>{grade.grade}</span>
                  </div>
                  <ProgressBar value={average} size="md" showLabel />
                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                    <span>{topicCount} topics assessed</span>
                    {weakTopics > 0 && (
                      <Badge variant="warning">{weakTopics} weak areas</Badge>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            {/* Score History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                  Score History
                </CardTitle>
              </CardHeader>
              <CardContent>
                {attempts.length === 0 ? (
                  <p className="text-center py-8 text-sm text-gray-500">No tests completed yet.</p>
                ) : (
                  <div className="space-y-2">
                    {attempts.map((attempt) => {
                      const g = getGrade(attempt.percentage || 0);
                      return (
                        <div key={attempt.id} className="flex items-center gap-4 py-2 border-b border-gray-100 last:border-0">
                          {attempt.subject && <SubjectIcon subject={attempt.subject} size="sm" />}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#0f172a]">
                              {attempt.subject ? getSubjectLabel(attempt.subject) : "Mixed"}
                            </p>
                            <p className="text-xs text-gray-400">
                              {attempt.completedAt ? formatDate(attempt.completedAt) : ""}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <ProgressBar value={attempt.percentage || 0} className="w-24" size="sm" />
                            <span className={`text-sm font-bold ${g.color} w-8`}>{g.grade}</span>
                            <Badge variant={(attempt.percentage || 0) >= 80 ? "success" : (attempt.percentage || 0) >= 60 ? "blue" : "warning"}>
                              {attempt.percentage}%
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
