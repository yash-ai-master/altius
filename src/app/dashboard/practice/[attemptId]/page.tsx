"use client";

import { useState, useEffect, useCallback } from "react";
import { UpgradeGate } from "@/components/ui/upgrade-gate";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Clock, ChevronLeft, ChevronRight, Flag, Loader2 } from "lucide-react";
import { formatDuration } from "@/lib/utils";

interface Question {
  id: string;
  questionText: string;
  questionHtml?: string;
  options: string[];
  type: string;
  subject: string;
  difficulty: string;
  timeAllowed: number;
  points: number;
  topic: { name: string };
}

export default function TestPage() {
  const router = useRouter();
  const params = useParams();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    async function loadTest() {
      try {
        const res = await fetch(`/api/tests?attemptId=${params.attemptId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.questions) {
            setQuestions(data.questions);
            const totalTime = data.questions.reduce((sum: number, q: Question) => sum + q.timeAllowed, 0);
            setTimeLeft(totalTime);
          }
        }
      } catch {
        // handle error
      }
      setLoading(false);
    }
    loadTest();
  }, [params.attemptId]);

  useEffect(() => {
    if (timeLeft <= 0 || loading) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, loading]);

  const handleSubmit = useCallback(async () => {
    setSubmitting(true);
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    try {
      const res = await fetch("/api/tests/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          attemptId: params.attemptId,
          answers,
          timeTaken,
        }),
      });
      if (res.ok) {
        router.push(`/dashboard/results/${params.attemptId}`);
      }
    } catch {
      setSubmitting(false);
    }
  }, [answers, params.attemptId, router, startTime]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (loading || submitting) return;
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
      } else if (e.key === "ArrowRight" && currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else if (["1", "2", "3", "4"].includes(e.key) && questions[currentIndex]) {
        const letter = String.fromCharCode(64 + parseInt(e.key));
        const q = questions[currentIndex];
        if (parseInt(e.key) <= q.options.length) {
          setAnswers(prev => ({ ...prev, [q.id]: letter }));
        }
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, questions, loading, submitting]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const isTimeLow = timeLeft < 60;

  if (!currentQuestion) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">No questions available for this test.</p>
        <Button className="mt-4" onClick={() => router.push("/dashboard/practice")}>
          Back to Practice Tests
        </Button>
      </div>
    );
  }

  return (
    <UpgradeGate feature="practice">
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Timer & Progress Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Badge variant={isTimeLow ? "danger" : "secondary"} className="gap-1.5 px-3 py-1.5">
            <Clock className="h-3.5 w-3.5" />
            {formatDuration(timeLeft)}
          </Badge>
          <span className="text-sm text-gray-500">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>
        <span className="text-sm text-gray-500">
          {answeredCount}/{questions.length} answered
        </span>
      </div>

      <ProgressBar value={currentIndex + 1} max={questions.length} size="sm" />

      {/* Question */}
      <Card>
        <CardContent className="p-8">
          <div className="mb-2 flex items-center gap-2">
            <Badge variant="secondary">{currentQuestion.topic?.name}</Badge>
            <Badge variant={
              currentQuestion.difficulty === "EASY" ? "success" :
              currentQuestion.difficulty === "MEDIUM" ? "warning" : "danger"
            }>
              {currentQuestion.difficulty}
            </Badge>
          </div>

          {currentQuestion.questionHtml ? (
            <div className="text-lg font-medium text-[#0f172a] mt-4 mb-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: currentQuestion.questionHtml }} />
          ) : (
            <p className="text-lg font-medium text-[#0f172a] mt-4 mb-8 leading-relaxed">
              {currentQuestion.questionText}
            </p>
          )}

          <div className="space-y-3">
            {(currentQuestion.options as string[]).map((option, i) => {
              const letter = String.fromCharCode(65 + i);
              const isSelected = answers[currentQuestion.id] === letter;

              return (
                <button
                  key={i}
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: letter }))}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                      isSelected ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"
                    }`}>
                      {letter}
                    </div>
                    <span className="text-[#0f172a]">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="gap-1.5"
        >
          <ChevronLeft className="h-4 w-4" /> Previous
        </Button>

        <span className="text-sm font-medium text-[var(--text-muted)]">
          Question {currentIndex + 1} of {questions.length}
        </span>

        {currentIndex < questions.length - 1 ? (
          <Button
            onClick={() => setCurrentIndex((prev) => prev + 1)}
            className="gap-1.5"
          >
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            variant="success"
            onClick={handleSubmit}
            disabled={submitting}
            className="gap-1.5"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Flag className="h-4 w-4" />}
            Submit Test
          </Button>
        )}
      </div>
    </div>
    </UpgradeGate>
  );
}
