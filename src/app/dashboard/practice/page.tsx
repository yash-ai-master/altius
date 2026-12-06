"use client";

import { useEffect, useState } from "react";
import { UpgradeGate } from "@/components/ui/upgrade-gate";
import { Card } from "@/components/ui/card";

type PracticeTest = {
  id: string;
  name: string;
  description: string | null;
  difficulty: string;
  timeLimit: number;
  questionCount: number;
};

type PracticeQuestion = {
  id: string;
  questionText: string;
  options: string[];
};

type AnswerResult = {
  questionId: string;
  questionText: string;
  options: string[];
  givenAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
};

type TestResult = {
  score: number;
  totalMarks: number;
  percentage: number;
  xpEarned: number;
  results: AnswerResult[];
};

export default function PracticeTestsPage() {
  const [tests, setTests] = useState<PracticeTest[]>([]);
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [selectedTest, setSelectedTest] = useState<PracticeTest | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [questionIndex, setQuestionIndex] = useState(0);
  const [result, setResult] = useState<TestResult | null>(null);
  const [loadingTests, setLoadingTests] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/tests")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Could not load practice tests.");
        if (active) setTests(data.tests);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load practice tests.");
      })
      .finally(() => {
        if (active) setLoadingTests(false);
      });
    return () => { active = false; };
  }, []);

  async function startTest(test: PracticeTest) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ testId: test.id }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not start this test.");
      setSelectedTest(test);
      setAttemptId(data.attemptId);
      setQuestions(data.questions);
      setAnswers({});
      setQuestionIndex(0);
      setResult(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not start this test.");
    } finally {
      setBusy(false);
    }
  }

  async function submitTest() {
    if (!attemptId) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/tests/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attemptId, answers }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not submit this test.");
      setResult(data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not submit this test.");
    } finally {
      setBusy(false);
    }
  }

  function backToTests() {
    setSelectedTest(null);
    setAttemptId(null);
    setQuestions([]);
    setAnswers({});
    setQuestionIndex(0);
    setResult(null);
    setError("");
  }

  const currentQuestion = questions[questionIndex];
  const answeredCount = Object.keys(answers).length;

  return (
    <UpgradeGate feature="practice">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--text)]">Practice</h1>
          <p className="mt-1 text-[var(--text-muted)]">
            Choose a maths set, answer at your own pace, then review your working.
          </p>
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {!selectedTest && (
          <div className="grid gap-4">
            {loadingTests ? (
              <Card className="p-5 text-sm text-[var(--text-muted)]">Loading practice sets…</Card>
            ) : tests.length === 0 ? (
              <Card className="space-y-2 p-5">
                <h2 className="font-semibold text-[var(--text)]">Practice sets are not loaded yet</h2>
                <p className="text-sm text-[var(--text-muted)]">
                  Run <code>npm run db:seed:questions</code> after setting up the database to add the 170 supplied questions.
                </p>
              </Card>
            ) : tests.map((test) => (
              <Card key={test.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold text-[var(--text)]">{test.name}</h2>
                    <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                      {test.difficulty.toLowerCase()}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{test.description}</p>
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    {test.questionCount} questions · about {Math.round(test.timeLimit / 60)} minutes
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => startTest(test)}
                  className="rounded-lg bg-[var(--teal-dark)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                >
                  {busy ? "Starting…" : "Start practice"}
                </button>
              </Card>
            ))}
          </div>
        )}

        {selectedTest && result && (
          <div className="space-y-5">
            <Card className="p-6 text-center">
              <p className="text-sm font-medium text-[var(--text-muted)]">{selectedTest.name}</p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--text)]">{result.score} / {result.totalMarks}</h2>
              <p className="mt-1 text-[var(--text-muted)]">{result.percentage}% correct</p>
              <p className="mt-2 text-sm font-semibold text-[var(--teal-dark)]">+{result.xpEarned} XP</p>
            </Card>

            <div className="space-y-3">
              <h3 className="font-semibold text-[var(--text)]">Review your answers</h3>
              {result.results.map((answer, index) => (
                <Card key={answer.questionId} className="space-y-2 p-4">
                  <p className="text-sm font-semibold text-[var(--text)]">
                    {index + 1}. {answer.questionText}
                  </p>
                  <p className={`text-sm font-medium ${answer.isCorrect ? "text-emerald-700" : "text-amber-700"}`}>
                    {answer.isCorrect ? "Correct" : `Correct answer: ${answer.correctAnswer}. ${answer.options[answer.correctAnswer.charCodeAt(0) - 65]}`}
                    {!answer.isCorrect && answer.givenAnswer && ` · Your answer: ${answer.givenAnswer}`}
                    {!answer.isCorrect && !answer.givenAnswer && " · Not answered"}
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">{answer.explanation}</p>
                </Card>
              ))}
            </div>
            <button type="button" onClick={backToTests} className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-muted)]">
              Back to practice sets
            </button>
          </div>
        )}

        {selectedTest && !result && currentQuestion && (
          <Card className="space-y-5 p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4 text-sm">
              <button type="button" onClick={backToTests} className="font-medium text-[var(--teal-dark)] hover:underline">
                ← All practice sets
              </button>
              <span className="text-[var(--text-muted)]">Question {questionIndex + 1} of {questions.length}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]" aria-label={`${questionIndex + 1} of ${questions.length} questions`}>
              <div className="h-full rounded-full bg-[var(--teal-dark)] transition-all" style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} />
            </div>

            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold leading-relaxed text-[var(--text)]">{currentQuestion.questionText}</legend>
              <div className="space-y-2">
                {currentQuestion.options.map((option, optionIndex) => {
                  const letter = String.fromCharCode(65 + optionIndex);
                  const checked = answers[currentQuestion.id] === letter;
                  return (
                    <label key={letter} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${checked ? "border-[var(--teal-dark)] bg-teal-50" : "border-[var(--border)] hover:bg-[var(--surface-muted)]"}`}>
                      <input
                        type="radio"
                        name={`question-${currentQuestion.id}`}
                        value={letter}
                        checked={checked}
                        onChange={() => setAnswers((current) => ({ ...current, [currentQuestion.id]: letter }))}
                        className="mt-1 accent-teal-700"
                      />
                      <span className="text-sm text-[var(--text)]"><strong>{letter}.</strong> {option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <p className="text-xs text-[var(--text-muted)]">{answeredCount} of {questions.length} answered</p>
              <div className="flex gap-2">
                <button type="button" disabled={questionIndex === 0 || busy} onClick={() => setQuestionIndex((i) => i - 1)} className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] disabled:opacity-40">
                  Previous
                </button>
                {questionIndex < questions.length - 1 ? (
                  <button type="button" disabled={busy} onClick={() => setQuestionIndex((i) => i + 1)} className="rounded-lg bg-[var(--teal-dark)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
                    Next
                  </button>
                ) : (
                  <button type="button" disabled={busy || answeredCount === 0} onClick={submitTest} className="rounded-lg bg-[var(--teal-dark)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
                    {busy ? "Submitting…" : "Finish test"}
                  </button>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>
    </UpgradeGate>
  );
}
