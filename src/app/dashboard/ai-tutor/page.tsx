"use client";

import { useState, useEffect } from "react";
import { UpgradeGate } from "@/components/ui/upgrade-gate";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import {
  Brain, Loader2, Target, Calendar, Lightbulb, Play,
  CheckCircle, XCircle, ArrowRight, Trophy, AlertTriangle,
  BookOpen, TrendingUp
} from "lucide-react";
import { getSubjectLabel } from "@/lib/utils";

interface RevisionPlan {
  predictedScore: number;
  weakAreas: { topic: string; subject: string; score: number; marksAtStake: number; recommendation: string }[];
  strongAreas: { topic: string; subject: string; score: number }[];
  recentPerformance: { subject: string | null; percentage: number | null; date: string | null }[];
  weeklyPlan: { day: string; focus: string; subject: string; activity: string; duration: string }[];
}

interface GeneratedQuestion {
  id: string;
  questionText: string;
  questionHtml?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  subject: string;
  difficulty: string;
  topicSlug: string;
}

type View = "home" | "plan" | "practice" | "results";

export default function AITutorPage() {
  const router = useRouter();
  const [view, setView] = useState<View>("home");
  const [plan, setPlan] = useState<RevisionPlan | null>(null);
  const [loading, setLoading] = useState(false);

  // Practice state
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<Record<string, { correct: boolean; selected: string }>>({});
  const [practiceSubject, setPracticeSubject] = useState("");
  const [practiceTopic, setPracticeTopic] = useState("");

  useEffect(() => {
    getRevisionPlan();
  }, []);

  async function getRevisionPlan() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "revision-plan" }),
      });
      if (res.ok) {
        const data = await res.json();
        setPlan(data);
      }
    } catch {
      // handle error
    }
    setLoading(false);
  }

  async function startWeaknessPractice(subject: string, topicSlug: string) {
    setLoading(true);
    setPracticeSubject(subject);
    setPracticeTopic(topicSlug);
    setCurrentQIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers({});

    try {
      const res = await fetch("/api/questions/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          difficulty: "MEDIUM",
          topicSlug,
          count: 10,
        }),
      });
      const data = await res.json();
      if (data.questions?.length > 0) {
        setQuestions(data.questions);
        setView("practice");
      }
    } catch {
      // handle error
    }
    setLoading(false);
  }

  function handleAnswer(letter: string) {
    if (showResult || !questions[currentQIndex]) return;
    setSelectedAnswer(letter);
    setShowResult(true);
    const isCorrect = letter === questions[currentQIndex].correctAnswer;
    setAnswers(prev => ({
      ...prev,
      [questions[currentQIndex].id]: { correct: isCorrect, selected: letter },
    }));
  }

  function nextQuestion() {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setView("results");
    }
  }

  const score = Object.values(answers).filter(a => a.correct).length;
  const total = Object.keys(answers).length;
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  // Practice view
  if (view === "practice" && questions.length > 0) {
    const q = questions[currentQIndex];
    const isCorrect = selectedAnswer === q?.correctAnswer;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#0f172a]">
              Weakness Practice: {practiceTopic.replace(/-/g, " ")}
            </h2>
            <p className="text-base text-gray-500">{getSubjectLabel(practiceSubject)}</p>
          </div>
          <Badge variant="secondary" className="text-base">
            {currentQIndex + 1} / {questions.length}
          </Badge>
        </div>

        <ProgressBar value={currentQIndex + 1} max={questions.length} />

        <Card>
          <CardContent className="p-8">
            {q.questionHtml ? (
              <div className="text-xl font-medium text-[#0f172a] mb-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: q.questionHtml }} />
            ) : (
              <p className="text-xl font-medium text-[#0f172a] mb-8 leading-relaxed">
                {q.questionText}
              </p>
            )}
            <div className="space-y-3">
              {(q.options as string[]).map((option, i) => {
                const letter = String.fromCharCode(65 + i);
                const isSelected = selectedAnswer === letter;
                const isCorrectOption = q.correctAnswer === letter;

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

            {showResult && (
              <div className={`mt-6 p-5 rounded-xl border ${
                isCorrect ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {isCorrect ? <CheckCircle className="h-5 w-5 text-emerald-600" /> : <XCircle className="h-5 w-5 text-red-600" />}
                  <span className={`text-lg font-semibold ${isCorrect ? "text-emerald-700" : "text-red-700"}`}>
                    {isCorrect ? "Correct!" : "Not quite right"}
                  </span>
                </div>
                <p className="text-base text-gray-700">{q.explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {showResult && (
          <div className="flex justify-center">
            <Button size="lg" onClick={nextQuestion} className="gap-2 text-lg px-8">
              {currentQIndex < questions.length - 1 ? (
                <>Next Question <ArrowRight className="h-5 w-5" /></>
              ) : (
                <>See Results <Trophy className="h-5 w-5" /></>
              )}
            </Button>
          </div>
        )}
      </div>
    );
  }

  // Results view
  if (view === "results") {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <Card className="p-10 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 mb-6">
            <Trophy className="h-10 w-10 text-amber-600" />
          </div>
          <h2 className="text-3xl font-bold text-[#0f172a]">Practice Complete!</h2>
          <p className="text-lg text-gray-500 mt-2 capitalize">
            {practiceTopic.replace(/-/g, " ")} — {getSubjectLabel(practiceSubject)}
          </p>

          <div className="grid grid-cols-3 gap-6 mt-8 mb-8">
            <div className="p-4 bg-emerald-50 rounded-xl">
              <p className="text-3xl font-bold text-emerald-600">{score}</p>
              <p className="text-base text-emerald-700">Correct</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <p className="text-3xl font-bold text-blue-600">{total}</p>
              <p className="text-base text-blue-700">Questions</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-xl">
              <p className="text-3xl font-bold text-purple-600">{pct}%</p>
              <p className="text-base text-purple-700">Score</p>
            </div>
          </div>

          {pct >= 80 ? (
            <p className="text-lg text-emerald-600 font-semibold mb-6">
              Excellent! This weakness is improving — keep it up!
            </p>
          ) : pct >= 50 ? (
            <p className="text-lg text-amber-600 font-semibold mb-6">
              Good effort — keep practising this topic to strengthen it further.
            </p>
          ) : (
            <p className="text-lg text-red-600 font-semibold mb-6">
              This topic needs more work. Try again or revisit the explanations.
            </p>
          )}

          <div className="flex gap-3 justify-center">
            <Button variant="secondary" size="lg" onClick={() => { setView("home"); getRevisionPlan(); }}>
              Back to Tutor
            </Button>
            <Button size="lg" onClick={() => startWeaknessPractice(practiceSubject, practiceTopic)} className="gap-2">
              <Play className="h-5 w-5" /> Retry
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Home view
  return (
    <UpgradeGate feature="ai-tutor">
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0f172a]">AI Tutor</h1>
        <p className="text-gray-500 mt-1">Personalised guidance based on your performance</p>
      </div>

      {loading && !plan ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : !plan || (plan.weakAreas.length === 0 && plan.strongAreas.length === 0) ? (
        // No data state
        <Card className="p-10 text-center">
          <Brain className="h-16 w-16 text-gray-200 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#0f172a]">Start Practising First</h2>
          <p className="text-gray-500 mt-2 max-w-md mx-auto">
            Complete some practice tests or learning journey lessons so the AI tutor can
            analyse your strengths and weaknesses.
          </p>
          <div className="flex gap-3 justify-center mt-6">
            <Button onClick={() => router.push("/dashboard/learning-journey")} className="gap-2">
              <BookOpen className="h-4 w-4" /> Learning Journey
            </Button>
            <Button variant="secondary" onClick={() => router.push("/dashboard/mocks")} className="gap-2">
              <Target className="h-4 w-4" /> Mock Exams
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Predicted Exam Score */}
          <Card className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white border-0">
            <CardContent className="py-6">
              <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-3xl font-bold">{plan.predictedScore}%</span>
                </div>
                <div>
                  <p className="text-sm text-blue-100 font-medium uppercase tracking-wide">Predicted Exam Score</p>
                  <p className="text-2xl font-bold">
                    {plan.predictedScore >= 85 ? "Strong Pass" :
                     plan.predictedScore >= 75 ? "Comfortable Pass" :
                     plan.predictedScore >= 60 ? "Borderline Pass" :
                     "Needs More Work"}
                  </p>
                  {plan.weakAreas.length > 0 && (
                    <p className="text-sm text-blue-200 mt-0.5">
                      Fixing your weak areas could add ~{plan.weakAreas.reduce((s, a) => s + a.marksAtStake, 0)} marks
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weak Areas — Actionable */}
          {plan.weakAreas.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <AlertTriangle className="h-5 w-5" />
                  Areas Needing Work
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {plan.weakAreas.map((area) => (
                  <div key={area.topic} className="flex items-center justify-between p-4 rounded-lg bg-red-50 border border-red-100">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-[#0f172a] capitalize">{area.topic.replace(/-/g, " ")}</p>
                        <Badge variant="secondary">{getSubjectLabel(area.subject)}</Badge>
                        <Badge variant="danger">~{area.marksAtStake} marks at stake</Badge>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <ProgressBar value={area.score} max={100} size="sm" className="flex-1 max-w-48" />
                        <span className="text-sm font-semibold text-red-600">{area.score}%</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">{area.recommendation}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => startWeaknessPractice(area.subject, area.topic)}
                      disabled={loading}
                      className="gap-1.5 ml-4 shrink-0"
                    >
                      {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                      Practise Now
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Strong Areas */}
          {plan.strongAreas.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-emerald-600">
                  <TrendingUp className="h-5 w-5" />
                  Your Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {plan.strongAreas.map((area) => (
                    <div key={area.topic} className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                      <div>
                        <p className="font-medium text-[#0f172a] capitalize">{area.topic.replace(/-/g, " ")}</p>
                        <p className="text-sm text-gray-500">{getSubjectLabel(area.subject)}</p>
                      </div>
                      <Badge variant="success">{area.score}%</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Performance */}
          {plan.recentPerformance && plan.recentPerformance.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  Recent Test Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {plan.recentPerformance.map((perf, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{perf.subject ? getSubjectLabel(perf.subject) : "Mixed"}</Badge>
                        {perf.date && (
                          <span className="text-sm text-gray-400">
                            {new Date(perf.date).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <Badge variant={
                        (perf.percentage || 0) >= 80 ? "success" :
                        (perf.percentage || 0) >= 60 ? "warning" : "danger"
                      }>
                        {perf.percentage || 0}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Weekly Plan */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  Your Weekly Study Plan
                </CardTitle>
                <Button variant="secondary" size="sm" onClick={getRevisionPlan} disabled={loading} className="gap-1.5">
                  {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Lightbulb className="h-3.5 w-3.5" />}
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left text-xs font-medium text-gray-500 uppercase py-2 px-3">Day</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase py-2 px-3">Focus</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase py-2 px-3">Subject</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase py-2 px-3">Activity</th>
                      <th className="text-left text-xs font-medium text-gray-500 uppercase py-2 px-3">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.weeklyPlan.map((day) => (
                      <tr key={day.day} className="border-b border-gray-100 last:border-0">
                        <td className="py-3 px-3 font-medium text-sm text-[#0f172a]">{day.day}</td>
                        <td className="py-3 px-3 text-sm capitalize">{day.focus}</td>
                        <td className="py-3 px-3">
                          <Badge variant="secondary">{day.subject === "ALL" ? "All Subjects" : getSubjectLabel(day.subject)}</Badge>
                        </td>
                        <td className="py-3 px-3 text-sm text-gray-500">{day.activity}</td>
                        <td className="py-3 px-3">
                          <Badge variant="blue">{day.duration}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
    </UpgradeGate>
  );
}
