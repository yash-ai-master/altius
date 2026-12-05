import { requireFeature } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Trophy, Clock, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { getSubjectLabel, getGrade, formatDuration } from "@/lib/utils";
import Link from "next/link";

export default async function ResultDetailPage({ params }: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = await params;
  const session = await requireFeature("results");

  const attempt = await db.testAttempt.findUnique({
    where: { id: attemptId },
    include: {
      student: true,
      answers: {
        include: {
          question: {
            include: { topic: true },
          },
        },
      },
    },
  });

  if (!attempt || attempt.student.userId !== session.user.id) {
    return <p className="text-center py-20 text-gray-500">Result not found</p>;
  }

  const grade = getGrade(attempt.percentage || 0);
  const correctAnswers = attempt.answers.filter((a) => a.isCorrect).length;
  const incorrectAnswers = attempt.answers.filter((a) => !a.isCorrect).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/dashboard/results">
        <Button variant="ghost" size="sm" className="gap-1.5">
          <ArrowLeft className="h-4 w-4" /> Back to Results
        </Button>
      </Link>

      {/* Score Overview */}
      <Card className="p-8 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 mb-4">
          <Trophy className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-[#0f172a]">Test Complete!</h1>
        <div className="mt-4 flex justify-center gap-8">
          <div>
            <p className="text-5xl font-bold text-[#0f172a]">{attempt.percentage}%</p>
            <p className="text-sm text-gray-500 mt-1">Score</p>
          </div>
          <div>
            <p className={`text-5xl font-bold ${grade.color}`}>{grade.grade}</p>
            <p className="text-sm text-gray-500 mt-1">Grade</p>
          </div>
        </div>
        <div className="mt-6 max-w-md mx-auto">
          <ProgressBar value={attempt.percentage || 0} size="lg" />
        </div>
        <div className="mt-6 flex justify-center gap-6 text-sm">
          <span className="flex items-center gap-1.5 text-emerald-600">
            <CheckCircle className="h-4 w-4" /> {correctAnswers} correct
          </span>
          <span className="flex items-center gap-1.5 text-red-500">
            <XCircle className="h-4 w-4" /> {incorrectAnswers} incorrect
          </span>
          {attempt.timeTaken && (
            <span className="flex items-center gap-1.5 text-gray-500">
              <Clock className="h-4 w-4" /> {formatDuration(attempt.timeTaken)}
            </span>
          )}
        </div>
      </Card>

      {/* Question Review */}
      <Card>
        <CardHeader>
          <CardTitle>Question Review</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {attempt.answers.map((answer, index) => (
              <div
                key={answer.id}
                className={`p-4 rounded-lg border-2 ${
                  answer.isCorrect ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-gray-500">Q{index + 1}</span>
                      {answer.question.subject && (
                        <SubjectIcon subject={answer.question.subject} size="sm" />
                      )}
                      <Badge variant="secondary">{answer.question.topic?.name}</Badge>
                    </div>
                    <p className="text-sm font-medium text-[#0f172a]">{answer.question.questionText}</p>
                    <div className="mt-2 text-sm">
                      <p>
                        <span className="text-gray-500">Your answer: </span>
                        <span className={answer.isCorrect ? "text-emerald-700 font-medium" : "text-red-600 font-medium"}>
                          {answer.givenAnswer
                            ? `${answer.givenAnswer}) ${(answer.question.options as string[])?.[answer.givenAnswer.charCodeAt(0) - 65] ?? ""}`
                            : "No answer"}
                        </span>
                      </p>
                      {!answer.isCorrect && (
                        <p>
                          <span className="text-gray-500">Correct answer: </span>
                          <span className="text-emerald-700 font-medium">
                            {answer.question.correctAnswer}) {(answer.question.options as string[])?.[answer.question.correctAnswer.charCodeAt(0) - 65] ?? ""}
                          </span>
                        </p>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-gray-600 italic">{answer.question.explanation}</p>
                  </div>
                  <div className="ml-4">
                    {answer.isCorrect ? (
                      <CheckCircle className="h-6 w-6 text-emerald-500" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
