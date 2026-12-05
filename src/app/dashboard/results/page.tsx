import { requireFeature } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { BarChart3 } from "lucide-react";
import { getSubjectLabel, formatDate, getGrade } from "@/lib/utils";
import Link from "next/link";

export default async function ResultsPage() {
  const session = await requireFeature("results");

  let student = await db.studentProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!student) {
    try {
      student = await db.studentProfile.create({ data: { userId: session.user.id } });
    } catch {
      return <p>Profile not found. Please complete registration first.</p>;
    }
  }

  const attempts = await db.testAttempt.findMany({
    where: { studentId: student.id, status: "COMPLETED" },
    orderBy: { completedAt: "desc" },
    take: 50,
  });

  const totalTests = attempts.length;
  const avgScore = totalTests > 0
    ? Math.round(attempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / totalTests)
    : 0;
  const bestScore = totalTests > 0
    ? Math.max(...attempts.map((a) => a.percentage || 0))
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0f172a]">My Results</h1>
        <p className="text-gray-500 mt-1">Review your test history and performance</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 text-center">
          <p className="text-sm text-gray-500">Tests Completed</p>
          <p className="text-3xl font-bold text-[#0f172a] mt-1">{totalTests}</p>
        </Card>
        <Card className="p-5 text-center">
          <p className="text-sm text-gray-500">Average Score</p>
          <p className="text-3xl font-bold text-[#0f172a] mt-1">{avgScore}%</p>
        </Card>
        <Card className="p-5 text-center">
          <p className="text-sm text-gray-500">Best Score</p>
          <p className="text-3xl font-bold text-emerald-600 mt-1">{bestScore}%</p>
        </Card>
      </div>

      {/* Results Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            Test History
          </CardTitle>
        </CardHeader>
        <CardContent>
          {attempts.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No results yet. Complete a test to see your results here.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3 px-2">Test</th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3 px-2">Type</th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3 px-2">Score</th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3 px-2">Grade</th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3 px-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.map((attempt) => {
                    const grade = getGrade(attempt.percentage || 0);
                    return (
                      <tr key={attempt.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                        <td className="py-3 px-2">
                          <Link href={`/dashboard/results/${attempt.id}`} className="flex items-center gap-2">
                            {attempt.subject && <SubjectIcon subject={attempt.subject} size="sm" />}
                            <span className="text-sm font-medium text-[#0f172a]">
                              {attempt.subject ? getSubjectLabel(attempt.subject) : "Mixed"}
                            </span>
                          </Link>
                        </td>
                        <td className="py-3 px-2">
                          <Badge variant="secondary">
                            {attempt.type === "MOCK_EXAM" ? "Mock" : attempt.type === "TIMED" ? "Timed" : "Practice"}
                          </Badge>
                        </td>
                        <td className="py-3 px-2">
                          <span className="text-sm font-semibold">
                            {attempt.score}/{attempt.totalMarks} ({attempt.percentage}%)
                          </span>
                        </td>
                        <td className="py-3 px-2">
                          <span className={`text-sm font-bold ${grade.color}`}>{grade.grade}</span>
                        </td>
                        <td className="py-3 px-2 text-sm text-gray-500">
                          {attempt.completedAt ? formatDate(attempt.completedAt) : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
