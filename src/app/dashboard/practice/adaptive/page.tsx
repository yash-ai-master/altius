"use client";

import { useState, useCallback } from "react";
import { UpgradeGate } from "@/components/ui/upgrade-gate";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SubjectIcon } from "@/components/ui/subject-icon";
import {
  ArrowRight, CheckCircle, XCircle, Loader2, TrendingUp,
  TrendingDown, Minus, Zap, RotateCcw, Trophy
} from "lucide-react";
import { getSubjectLabel } from "@/lib/utils";

interface Question {
  id: string;
  questionText: string;
  questionHtml?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  subject: string;
  difficulty: string;
  topicSlug?: string;
}

const subjects = [
  { key: "ENGLISH", label: "English", desc: "Vocabulary, grammar, and spelling" },
  { key: "MATHS", label: "Maths", desc: "Arithmetic, fractions, geometry, and word problems" },
  { key: "VERBAL_REASONING", label: "Verbal Reasoning", desc: "Word patterns and analogies" },
  { key: "NON_VERBAL_REASONING", label: "Non-Verbal Reasoning", desc: "Shape sequences and spatial patterns" },
];

export default function AdaptivePracticePage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [difficulty, setDifficulty] = useState("MEDIUM");
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, total: 0, streak: 0 });
  const [seenTexts, setSeenTexts] = useState<string[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [done, setDone] = useState(false);

  const fetchNextQuestion = useCallback(async (subject: string, diff: string, wasCorrect?: boolean) => {
    setLoading(true);
    setSelectedAnswer(null);
    setShowResult(false);

    try {
      const res = await fetch("/api/practice/adaptive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          currentDifficulty: diff,
          wasCorrect,
          questionIndex,
          seenQuestionTexts: seenTexts,
        }),
      });
      const data = await res.json();

      if (data.done) {
        setDone(true);
        setLoading(false);
        return;
      }

      if (data.question) {
        setQuestion(data.question);
        setDifficulty(data.difficulty);
        setQuestionIndex(data.questionIndex);
        setSeenTexts(prev => [...prev, data.question.questionText]);
      }
    } catch {
      // handle error
    }
    setLoading(false);
  }, [questionIndex, seenTexts]);

  function startPractice(subject: string) {
    setSelectedSubject(subject);
    setStats({ correct: 0, wrong: 0, total: 0, streak: 0 });
    setSeenTexts([]);
    setQuestionIndex(0);
    setDone(false);
    fetchNextQuestion(subject, "MEDIUM");
  }

  function handleAnswer(letter: string) {
    if (showResult || !question) return;
    setSelectedAnswer(letter);
    setShowResult(true);

    const isCorrect = letter === question.correctAnswer;
    setStats(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      total: prev.total + 1,
      streak: isCorrect ? prev.streak + 1 : 0,
    }));
  }

  function nextQuestion() {
    if (!selectedSubject || !question) return;
    const wasCorrect = selectedAnswer === question.correctAnswer;
    fetchNextQuestion(selectedSubject, difficulty, wasCorrect);
  }

  function resetPractice() {
    setSelectedSubject(null);
    setQuestion(null);
    setDone(false);
    setStats({ correct: 0, wrong: 0, total: 0, streak: 0 });
  }

  if (!selectedSubject) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0f172a]">Adaptive Practice</h1>
          <p className="text-lg text-gray-500 mt-2">
            Questions adjust to your level — get one right and the next gets harder,
            get one wrong and it gets easier. No question repeats twice!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map((s) => (
            <Card key={s.key} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => startPractice(s.key)}>
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <SubjectIcon subject={s.key} size="lg" />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-[#0f172a]">{s.label}</h3>
                    <p className="text-base text-gray-500 mt-1">{s.desc}</p>
                    <div className="flex items-center gap-2 mt-4">
                      <Badge variant="secondary" className="gap-1">
                        <Zap className="h-3.5 w-3.5" /> Adaptive
                      </Badge>
                      <Badge variant="secondary">Never repeats</Badge>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 mt-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (done) {
    const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    return (
      <div className="max-w-2xl mx-auto space-y-8 py-8">
        <Card className="p-10 text-center">
          <Trophy className="h-16 w-16 text-amber-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-[#0f172a]">Session Complete!</h2>
          <p className="text-lg text-gray-500 mt-2">Great effort on your {getSubjectLabel(selectedSubject)} practice.</p>

          <div className="grid grid-cols-3 gap-6 mt-8">
            <div className="p-4 bg-emerald-50 rounded-xl">
              <p className="text-3xl font-bold text-emerald-600">{stats.correct}</p>
              <p className="text-sm text-emerald-700">Correct</p>
            </div>
            <div className="p-4 bg-red-50 rounded-xl">
              <p className="text-3xl font-bold text-red-600">{stats.wrong}</p>
              <p className="text-sm text-red-700">Wrong</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <p className="text-3xl font-bold text-blue-600">{pct}%</p>
              <p className="text-sm text-blue-700">Accuracy</p>
            </div>
          </div>

          <div className="flex gap-4 justify-center mt-8">
            <Button variant="secondary" size="lg" onClick={resetPractice} className="gap-2">
              <RotateCcw className="h-4 w-4" /> Choose Subject
            </Button>
            <Button size="lg" onClick={() => startPractice(selectedSubject)} className="gap-2">
              <Zap className="h-4 w-4" /> Practice Again
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (loading || !question) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600 mx-auto" />
          <p className="text-lg text-gray-500 mt-4">Generating your next question...</p>
        </div>
      </div>
    );
  }

  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <UpgradeGate feature="practice">
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Stats Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={resetPractice} className="gap-1.5">
            <RotateCcw className="h-4 w-4" /> Back
          </Button>
          <Badge variant="secondary" className="text-base px-3 py-1">
            {getSubjectLabel(selectedSubject)}
          </Badge>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-base">
            <CheckCircle className="h-5 w-5 text-emerald-500" />
            <span className="font-semibold text-emerald-700">{stats.correct}</span>
          </div>
          <div className="flex items-center gap-1.5 text-base">
            <XCircle className="h-5 w-5 text-red-500" />
            <span className="font-semibold text-red-700">{stats.wrong}</span>
          </div>
          {stats.streak >= 3 && (
            <Badge variant="warning" className="gap-1">
              🔥 {stats.streak} streak
            </Badge>
          )}
        </div>
      </div>

      <ProgressBar value={stats.total} max={20} size="sm" />

      {/* Difficulty Indicator */}
      <div className="flex items-center justify-center gap-2">
        <span className="text-sm text-gray-500">Difficulty:</span>
        <Badge variant={
          difficulty === "EASY" ? "success" :
          difficulty === "MEDIUM" ? "warning" : "danger"
        } className="gap-1">
          {difficulty === "EASY" && <TrendingDown className="h-3.5 w-3.5" />}
          {difficulty === "MEDIUM" && <Minus className="h-3.5 w-3.5" />}
          {difficulty === "HARD" && <TrendingUp className="h-3.5 w-3.5" />}
          {difficulty}
        </Badge>
        <span className="text-sm text-gray-400">Question #{stats.total + 1}</span>
      </div>

      {/* Question Card */}
      <Card>
        <CardContent className="p-8">
          {question.questionHtml ? (
            <div className="text-xl font-medium text-[#0f172a] mb-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: question.questionHtml }} />
          ) : (
            <p className="text-xl font-medium text-[#0f172a] mb-8 leading-relaxed">
              {question.questionText}
            </p>
          )}

          <div className="space-y-3">
            {(question.options as string[]).map((option, i) => {
              const letter = String.fromCharCode(65 + i);
              const isSelected = selectedAnswer === letter;
              const isCorrectOption = question.correctAnswer === letter;

              let borderClass = "border-gray-200 hover:border-gray-300 hover:bg-gray-50";
              if (showResult) {
                if (isCorrectOption) borderClass = "border-emerald-500 bg-emerald-50";
                else if (isSelected && !isCorrect) borderClass = "border-red-500 bg-red-50";
                else borderClass = "border-gray-200 opacity-60";
              } else if (isSelected) {
                borderClass = "border-blue-500 bg-blue-50";
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(letter)}
                  disabled={showResult}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all cursor-pointer disabled:cursor-default ${borderClass}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center text-base font-semibold shrink-0 ${
                      showResult && isCorrectOption ? "bg-emerald-600 text-white" :
                      showResult && isSelected && !isCorrect ? "bg-red-600 text-white" :
                      isSelected ? "bg-blue-600 text-white" :
                      "bg-gray-100 text-gray-600"
                    }`}>
                      {showResult && isCorrectOption ? <CheckCircle className="h-5 w-5" /> :
                       showResult && isSelected && !isCorrect ? <XCircle className="h-5 w-5" /> :
                       letter}
                    </div>
                    <span className="text-lg text-[#0f172a]">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Result & Explanation */}
          {showResult && (
            <div className={`mt-6 p-5 rounded-xl border ${
              isCorrect ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"
            }`}>
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600" />
                )}
                <span className={`text-lg font-semibold ${isCorrect ? "text-emerald-700" : "text-red-700"}`}>
                  {isCorrect ? "Correct!" : "Not quite right"}
                </span>
              </div>
              <p className="text-base text-gray-700 leading-relaxed">{question.explanation}</p>
              {!isCorrect && (
                <p className="text-base text-gray-500 mt-2">
                  The next question will be a bit easier to help you build confidence.
                </p>
              )}
              {isCorrect && difficulty !== "HARD" && (
                <p className="text-base text-gray-500 mt-2">
                  Great work! The next question will be a bit harder to challenge you.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Next Button */}
      {showResult && (
        <div className="flex justify-center">
          <Button size="lg" onClick={nextQuestion} className="gap-2 text-lg px-8">
            Next Question <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      )}

      {stats.total >= 15 && showResult && (
        <div className="flex justify-center">
          <Button variant="secondary" size="lg" onClick={() => setDone(true)} className="gap-2">
            <Trophy className="h-5 w-5" /> Finish Session
          </Button>
        </div>
      )}
    </div>
    </UpgradeGate>
  );
}
