import { requireAuth } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { BookOpen, Trophy, Flame, ArrowRight, Zap, Brain, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SubjectIcon } from "@/components/ui/subject-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DayChangeRefresh } from "@/components/ui/day-change-refresh";
import Link from "next/link";
import { getSubjectLabel, getVisibleSubjects } from "@/lib/utils";
import { currentStreakDays } from "@/lib/streaks";

function getGrade(score: number): { label: string; color: string } {
  if (score >= 95) return { label: "A*", color: "text-[var(--gold)]" };
  if (score >= 85) return { label: "A", color: "text-emerald-600" };
  if (score >= 75) return { label: "B", color: "text-[var(--teal-dark)]" };
  if (score >= 60) return { label: "C", color: "text-blue-600" };
  if (score >= 40) return { label: "D", color: "text-orange-500" };
  return { label: "E", color: "text-red-500" };
}

function getNextGradeTarget(score: number): { grade: string; needed: number } | null {
  const thresholds = [
    { grade: "D", min: 40 }, { grade: "C", min: 60 }, { grade: "B", min: 75 },
    { grade: "A", min: 85 }, { grade: "A*", min: 95 },
  ];
  for (const t of thresholds) {
    if (score < t.min) return { grade: t.grade, needed: Math.ceil(t.min - score) };
  }
  return null;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const wordsOfTheDay = [
  { word: "Abundant", type: "adjective", meaning: "Existing in large quantities; more than enough.", example: "The garden had an abundant supply of fresh vegetables." },
  { word: "Benevolent", type: "adjective", meaning: "Well-meaning and kindly.", example: "The benevolent teacher stayed late to help her students." },
  { word: "Concise", type: "adjective", meaning: "Giving a lot of information clearly in a few words.", example: "His concise summary covered all the key points." },
  { word: "Diligent", type: "adjective", meaning: "Having or showing care in one's work or duties.", example: "The diligent student checked her work twice before handing it in." },
  { word: "Eloquent", type: "adjective", meaning: "Fluent or persuasive in speaking or writing.", example: "She gave an eloquent speech at the school assembly." },
  { word: "Flourish", type: "verb", meaning: "To grow or develop in a healthy way.", example: "The plants began to flourish after the rain." },
  { word: "Gratitude", type: "noun", meaning: "The quality of being thankful.", example: "He expressed his gratitude with a handwritten letter." },
  { word: "Hesitant", type: "adjective", meaning: "Slow to act or speak through lack of confidence.", example: "She was hesitant to raise her hand in class." },
  { word: "Impartial", type: "adjective", meaning: "Treating all people and sides equally; fair.", example: "A good judge must be impartial." },
  { word: "Jubilant", type: "adjective", meaning: "Feeling or expressing great happiness.", example: "The team were jubilant after winning the final." },
  { word: "Keen", type: "adjective", meaning: "Eager or enthusiastic.", example: "She was keen to start her new project." },
  { word: "Luminous", type: "adjective", meaning: "Giving off light; bright or shining.", example: "The luminous moon lit up the night sky." },
  { word: "Meticulous", type: "adjective", meaning: "Showing great attention to detail.", example: "His meticulous planning ensured the event ran smoothly." },
  { word: "Negligent", type: "adjective", meaning: "Failing to take proper care over something.", example: "The negligent driver caused the accident." },
  { word: "Obscure", type: "adjective", meaning: "Not well known; hard to understand.", example: "The meaning of the poem was obscure." },
  { word: "Persevere", type: "verb", meaning: "To continue trying despite difficulty.", example: "She persevered with her revision even when it was hard." },
  { word: "Quaint", type: "adjective", meaning: "Attractively unusual or old-fashioned.", example: "They visited a quaint village in the countryside." },
  { word: "Resilient", type: "adjective", meaning: "Able to recover quickly from difficulties.", example: "Children are often more resilient than adults expect." },
  { word: "Scrutinise", type: "verb", meaning: "To examine or inspect closely and thoroughly.", example: "The teacher scrutinised every answer on the test." },
  { word: "Tenacious", type: "adjective", meaning: "Holding firmly to something; persistent.", example: "Her tenacious attitude helped her overcome every obstacle." },
  { word: "Unanimous", type: "adjective", meaning: "Fully in agreement.", example: "The decision was unanimous — everyone voted yes." },
  { word: "Vivid", type: "adjective", meaning: "Producing powerful feelings or strong, clear images in the mind.", example: "She gave a vivid description of the sunset." },
  { word: "Wary", type: "adjective", meaning: "Feeling or showing caution about possible dangers.", example: "He was wary of the slippery path." },
  { word: "Yearn", type: "verb", meaning: "To have an intense feeling of longing for something.", example: "She yearned for the summer holidays." },
  { word: "Zealous", type: "adjective", meaning: "Having great energy or enthusiasm for a cause.", example: "The zealous volunteers cleaned the entire park." },
  { word: "Candid", type: "adjective", meaning: "Truthful and straightforward; frank.", example: "He gave a candid account of what happened." },
  { word: "Diminish", type: "verb", meaning: "To make or become less.", example: "The noise began to diminish as the crowd left." },
  { word: "Exquisite", type: "adjective", meaning: "Extremely beautiful and delicate.", example: "The exquisite painting hung in the gallery." },
  { word: "Frugal", type: "adjective", meaning: "Sparing or economical with money or food.", example: "Her frugal habits meant she always had savings." },
  { word: "Hostile", type: "adjective", meaning: "Unfriendly; showing opposition.", example: "The hostile weather made the journey dangerous." },
  { word: "Immense", type: "adjective", meaning: "Extremely large or great.", example: "The immense mountain towered above the valley." },
];

function getWordOfTheDay() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return wordsOfTheDay[dayOfYear % wordsOfTheDay.length];
}

function getEncouragement(streak: number, readiness: number, totalAttempts: number, trendDiff: number): string {
  if (totalAttempts === 0) return "Your preparation starts here. Let's build something great.";
  if (trendDiff >= 10) return "Your scores are climbing fast. Whatever you're doing, it's working.";
  if (trendDiff > 0) return "You're improving. Each session is making a difference.";
  if (streak >= 14) return `${streak} days in a row. That kind of consistency wins exams.`;
  if (streak >= 7) return "A full week of practice. That discipline will show on exam day.";
  if (readiness >= 80) return "You're in a strong position. Let's keep sharpening the edges.";
  if (readiness >= 60) return "Solid progress. A few more sessions and you'll feel it click.";
  return "Every expert started where you are. Keep going.";
}

function getStreakMessage(streak: number): string {
  if (streak === 0) return "Start your streak today";
  if (streak < 3) return "Getting started — keep it up";
  if (streak < 7) return `${7 - streak} days to a full week`;
  if (streak < 14) return `${14 - streak} days to a two-week streak`;
  if (streak < 30) return `${30 - streak} days to a monthly streak`;
  return "Incredible dedication";
}

function getSubjectInsight(subject: string, avg: number, trendDiff: number): string {
  if (avg === 0) return "Not started yet";
  if (trendDiff > 5) return "Improving quickly";
  if (avg >= 90) return "Strong — keep it sharp";
  if (avg >= 75) return "Good progress";
  if (avg >= 60) return "Building confidence";
  return "Needs attention";
}

export default async function DashboardPage() {
  const session = await requireAuth();
  const userId = session.user.id;

  let student = await db.studentProfile.findUnique({
    where: { userId },
    include: {
      skillScores: true,
      achievements: { orderBy: { earnedAt: "desc" }, take: 5 },
      testAttempts: {
        where: { status: "COMPLETED" },
        orderBy: { completedAt: "desc" },
        take: 20,
      },
    },
  });

  if (!student) {
    try {
      await db.studentProfile.create({ data: { userId } });
    } catch { /* FK may not exist */ }
    student = await db.studentProfile.findUnique({
      where: { userId },
      include: {
        skillScores: true,
        achievements: { orderBy: { earnedAt: "desc" }, take: 5 },
        testAttempts: {
          where: { status: "COMPLETED" },
          orderBy: { completedAt: "desc" },
          take: 20,
        },
      },
    });
    if (!student) {
      return (
        <div className="text-center py-20">
          <h2 className="font-heading text-xl font-semibold text-[var(--text)]">Welcome to Altius</h2>
          <p className="text-[var(--text-muted)] mt-2">We&apos;re setting up your profile. Please refresh in a moment.</p>
        </div>
      );
    }
  }

  const currentStreak = currentStreakDays(student.streakDays, student.lastActiveDate);
  const examMode = student.examMode || "ELEVEN_PLUS";
  const visibleSubjects = getVisibleSubjects(examMode);

  const journey = await db.learningJourney.findUnique({
    where: { studentId: student.id },
    include: { lessons: true },
  });

  const journeyDay = journey?.currentDay ?? 0;
  const totalLessonsCompleted = journey?.lessons.filter(l => l.completed).length ?? 0;
  const todayLessons = journey?.lessons.filter(l => l.dayNumber === journeyDay) ?? [];
  const todayCompleted = todayLessons.filter(l => l.completed).length;
  const todayTotal = todayLessons.length;

  const totalAttempts = student.testAttempts.length;
  const avgScore = totalAttempts > 0
    ? Math.round(student.testAttempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / totalAttempts)
    : 0;

  const subjectAverages = visibleSubjects.map((subject) => {
    const scores = student.skillScores.filter((s) => s.subject === subject);
    const avg = scores.length > 0
      ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
      : 0;
    return { subject, average: avg };
  });

  const overallReadiness = subjectAverages.reduce((sum, s) => sum + s.average, 0) / visibleSubjects.length;

  const weakest = [...subjectAverages].sort((a, b) => a.average - b.average)[0];
  const strongest = [...subjectAverages].sort((a, b) => b.average - a.average)[0];
  const weakTopics = student.skillScores
    .filter(s => s.score < 60 && visibleSubjects.includes(s.subject))
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  const recent5 = student.testAttempts.slice(0, 5);
  const prev5 = student.testAttempts.slice(5, 10);
  const recent5Avg = recent5.length > 0
    ? Math.round(recent5.reduce((s, a) => s + (a.percentage || 0), 0) / recent5.length) : 0;
  const prev5Avg = prev5.length > 0
    ? Math.round(prev5.reduce((s, a) => s + (a.percentage || 0), 0) / prev5.length) : 0;
  const trendDiff = prev5.length > 0 ? recent5Avg - prev5Avg : 0;

  const hasProgress = student.skillScores.length > 0 || totalAttempts > 0 || totalLessonsCompleted > 0;
  const wotd = getWordOfTheDay();
  const firstName = session.user.firstName || "there";

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <DayChangeRefresh />

      {/* 1. Personal greeting */}
      <div className="pt-2">
        <h1 className="font-heading text-2xl font-bold text-[var(--text)]">
          {getGreeting()}, {firstName}
        </h1>
        <p className="text-[var(--text-muted)] mt-1 leading-relaxed">
          {getEncouragement(currentStreak, overallReadiness, totalAttempts, trendDiff)}
        </p>
      </div>

      {/* 2. Primary next step — the single most important card */}
      <Link href="/dashboard/learning-journey" className="block group">
        <div className="rounded-2xl bg-[var(--navy)] text-white p-6 sm:p-8 transition-all group-hover:shadow-lg">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              {todayTotal > 0 && todayCompleted < todayTotal ? (
                <>
                  <p className="text-sm text-white/60 font-medium">What&apos;s next</p>
                  <p className="font-heading text-xl sm:text-2xl font-bold mt-1">
                    {todayTotal - todayCompleted} session{todayTotal - todayCompleted !== 1 ? "s" : ""} left today
                  </p>
                  <p className="text-sm text-white/60 mt-2">
                    You&apos;ve done {todayCompleted} already — keep the momentum going.
                  </p>
                </>
              ) : todayTotal > 0 && todayCompleted === todayTotal ? (
                <>
                  <p className="text-sm text-[var(--gold)] font-medium">All done for today</p>
                  <p className="font-heading text-xl sm:text-2xl font-bold mt-1">Nice work, {firstName}.</p>
                  <p className="text-sm text-white/60 mt-2">Come back tomorrow for fresh sessions. Or try a practice test below.</p>
                </>
              ) : hasProgress ? (
                <>
                  <p className="text-sm text-white/60 font-medium">Pick up where you left off</p>
                  <p className="font-heading text-xl sm:text-2xl font-bold mt-1">Continue your learning journey</p>
                  <p className="text-sm text-white/60 mt-2">
                    {weakest.average > 0 && weakest.average < 70
                      ? `${getSubjectLabel(weakest.subject)} could use some attention — a focused session goes a long way.`
                      : `You're averaging ${Math.round(overallReadiness)}% across all subjects.`
                    }
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm text-[var(--teal)] font-medium">Welcome to Altius</p>
                  <p className="font-heading text-xl sm:text-2xl font-bold mt-1">Start your first session</p>
                  <p className="text-sm text-white/60 mt-2">We&apos;ll guide you through structured daily practice across all four subjects.</p>
                </>
              )}
            </div>
            <div className="shrink-0">
              <div className="h-12 w-12 rounded-xl bg-[var(--teal)] flex items-center justify-center group-hover:scale-105 transition-transform">
                <ArrowRight className="h-6 w-6 text-[var(--navy)]" />
              </div>
            </div>
          </div>
          {todayTotal > 0 && (
            <div className="mt-5">
              <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--teal)] transition-all duration-700"
                  style={{ width: `${(todayCompleted / todayTotal) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </Link>

      {/* 3. Progress snapshot — compact, scannable */}
      {hasProgress && (
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-[var(--border)] p-4 text-center">
            <div className="flex justify-center mb-1.5">
              <Flame className={`h-5 w-5 ${currentStreak >= 7 ? "text-orange-500" : "text-[var(--text-muted)]"}`} />
            </div>
            <p className="font-heading text-2xl font-bold text-[var(--text)]">{currentStreak}</p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">day streak</p>
          </div>
          <div className="rounded-xl border border-[var(--border)] p-4 text-center">
            <div className="flex justify-center mb-1.5">
              <Zap className="h-5 w-5 text-[var(--gold)]" />
            </div>
            <p className="font-heading text-2xl font-bold text-[var(--text)]">{student.totalXp.toLocaleString()}</p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">total XP</p>
          </div>
          <div className="rounded-xl border border-[var(--border)] p-4 text-center">
            <div className="flex justify-center mb-1.5">
              <BookOpen className="h-5 w-5 text-[var(--teal)]" />
            </div>
            <p className="font-heading text-2xl font-bold text-[var(--text)]">{totalLessonsCompleted}</p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">sessions done</p>
          </div>
        </div>
      )}

      {/* 4. Streak encouragement — only when there's something to say */}
      {currentStreak > 0 && currentStreak < 30 && (
        <div className="rounded-xl bg-orange-50 border border-orange-100 px-4 py-3 flex items-center gap-3">
          <Flame className="h-5 w-5 text-orange-500 shrink-0" />
          <p className="text-sm text-orange-800">
            <span className="font-semibold">{currentStreak}-day streak.</span>
            {" "}{getStreakMessage(currentStreak)}.
          </p>
        </div>
      )}

      {/* 5. Personalised insight — feels like a tutor noticing something */}
      {hasProgress && (weakTopics.length > 0 || strongest.average > 0) && (
        <Card className="border-[var(--teal)]/20 bg-[var(--teal)]/5">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[var(--teal)]/10 p-2 mt-0.5 shrink-0">
                <Brain className="h-5 w-5 text-[var(--teal-dark)]" />
              </div>
              <div>
                <p className="text-sm text-[var(--text)] leading-relaxed">
                  {trendDiff >= 5 && strongest.average >= 80 ? (
                    <>Your scores have gone up {trendDiff}% recently — especially in {getSubjectLabel(strongest.subject)}, where you&apos;re at {strongest.average}%. </>
                  ) : weakTopics.length > 0 ? (
                    <>{getSubjectLabel(weakTopics[0].subject).split(" ")[0]} topics like <span className="font-medium">{weakTopics[0].topicSlug.replace(/-/g, " ")}</span> are where the easy marks are — a focused session here could make a real difference. </>
                  ) : weakest.average < 70 && weakest.average > 0 ? (
                    <>{getSubjectLabel(weakest.subject)} is at {weakest.average}% — a few targeted sessions could bring that up quickly. </>
                  ) : (
                    <>You&apos;re well-rounded across subjects. Keep practising to stay sharp before the exam. </>
                  )}
                  <Link href="/dashboard/ai-tutor" className="font-semibold text-[var(--teal-dark)] underline underline-offset-2">
                    Ask Altius for help
                  </Link>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 6. How you're doing — subject breakdown */}
      <div>
        <h2 className="font-heading text-lg font-semibold text-[var(--text)] mb-3">How you&apos;re doing</h2>
        <div className="space-y-3">
          {subjectAverages.map(({ subject, average }) => {
            const grade = getGrade(average);
            const target = getNextGradeTarget(average);
            return (
              <div key={subject} className="rounded-xl border border-[var(--border)] p-4">
                <div className="flex items-center gap-3 mb-2">
                  <SubjectIcon subject={subject} size="sm" />
                  <div className="flex-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-[var(--text)]">{getSubjectLabel(subject)}</span>
                    <div className="flex items-center gap-2">
                      {average > 0 && <span className={`text-xs font-bold ${grade.color}`}>Grade {grade.label}</span>}
                      <span className="text-sm font-semibold text-[var(--text)]">{average > 0 ? `${average}%` : "—"}</span>
                    </div>
                  </div>
                </div>
                <ProgressBar value={average} />
                <p className="text-xs text-[var(--text-muted)] mt-1.5">
                  {average === 0 ? "Complete a session to start tracking" :
                   target ? `${target.needed}% to Grade ${target.grade} — ${getSubjectInsight(subject, average, trendDiff)}` :
                   getSubjectInsight(subject, average, trendDiff)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 7. Recent results — scannable, not cluttered */}
      {totalAttempts > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-heading text-lg font-semibold text-[var(--text)]">Recent results</h2>
            <Link href="/dashboard/results" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {student.testAttempts.slice(0, 4).map((attempt) => (
              <div key={attempt.id} className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-[var(--surface)] transition-colors">
                <div className="flex items-center gap-3">
                  {attempt.subject && <SubjectIcon subject={attempt.subject} size="sm" />}
                  <div>
                    <p className="text-sm font-medium text-[var(--text)]">
                      {attempt.subject ? getSubjectLabel(attempt.subject) : "Mixed"}
                      {attempt.type === "MOCK_EXAM" ? " mock" : " practice"}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {attempt.completedAt ? new Date(attempt.completedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : ""}
                    </p>
                  </div>
                </div>
                <Badge variant={
                  (attempt.percentage || 0) >= 80 ? "success" :
                  (attempt.percentage || 0) >= 60 ? "blue" : "warning"
                }>
                  {attempt.score}/{attempt.totalMarks} ({attempt.percentage}%)
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. Word of the day — small, delightful, not competing for attention */}
      <div className="rounded-xl bg-[var(--gold)]/8 border border-[var(--gold)]/20 p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--gold)] mb-1">Word of the day</p>
            <p className="font-heading text-lg font-bold text-[var(--text)]">{wotd.word} <span className="text-sm font-normal text-[var(--text-muted)] italic">{wotd.type}</span></p>
            <p className="text-sm text-[var(--text-muted)] mt-1">{wotd.meaning}</p>
            <p className="text-xs text-[var(--text-muted)]/70 mt-1.5 italic">&ldquo;{wotd.example}&rdquo;</p>
          </div>
          <Link href="/dashboard/vocabulary" className="shrink-0 text-xs font-semibold text-[var(--navy)] bg-white/80 hover:bg-white rounded-lg px-3 py-1.5 transition-colors mt-1">
            Revise words
          </Link>
        </div>
      </div>

      {/* 9. Other things you can do — secondary, not competing */}
      <div>
        <h2 className="font-heading text-lg font-semibold text-[var(--text)] mb-3">More to explore</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link href="/dashboard/practice" className="block">
            <div className="rounded-xl border border-[var(--border)] p-4 hover:bg-[var(--surface)] transition-colors h-full">
              <Clock className="h-5 w-5 text-[var(--text-muted)] mb-2" />
              <p className="text-sm font-medium text-[var(--text)]">Timed practice</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">20 questions, timed</p>
            </div>
          </Link>
          <Link href="/dashboard/mocks" className="block">
            <div className="rounded-xl border border-[var(--border)] p-4 hover:bg-[var(--surface)] transition-colors h-full">
              <BookOpen className="h-5 w-5 text-[var(--text-muted)] mb-2" />
              <p className="text-sm font-medium text-[var(--text)]">Mock exam</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Full exam conditions</p>
            </div>
          </Link>
          <Link href="/dashboard/ai-tutor" className="block">
            <div className="rounded-xl border border-[var(--border)] p-4 hover:bg-[var(--surface)] transition-colors h-full">
              <Brain className="h-5 w-5 text-[var(--text-muted)] mb-2" />
              <p className="text-sm font-medium text-[var(--text)]">Ask Altius</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Help with any topic</p>
            </div>
          </Link>
        </div>
      </div>

      {/* 10. Achievements — quiet celebration */}
      {student.achievements.length > 0 && (
        <div className="pb-4">
          <div className="flex flex-wrap gap-2">
            {student.achievements.map((a) => (
              <div key={a.id} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--gold)]/10 border border-[var(--gold)]/20">
                <Trophy className="h-3 w-3 text-[var(--gold)]" />
                <span className="text-xs font-medium text-[var(--text)]">{a.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
