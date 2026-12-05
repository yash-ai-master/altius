import { requireRole } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Trophy, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { getSubjectLabel } from "@/lib/utils";

function getReadinessLevel(score: number) {
  if (score >= 85) return { label: "Exam Ready", color: "text-emerald-600", icon: CheckCircle, bg: "bg-emerald-50", badgeVariant: "success" as const };
  if (score >= 70) return { label: "Good Progress", color: "text-blue-600", icon: CheckCircle, bg: "bg-blue-50", badgeVariant: "blue" as const };
  if (score >= 50) return { label: "Needs Work", color: "text-amber-600", icon: AlertTriangle, bg: "bg-amber-50", badgeVariant: "warning" as const };
  return { label: "At Risk", color: "text-red-600", icon: XCircle, bg: "bg-red-50", badgeVariant: "danger" as const };
}

export default async function ReadinessPage() {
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
        <h1 className="text-2xl font-bold text-[#0f172a]">Exam Readiness</h1>
        <p className="text-gray-500 mt-1">Assessment of your child&apos;s readiness for the 11+ exam</p>
      </div>

      {parent.children.map((child) => {
        const subjectReadiness = ["ENGLISH", "MATHS", "VERBAL_REASONING", "NON_VERBAL_REASONING"].map((subject) => {
          const scores = child.skillScores.filter((s) => s.subject === subject);
          const avg = scores.length > 0
            ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
            : 0;
          const recentTests = child.testAttempts.filter((a) => a.subject === subject);
          const consistency = recentTests.length >= 3
            ? Math.round(100 - (Math.max(...recentTests.map((t) => t.percentage || 0)) - Math.min(...recentTests.map((t) => t.percentage || 0))))
            : 0;

          return { subject, score: avg, consistency, level: getReadinessLevel(avg) };
        });

        const overallScore = Math.round(
          subjectReadiness.reduce((sum, s) => sum + s.score, 0) / subjectReadiness.length
        );
        const overall = getReadinessLevel(overallScore);

        return (
          <div key={child.id} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
                {child.user.firstName[0]}
              </div>
              <h2 className="text-lg font-semibold text-[#0f172a]">
                {child.user.firstName} {child.user.lastName}
              </h2>
            </div>

            {/* Overall Readiness */}
            <Card className={`p-8 text-center ${overall.bg}`}>
              <Trophy className={`h-12 w-12 mx-auto mb-4 ${overall.color}`} />
              <h3 className="text-3xl font-bold text-[#0f172a]">{overallScore}%</h3>
              <Badge variant={overall.badgeVariant} className="mt-2 text-base px-4 py-1">
                {overall.label}
              </Badge>
              <p className="mt-4 text-sm text-gray-600 max-w-md mx-auto">
                {overallScore >= 85
                  ? "Excellent! Your child is well-prepared for the 11+ exam."
                  : overallScore >= 70
                  ? "Good progress. Focus on weaker areas to boost readiness."
                  : overallScore >= 50
                  ? "More practice needed. Consider increasing study time."
                  : "Significant preparation still needed. Consider additional support."}
              </p>
            </Card>

            {/* Subject Readiness */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjectReadiness.map(({ subject, score, level }) => {
                const LevelIcon = level.icon;
                return (
                  <Card key={subject} className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <SubjectIcon subject={subject} showLabel />
                      <LevelIcon className={`h-6 w-6 ${level.color}`} />
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-500">Score</span>
                          <span className="text-sm font-semibold">{score}%</span>
                        </div>
                        <ProgressBar value={score} />
                      </div>
                      <Badge variant={level.badgeVariant}>{level.label}</Badge>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {subjectReadiness
                    .filter((s) => s.score < 70)
                    .map(({ subject, score }) => (
                      <li key={subject} className="flex items-start gap-3 text-sm">
                        <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                        <span>
                          <strong>{getSubjectLabel(subject)}</strong> is at {score}%.
                          Increase practice sessions to at least 4 per week focusing on weak topics.
                        </span>
                      </li>
                    ))}
                  {subjectReadiness.every((s) => s.score >= 70) && (
                    <li className="flex items-start gap-3 text-sm">
                      <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>All subjects are progressing well. Continue with regular practice and mock exams.</span>
                    </li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
