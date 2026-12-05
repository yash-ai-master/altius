"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SubjectIcon } from "@/components/ui/subject-icon";
import {
  Loader2, CheckCircle, XCircle, Play, ArrowRight, ArrowLeft,
  Trophy, Star, Flame, Zap, Rocket, Brain,
  BookOpen, Lightbulb, GraduationCap, Target, Sparkles, Crown,
  Shuffle, ChevronRight, ChevronLeft,
} from "lucide-react";
import { getSubjectLabel, getVisibleSubjects } from "@/lib/utils";
import { LESSON_CONTENT, type LessonContent } from "@/lib/lesson-content";

// ── Subtopic definitions per subject ──

const SUBJECT_SUBTOPICS: Record<string, { slug: string; label: string; description: string }[]> = {
  ENGLISH: [
    { slug: "comprehension", label: "Comprehension", description: "Read passages and answer questions about them" },
    { slug: "grammar", label: "Grammar & Punctuation", description: "Sentence structure, word classes and punctuation" },
    { slug: "spelling", label: "Spelling", description: "Commonly misspelt words and spelling rules" },
    { slug: "vocabulary", label: "Vocabulary", description: "Synonyms, antonyms and word meanings" },
  ],
  MATHS: [
    { slug: "arithmetic", label: "Arithmetic", description: "Addition, subtraction, multiplication and division" },
    { slug: "fractions-decimals", label: "Fractions & Decimals", description: "Fractions, decimals and percentages" },
    { slug: "geometry", label: "Geometry", description: "Shapes, angles, perimeter and area" },
    { slug: "word-problems", label: "Word Problems", description: "Multi-step real-world problems" },
    { slug: "algebra", label: "Algebra", description: "Missing numbers, sequences and simple equations" },
    { slug: "measurement", label: "Measurement", description: "Units, converting measures, time and money" },
    { slug: "data-handling", label: "Data Handling", description: "Tables, charts, mean, median and mode" },
    { slug: "ratio-proportion", label: "Ratio & Proportion", description: "Scaling, sharing and comparing quantities" },
    { slug: "number-properties", label: "Number Properties", description: "Primes, factors, multiples and square numbers" },
  ],
  VERBAL_REASONING: [
    { slug: "word-patterns", label: "Word Patterns", description: "Hidden words, codes and letter patterns" },
    { slug: "analogies", label: "Analogies", description: "Word relationships and connections" },
    { slug: "word-codes", label: "Word Codes", description: "Letter-number codes and substitution ciphers" },
    { slug: "odd-one-out-vr", label: "Odd One Out", description: "Find the word that doesn't belong in the group" },
    { slug: "cloze", label: "Cloze (Missing Words)", description: "Complete sentences by choosing the correct word" },
    { slug: "logic-vr", label: "Logic & Deduction", description: "Drawing conclusions from given statements" },
    { slug: "letter-sequences", label: "Letter Sequences", description: "Find the next letters in alphabet-based patterns" },
    { slug: "compound-words", label: "Compound Words", description: "Combine two words to make a new word" },
  ],
  NON_VERBAL_REASONING: [
    { slug: "sequences", label: "Sequences & Patterns", description: "Shape and number sequences" },
    { slug: "odd-one-out-nvr", label: "Odd One Out", description: "Find the shape that doesn't fit the pattern" },
    { slug: "analogies-nvr", label: "Shape Analogies", description: "Apply a rule from one pair of shapes to another" },
    { slug: "codes-nvr", label: "Shape Codes", description: "Crack codes based on shape features" },
    { slug: "reflection-rotation", label: "Reflection & Rotation", description: "Mirror images and rotated shapes" },
    { slug: "paper-folding", label: "Paper Folding", description: "Predict what a folded and punched paper looks like unfolded" },
    { slug: "cube-nets", label: "Cube Nets", description: "Match 2D nets to 3D cubes" },
    { slug: "matrices-nvr", label: "Matrices", description: "Complete the grid by finding the missing shape" },
  ],
};

const TOPIC_CONTENT_KEYS: Record<string, string[]> = {
  "arithmetic": ["Number Foundations", "Speed Arithmetic"],
  "fractions-decimals": ["Fractions Mastery", "Decimals & Percentages"],
  "geometry": ["Shapes & Space", "Angles & Symmetry", "Shape Challenge"],
  "word-problems": ["Problem Solving", "Multi-Step Problems"],
  "algebra": ["Missing Numbers", "Simple Equations", "Number Sequences"],
  "measurement": ["Length, Mass & Capacity", "Time & Money", "Unit Conversions"],
  "data-handling": ["Reading Charts", "Averages", "Data Interpretation"],
  "ratio-proportion": ["Sharing in a Ratio", "Scaling Up & Down"],
  "number-properties": ["Primes & Factors", "Multiples & Squares", "HCF & LCM"],
  "vocabulary": ["Word Power", "Advanced Vocabulary"],
  "grammar": ["Grammar Essentials", "Punctuation Perfect", "Grammar Challenge"],
  "spelling": ["Spelling Champion", "Tricky Spellings"],
  "comprehension": ["Comprehension Skills"],
  "word-patterns": ["Pattern Spotter", "Code Cracking"],
  "analogies": ["Making Connections", "Word Relationships"],
  "word-codes": ["Letter-Number Codes", "Substitution Ciphers"],
  "odd-one-out-vr": ["Find the Misfit", "Word Grouping"],
  "cloze": ["Complete the Sentence", "Context Clues"],
  "logic-vr": ["If-Then Reasoning", "Statement Deduction"],
  "letter-sequences": ["Alphabet Patterns", "Skip Sequences"],
  "compound-words": ["Word Building", "Double Meanings"],
  "sequences": ["Shape Sequences", "Advanced Patterns", "Spatial Reasoning"],
  "odd-one-out-nvr": ["Shape Misfit", "Feature Spotting"],
  "analogies-nvr": ["Shape Pairs", "Rule Application"],
  "codes-nvr": ["Shape Feature Codes", "Code Cracking Shapes"],
  "reflection-rotation": ["Mirror Images", "Rotated Shapes"],
  "paper-folding": ["Fold & Punch", "Unfolding Predictions"],
  "cube-nets": ["Net Matching", "3D Visualisation"],
  "matrices-nvr": ["Grid Patterns", "Missing Piece"],
};

const PAPERS_PER_TOPIC = 12;
const QUESTIONS_PER_PAPER = 10;

// ── Curriculum order (easier → harder within each subject) ──

const CURRICULUM_ORDER: Record<string, string[]> = {
  MATHS: [
    "arithmetic", "number-properties", "fractions-decimals", "measurement",
    "geometry", "algebra", "ratio-proportion", "data-handling", "word-problems",
  ],
  ENGLISH: [
    "spelling", "vocabulary", "grammar", "comprehension",
  ],
  VERBAL_REASONING: [
    "odd-one-out-vr", "analogies", "compound-words", "word-patterns",
    "cloze", "letter-sequences", "word-codes", "logic-vr",
  ],
  NON_VERBAL_REASONING: [
    "sequences", "odd-one-out-nvr", "reflection-rotation", "analogies-nvr",
    "codes-nvr", "matrices-nvr", "paper-folding", "cube-nets",
  ],
};

// ── Adaptive lesson scheduler ──
// Picks the next lessons based on: weakness weighting, curriculum order, spaced repetition

interface ScheduledLesson {
  subject: string;
  topicSlug: string;
  topicLabel: string;
  paperNumber: number;
  reason: "new" | "recap" | "weak";
  reasonLabel: string;
}

function getNextLessons(
  completedPapers: CompletedPaper[],
  subjectScores: Record<string, number>,
  visibleSubjects: string[],
  count: number = 4,
): ScheduledLesson[] {
  const lessons: ScheduledLesson[] = [];

  // 1. Calculate weakness weights — lower score = more lessons
  const weights: Record<string, number> = {};
  let totalWeight = 0;
  for (const subj of visibleSubjects) {
    const score = subjectScores[subj] ?? 50;
    // Inverse: score 20 → weight 80, score 80 → weight 20. Min weight 10.
    const w = Math.max(10, 100 - score);
    weights[subj] = w;
    totalWeight += w;
  }

  // Allocate lesson slots proportionally to weakness
  const slotCounts: Record<string, number> = {};
  let assigned = 0;
  const sortedSubjects = [...visibleSubjects].sort((a, b) => weights[b] - weights[a]);
  for (const subj of sortedSubjects) {
    const raw = Math.round((weights[subj] / totalWeight) * count);
    slotCounts[subj] = Math.max(1, raw);
    assigned += slotCounts[subj];
  }
  // Trim excess slots from strongest subjects, or add to weakest
  while (assigned > count) {
    const strongest = sortedSubjects[sortedSubjects.length - 1];
    if (slotCounts[strongest] > 1) { slotCounts[strongest]--; assigned--; }
    else break;
  }
  while (assigned < count) {
    slotCounts[sortedSubjects[0]]++;
    assigned++;
  }

  // 2. For each subject, pick lessons (mix of new + recap)
  for (const subj of sortedSubjects) {
    const slotsForSubj = slotCounts[subj] || 0;
    const curriculum = CURRICULUM_ORDER[subj] || [];
    const subtopics = SUBJECT_SUBTOPICS[subj] || [];
    const subjectPapers = completedPapers.filter(p => p.subject === subj);

    const picked: ScheduledLesson[] = [];

    // Find recap candidates: topics done before with score < 80%, prioritise lowest scores
    const recapCandidates: { topicSlug: string; topicLabel: string; avgScore: number; lastPaper: number }[] = [];
    for (const topic of subtopics) {
      const topicPapers = subjectPapers.filter(p => p.topicSlug === topic.slug);
      if (topicPapers.length === 0) continue;
      const avg = Math.round(topicPapers.reduce((s, p) => s + (p.totalMarks > 0 ? (p.score / p.totalMarks) * 100 : 0), 0) / topicPapers.length);
      if (avg < 80) {
        const lastPaper = Math.max(...topicPapers.map(p => p.paperNumber));
        recapCandidates.push({ topicSlug: topic.slug, topicLabel: topic.label, avgScore: avg, lastPaper });
      }
    }
    recapCandidates.sort((a, b) => a.avgScore - b.avgScore);

    // Pick recaps first (up to half the slots, at least 1 if available)
    const recapSlots = Math.min(Math.ceil(slotsForSubj / 2), recapCandidates.length);
    for (let i = 0; i < recapSlots && picked.length < slotsForSubj; i++) {
      const rc = recapCandidates[i];
      const nextPaper = rc.lastPaper < PAPERS_PER_TOPIC ? rc.lastPaper + 1 : 1;
      picked.push({
        subject: subj,
        topicSlug: rc.topicSlug,
        topicLabel: rc.topicLabel,
        paperNumber: nextPaper,
        reason: rc.avgScore < 50 ? "weak" : "recap",
        reasonLabel: rc.avgScore < 50 ? `Needs work (${rc.avgScore}%)` : `Recap (${rc.avgScore}%)`,
      });
    }

    // Fill remaining with new topics from curriculum
    for (const topicSlug of curriculum) {
      if (picked.length >= slotsForSubj) break;
      const topic = subtopics.find(t => t.slug === topicSlug);
      if (!topic) continue;
      const topicPapers = subjectPapers.filter(p => p.topicSlug === topicSlug);
      // Skip if already in picked
      if (picked.some(p => p.topicSlug === topicSlug)) continue;
      const nextPaper = topicPapers.length > 0 ? Math.max(...topicPapers.map(p => p.paperNumber)) + 1 : 1;
      if (nextPaper > PAPERS_PER_TOPIC) continue; // topic complete
      picked.push({
        subject: subj,
        topicSlug: topicSlug,
        topicLabel: topic.label,
        paperNumber: nextPaper,
        reason: topicPapers.length === 0 ? "new" : "new",
        reasonLabel: topicPapers.length === 0 ? "New topic" : `Paper ${nextPaper}`,
      });
    }

    lessons.push(...picked);
  }

  return lessons.slice(0, count);
}

// ── Feedback reactions ──

const CORRECT_REACTIONS = [
  { text: "Nailed it!", emoji: "🔥" },
  { text: "You're on fire!", emoji: "🔥" },
  { text: "Big brain energy!", emoji: "🧠" },
  { text: "Too easy for you!", emoji: "😎" },
  { text: "Unstoppable!", emoji: "🚀" },
  { text: "That's exam-ready!", emoji: "⭐" },
  { text: "Flawless!", emoji: "💎" },
  { text: "The examiner would be impressed!", emoji: "🎯" },
  { text: "Smooth. Very smooth.", emoji: "😎" },
  { text: "You make it look easy!", emoji: "✨" },
  { text: "Another one down!", emoji: "💪" },
  { text: "That's worth marks in the bag!", emoji: "💰" },
  { text: "Your future school is gonna love you!", emoji: "🏫" },
  { text: "Knowledge = power. You've got both.", emoji: "⚡" },
];

const STREAK_REACTIONS = [
  { at: 3, text: "3 in a row! You're warming up!", emoji: "🔥" },
  { at: 5, text: "5 streak! You're in the zone!", emoji: "⚡" },
  { at: 7, text: "7 straight! Can anyone stop you?!", emoji: "🚀" },
  { at: 10, text: "PERFECT 10! Absolutely legendary!", emoji: "👑" },
];

const WRONG_REACTIONS = [
  { text: "Close! Let's see why...", emoji: "🤔" },
  { text: "Good try — this one's tricky!", emoji: "💡" },
  { text: "Not quite, but now you'll remember it forever!", emoji: "🧠" },
  { text: "The best learners get things wrong first!", emoji: "📈" },
  { text: "This is how you level up — learning from mistakes!", emoji: "⬆️" },
  { text: "Tricky one! But now you know.", emoji: "💪" },
  { text: "Worth 1-2 marks in the exam — let's lock this in!", emoji: "🔒" },
  { text: "Even the smartest students miss this one!", emoji: "🎓" },
];

const COMEBACK_REACTIONS = [
  "Back on track! 💪",
  "That's the spirit! Keep going!",
  "See? You've got this! 🔥",
];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getCorrectFeedback(streak: number) {
  const sr = STREAK_REACTIONS.find(s => s.at === streak);
  if (sr) return { text: sr.text, emoji: sr.emoji };
  return getRandomItem(CORRECT_REACTIONS);
}

function getWrongFeedback(wasOnStreak: boolean) {
  if (wasOnStreak) return { text: "Streak broken! But you'll bounce back.", emoji: "💥" };
  return getRandomItem(WRONG_REACTIONS);
}

// ── Types ──

interface CompletedPaper {
  subject: string;
  topicSlug: string;
  paperNumber: number;
  score: number;
  totalMarks: number;
}

interface GeneratedQuestion {
  id: string;
  questionText: string;
  questionHtml?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

type View = "subjects" | "subtopics" | "papers" | "teaching" | "practice" | "results";

// ── Main component ──

export default function LearningJourneyPage() {
  // Navigation
  const [view, setView] = useState<View>("subjects");
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedPaper, setSelectedPaper] = useState<number | null>(null);

  // Data
  const [completedPapers, setCompletedPapers] = useState<CompletedPaper[]>([]);
  const [subjectScores, setSubjectScores] = useState<Record<string, number>>({});
  const [examMode, setExamMode] = useState("ELEVEN_PLUS");
  const [loading, setLoading] = useState(true);

  // Practice state
  const [teachingPhase, setTeachingPhase] = useState(true);
  const [lessonContent, setLessonContent] = useState<LessonContent | null>(null);
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<Record<string, { correct: boolean }>>({});
  const [practiceLoading, setPracticeLoading] = useState(false);
  const [paperComplete, setPaperComplete] = useState(false);
  const [paperScore, setPaperScore] = useState<{ score: number; total: number; pct: number } | null>(null);

  // Streak & feedback
  const [currentStreak, setCurrentStreak] = useState(0);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; emoji: string } | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const prevWrongRef = useRef(false);
  const prevPassageRef = useRef<string | null>(null);
  const pendingSubjectRef = useRef<string | null>(null);
  const pendingTopicRef = useRef<string | null>(null);
  const [comebackMsg, setComebackMsg] = useState<string | null>(null);

  // Slideshow state
  const [slideIndex, setSlideIndex] = useState(0);
  const [stepReveal, setStepReveal] = useState(0);

  // ── Data fetching ──

  const fetchProgress = useCallback(async () => {
    try {
      const res = await fetch("/api/learning-journey");
      const data = await res.json();
      setCompletedPapers(data.completedPapers || []);
      setSubjectScores(data.subjectScores || {});
      if (data.examMode) setExamMode(data.examMode);
    } catch {
      // fail silently
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchProgress(); }, [fetchProgress]);

  // ── Navigation ──

  function selectSubject(subject: string) {
    setSelectedSubject(subject);
    setView("subtopics");
  }

  function selectTopic(slug: string) {
    setSelectedTopic(slug);
    setView("papers");
  }

  function goBack() {
    if (view === "subtopics") { setView("subjects"); setSelectedSubject(null); }
    else if (view === "papers") { setView("subtopics"); setSelectedTopic(null); }
    else if (view === "teaching" || view === "practice") {
      setView("papers");
      resetPractice();
    } else if (view === "results") {
      setView("papers");
      resetPractice();
    }
  }

  function resetPractice() {
    setQuestions([]);
    setCurrentQIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers({});
    setPaperComplete(false);
    setPaperScore(null);
    setCurrentStreak(0);
    setFeedbackMsg(null);
    setShowConfetti(false);
    setComebackMsg(null);
    prevWrongRef.current = false;
  }

  // ── Start a paper ──

  function startPaper(paperNum: number, overrideSubject?: string, overrideTopic?: string) {
    const subj = overrideSubject || selectedSubject;
    const topic = overrideTopic || selectedTopic;
    if (overrideSubject) setSelectedSubject(overrideSubject);
    if (overrideTopic) setSelectedTopic(overrideTopic);
    setSelectedPaper(paperNum);
    resetPractice();

    const topicSlug = topic === "mixed" ? null : topic;
    const contentKeys = topicSlug ? TOPIC_CONTENT_KEYS[topicSlug] || [] : [];
    const contentKey = contentKeys.length > 0 ? contentKeys[(paperNum - 1) % contentKeys.length] : null;
    const content = contentKey ? LESSON_CONTENT[contentKey] || null : null;

    setLessonContent(content);
    setTeachingPhase(!!content);

    // Store overrides for loadQuestions to use
    pendingSubjectRef.current = subj;
    pendingTopicRef.current = topic;

    if (!content) {
      loadQuestions(subj, topic);
      setView("practice");
    } else {
      setSlideIndex(0);
      setStepReveal(0);
      setView("teaching");
    }
  }

  async function loadQuestions(overrideSubject?: string | null, overrideTopic?: string | null) {
    setPracticeLoading(true);
    const subj = overrideSubject || pendingSubjectRef.current || selectedSubject;
    const topic = overrideTopic || pendingTopicRef.current || selectedTopic;
    const score = subjectScores[subj!] ?? 50;
    const difficulty = score < 40 ? "EASY" : score < 65 ? "MEDIUM" : "HARD";
    try {
      const res = await fetch("/api/questions/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subj,
          difficulty,
          topicSlug: topic === "mixed" ? undefined : topic,
          count: QUESTIONS_PER_PAPER,
          examMode,
        }),
      });
      const data = await res.json();
      setQuestions(data.questions || []);
    } catch {
      // fail silently
    }
    setPracticeLoading(false);
  }

  function beginPractice() {
    setTeachingPhase(false);
    loadQuestions();
    setView("practice");
  }

  // ── Answer handling ──

  function handleAnswer(letter: string) {
    if (showResult || !questions[currentQIndex]) return;
    setSelectedAnswer(letter);
    setShowResult(true);
    const isCorrect = letter === questions[currentQIndex].correctAnswer;

    setAnswers(prev => ({
      ...prev,
      [questions[currentQIndex].id]: { correct: isCorrect },
    }));

    if (isCorrect) {
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      setFeedbackMsg(getCorrectFeedback(newStreak));

      if (prevWrongRef.current) {
        setComebackMsg(getRandomItem(COMEBACK_REACTIONS));
        prevWrongRef.current = false;
      } else {
        setComebackMsg(null);
      }

      if (newStreak >= 5 || newStreak === 3) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      }
    } else {
      const fb = getWrongFeedback(currentStreak >= 3);
      setFeedbackMsg(fb);
      setCurrentStreak(0);
      setComebackMsg(null);
      prevWrongRef.current = true;
    }
  }

  async function nextQuestion() {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setFeedbackMsg(null);
      setComebackMsg(null);
    } else {
      await completePaper();
    }
  }

  async function completePaper() {
    setPracticeLoading(true);
    try {
      const res = await fetch("/api/learning-journey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: selectedSubject,
          topicSlug: selectedTopic === "mixed" ? "mixed" : selectedTopic,
          paperNumber: selectedPaper,
          answers,
        }),
      });
      const data = await res.json();
      setPaperComplete(true);
      setPaperScore({ score: data.score, total: data.totalMarks, pct: data.percentage });
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      setView("results");
      await fetchProgress();
    } catch {
      // fail silently
    }
    setPracticeLoading(false);
  }

  // ── Helpers ──

  function papersCompletedFor(subject: string, topicSlug: string): CompletedPaper[] {
    return completedPapers.filter(p => p.subject === subject && p.topicSlug === topicSlug);
  }

  function papersCompletedForSubject(subject: string): CompletedPaper[] {
    return completedPapers.filter(p => p.subject === subject);
  }

  function totalPapersForSubject(subject: string): number {
    const subtopics = SUBJECT_SUBTOPICS[subject] || [];
    return (subtopics.length + 1) * PAPERS_PER_TOPIC; // +1 for mixed
  }

  function getPaperCompletion(subject: string, topicSlug: string, paperNum: number): CompletedPaper | undefined {
    return completedPapers.find(
      p => p.subject === subject && p.topicSlug === topicSlug && p.paperNumber === paperNum
    );
  }

  function getCompletionTitle(pct: number) {
    if (pct === 100) return "PERFECT SCORE!";
    if (pct >= 90) return "Outstanding!";
    if (pct >= 80) return "Brilliant work!";
    if (pct >= 70) return "Great job!";
    if (pct >= 60) return "Solid effort!";
    if (pct >= 50) return "Good start!";
    return "Keep practising!";
  }

  function getCompletionMessage(pct: number, subject: string) {
    if (pct === 100) return `Every single mark banked. ${getSubjectLabel(subject)} can't touch you.`;
    if (pct >= 90) return `That's exam-standard performance. The real test will feel easy after this.`;
    if (pct >= 80) return `Strong! A few more rounds like this and ${getSubjectLabel(subject)} becomes your strongest subject.`;
    if (pct >= 70) return `You're getting there! The ones you missed are worth coming back to.`;
    if (pct >= 60) return `Half the battle is showing up. You showed up AND scored well.`;
    return `Every question you got wrong is one you'll get right next time. That's how this works.`;
  }

  // Detect comprehension passage in question text
  function parseComprehensionQ(text: string): { passage: string | null; question: string } {
    const match = text.match(/^Read the passage:\n\n"(.+?)"\n\n(.+)$/s);
    if (match) return { passage: match[1], question: match[2] };
    return { passage: null, question: text };
  }

  // ── Loading ──

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-[var(--teal)]" />
        <p className="text-[var(--text-muted)] animate-pulse">Loading your learning journey...</p>
      </div>
    );
  }

  // ── Confetti overlay ──
  const confetti = showConfetti && (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="absolute animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-${Math.random() * 20}%`,
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${1 + Math.random() * 2}s`,
            fontSize: `${16 + Math.random() * 16}px`,
          }}
        >
          {["🎉", "⭐", "🔥", "💎", "✨", "🏆", "🎊", "💪"][i % 8]}
        </div>
      ))}
    </div>
  );

  // ════════════════════════════════════════════
  // VIEW: Teaching phase — Slideshow
  // ════════════════════════════════════════════
  if (view === "teaching" && lessonContent) {
    const topicLabel = selectedTopic === "mixed"
      ? "Mixed"
      : (SUBJECT_SUBTOPICS[selectedSubject!]?.find(t => t.slug === selectedTopic)?.label || selectedTopic);

    // Build slides array
    type Slide =
      | { type: "title" }
      | { type: "concept"; index: number }
      | { type: "example"; index: number }
      | { type: "tips" }
      | { type: "ready" };

    const slides: Slide[] = [
      { type: "title" },
      ...lessonContent.keyConcepts.map((_, i) => ({ type: "concept" as const, index: i })),
      ...lessonContent.workedExamples.map((_, i) => ({ type: "example" as const, index: i })),
      { type: "tips" },
      { type: "ready" },
    ];

    const totalSlides = slides.length;
    const current = slides[slideIndex] || slides[0];

    function nextSlide() {
      if (current.type === "example") {
        const ex = lessonContent!.workedExamples[current.index];
        if (stepReveal < ex.steps.length) {
          setStepReveal(prev => prev + 1);
          return;
        }
      }
      if (slideIndex < totalSlides - 1) {
        setSlideIndex(prev => prev + 1);
        setStepReveal(0);
      }
    }

    function prevSlide() {
      if (current.type === "example" && stepReveal > 0) {
        setStepReveal(prev => prev - 1);
        return;
      }
      if (slideIndex > 0) {
        setSlideIndex(prev => prev - 1);
        const prevS = slides[slideIndex - 1];
        if (prevS.type === "example") {
          setStepReveal(lessonContent!.workedExamples[prevS.index].steps.length);
        } else {
          setStepReveal(0);
        }
      }
    }

    const slideColors: Record<string, { bg: string; accent: string; icon: string }> = {
      title: { bg: "from-[#0B1F3B] to-[#163a65]", accent: "text-white", icon: "bg-[var(--teal)]" },
      concept: { bg: "from-blue-50 to-blue-100", accent: "text-blue-800", icon: "bg-blue-200" },
      example: { bg: "from-emerald-50 to-emerald-100", accent: "text-emerald-800", icon: "bg-emerald-200" },
      tips: { bg: "from-amber-50 to-amber-100", accent: "text-amber-800", icon: "bg-amber-200" },
      ready: { bg: "from-[#0B1F3B] to-[#163a65]", accent: "text-white", icon: "bg-[var(--teal)]" },
    };

    const colors = slideColors[current.type];

    // Render slide content
    function renderSlide() {
      switch (current.type) {
        case "title":
          return (
            <div className="flex flex-col items-center justify-center text-center min-h-[340px] gap-6">
              <div className="h-20 w-20 rounded-full bg-[var(--teal)] flex items-center justify-center">
                <GraduationCap className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">{topicLabel}</h2>
                <p className="text-lg text-blue-200">{getSubjectLabel(selectedSubject!)} — Paper {selectedPaper}</p>
              </div>
              <p className="text-blue-300 text-base max-w-md">Learn the key concepts and work through examples before testing yourself</p>
            </div>
          );
        case "concept":
          return (
            <div className="min-h-[340px] flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-12 w-12 rounded-full bg-blue-200 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-blue-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-500 uppercase tracking-wide">Key Concept {current.index + 1} of {lessonContent!.keyConcepts.length}</p>
                  <h3 className="text-xl font-bold text-blue-900">What You Need to Know</h3>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-200">
                <p className="text-xl text-blue-900 leading-relaxed">{lessonContent!.keyConcepts[current.index]}</p>
              </div>
            </div>
          );
        case "example": {
          const ex = lessonContent!.workedExamples[current.index];
          return (
            <div className="min-h-[340px] flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-full bg-emerald-200 flex items-center justify-center">
                  <Target className="h-6 w-6 text-emerald-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-emerald-500 uppercase tracking-wide">Worked Example {current.index + 1} of {lessonContent!.workedExamples.length}</p>
                  <h3 className="text-xl font-bold text-emerald-900">Follow Along</h3>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-200 mb-4">
                <p className="text-lg font-semibold text-emerald-900">{ex.question}</p>
              </div>
              <div className="space-y-3 flex-1">
                {ex.steps.map((step, si) => (
                  <div
                    key={si}
                    className={`flex items-start gap-3 transition-all duration-300 ${si < stepReveal ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none h-0 overflow-hidden"}`}
                  >
                    <span className="shrink-0 h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm font-bold">{si + 1}</span>
                    <span className="text-base text-emerald-800 leading-relaxed pt-1">{step}</span>
                  </div>
                ))}
                {stepReveal > ex.steps.length - 1 && (
                  <div className="bg-emerald-100 border-2 border-emerald-300 rounded-xl p-4 mt-4 transition-all duration-300">
                    <p className="text-base font-bold text-emerald-800 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5" /> Answer: {ex.answer}
                    </p>
                  </div>
                )}
              </div>
              {stepReveal <= ex.steps.length && (
                <p className="text-sm text-emerald-500 text-center mt-4 animate-pulse">
                  {stepReveal === 0 ? "Click Next to reveal the first step" : stepReveal < ex.steps.length ? `Step ${stepReveal} of ${ex.steps.length} — click Next for more` : "Click Next to see the answer"}
                </p>
              )}
            </div>
          );
        }
        case "tips":
          return (
            <div className="min-h-[340px] flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-12 w-12 rounded-full bg-amber-200 flex items-center justify-center">
                  <Lightbulb className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-amber-500 uppercase tracking-wide">Remember These</p>
                  <h3 className="text-xl font-bold text-amber-900">Top Tips</h3>
                </div>
              </div>
              <div className="space-y-4">
                {lessonContent!.tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-5 shadow-sm border border-amber-200">
                    <Star className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
                    <span className="text-base text-amber-900">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        case "ready":
          return (
            <div className="flex flex-col items-center justify-center text-center min-h-[340px] gap-6">
              <div className="h-20 w-20 rounded-full bg-[var(--teal)] flex items-center justify-center">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Lesson complete</h2>
                <p className="text-lg text-blue-200">Question practice is paused while the old bank is cleared.</p>
              </div>
              <Button
                size="lg"
                onClick={beginPractice}
                className="gap-2 text-lg px-10 py-6 bg-[var(--teal)] hover:brightness-110 text-white rounded-xl"
              >
                <Rocket className="h-5 w-5" /> Questions temporarily unavailable
              </Button>
            </div>
          );
      }
    }

    return (
      <div className="max-w-3xl mx-auto space-y-4">
        {confetti}
        {/* Header */}
        <div className="flex items-center justify-between">
          <button onClick={goBack} className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[var(--text-muted)]">
              Slide {slideIndex + 1} of {totalSlides}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--teal)] rounded-full transition-all duration-300"
            style={{ width: `${((slideIndex + 1) / totalSlides) * 100}%` }}
          />
        </div>

        {/* Slide card */}
        <Card className="overflow-hidden border-0 shadow-lg">
          <CardContent className={`p-10 bg-gradient-to-br ${colors.bg}`}>
            {renderSlide()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={slideIndex === 0 && stepReveal === 0}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>

          {/* Slide dots */}
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { setSlideIndex(i); setStepReveal(0); }}
                className={`h-2.5 rounded-full transition-all duration-200 ${i === slideIndex ? "w-8 bg-[var(--teal)]" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`}
              />
            ))}
          </div>

          {current.type !== "ready" && (
            <Button
              onClick={nextSlide}
              className="gap-2 bg-[var(--teal)] hover:brightness-110 text-white"
            >
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          )}
          {current.type === "ready" && (
            <div className="w-[100px]" />
          )}
        </div>
      </div>
    );
  }

  // ════════════════════════════════════════════
  // VIEW: Practice (answering questions)
  // ════════════════════════════════════════════
  if (view === "practice" && !paperComplete) {
    if (practiceLoading || questions.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-[var(--teal)]" />
          <p className="text-lg text-[var(--text-muted)] animate-pulse">Cooking up your questions...</p>
        </div>
      );
    }

    const q = questions[currentQIndex];
    const isCorrect = selectedAnswer === q?.correctAnswer;
    const correctSoFar = Object.values(answers).filter(a => a.correct).length;
    const { passage, question: questionText } = parseComprehensionQ(q.questionText);

    const showPassage = passage !== null && passage !== prevPassageRef.current;
    if (passage !== null) prevPassageRef.current = passage;

    return (
      <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6 w-full min-w-0">
        {confetti}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <button onClick={goBack} className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--text)] mb-1 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Exit paper
            </button>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] truncate">
              {selectedTopic === "mixed" ? "Mixed" : (SUBJECT_SUBTOPICS[selectedSubject!]?.find(t => t.slug === selectedTopic)?.label || "")} — Paper {selectedPaper}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">{getSubjectLabel(selectedSubject!)}</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {currentStreak >= 2 && (
              <div className="hidden sm:flex items-center gap-1 px-3 py-1 rounded-full bg-orange-100 border border-orange-300 animate-pulse">
                <Flame className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-bold text-orange-700">{currentStreak} streak</span>
              </div>
            )}
            <span className="text-sm text-emerald-600 font-semibold">{correctSoFar}/{currentQIndex + (showResult ? 1 : 0)}</span>
            <Badge variant="secondary">{currentQIndex + 1}/{questions.length}</Badge>
          </div>
        </div>

        <ProgressBar value={currentQIndex + 1} max={questions.length} />

        {/* Comprehension passage (shown once at top) */}
        {passage && (
          <Card className="border-blue-200 bg-blue-50/50">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Reading Passage</span>
              </div>
              <p className="text-base text-[var(--text)] leading-relaxed whitespace-pre-line">{passage}</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="p-4 sm:p-8">
            {q.questionHtml ? (
              <div className="text-lg sm:text-xl font-medium text-[var(--text)] mb-6 sm:mb-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: q.questionHtml }} />
            ) : (
              <p className="text-lg sm:text-xl font-medium text-[var(--text)] mb-6 sm:mb-8 leading-relaxed">{questionText}</p>
            )}
            <div className="space-y-2 sm:space-y-3">
              {(q.options as string[]).map((option, i) => {
                const letter = String.fromCharCode(65 + i);
                const isSelected = selectedAnswer === letter;
                const isCorrectOption = q.correctAnswer === letter;

                let borderClass = "border-gray-200 hover:border-[var(--teal)] hover:bg-teal-50/50 hover:scale-[1.01]";
                if (showResult) {
                  if (isCorrectOption) borderClass = "border-emerald-500 bg-emerald-50 scale-[1.02]";
                  else if (isSelected && !isCorrect) borderClass = "border-red-500 bg-red-50";
                  else borderClass = "border-gray-200 opacity-50";
                } else if (isSelected) {
                  borderClass = "border-[var(--teal)] bg-teal-50";
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(letter)}
                    disabled={showResult}
                    className={`w-full text-left p-3 sm:p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer disabled:cursor-default ${borderClass}`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`h-8 w-8 sm:h-10 sm:w-10 rounded-full flex items-center justify-center text-sm sm:text-base font-semibold shrink-0 transition-all ${
                        showResult && isCorrectOption ? "bg-emerald-600 text-white scale-110" :
                        showResult && isSelected && !isCorrect ? "bg-red-600 text-white" :
                        isSelected ? "bg-[var(--teal)] text-white" :
                        "bg-gray-100 text-gray-600"
                      }`}>
                        {showResult && isCorrectOption ? <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" /> :
                         showResult && isSelected && !isCorrect ? <XCircle className="h-4 w-4 sm:h-5 sm:w-5" /> :
                         letter}
                      </div>
                      <span className="text-base sm:text-lg text-[var(--text)]">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {showResult && feedbackMsg && (
              <div className={`mt-4 sm:mt-6 p-4 sm:p-5 rounded-xl border-2 transition-all duration-300 ${
                isCorrect
                  ? "bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-300"
                  : "bg-gradient-to-r from-orange-50 to-amber-50 border-orange-300"
              }`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{feedbackMsg.emoji}</span>
                  <span className={`text-xl font-bold ${isCorrect ? "text-emerald-700" : "text-orange-700"}`}>
                    {feedbackMsg.text}
                  </span>
                </div>

                {comebackMsg && (
                  <p className="text-sm font-semibold text-emerald-600 mb-2">{comebackMsg}</p>
                )}

                {currentStreak >= 3 && isCorrect && (
                  <div className="flex items-center gap-2 mb-2 px-3 py-1.5 rounded-lg bg-orange-100 w-fit">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-bold text-orange-700">
                      {currentStreak} in a row!
                      {currentStreak >= 5 && " UNSTOPPABLE!"}
                    </span>
                  </div>
                )}

                <p className="text-base text-[var(--text-muted)] leading-relaxed">{q.explanation}</p>

                {!isCorrect && (
                  <p className="text-sm text-orange-600 font-medium mt-3 flex items-center gap-2">
                    <Brain className="h-4 w-4" />
                    Pro tip: If you see this type again, you&apos;ll nail it. Your brain just saved this.
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {showResult && (
          <div className="flex justify-center">
            <Button size="lg" onClick={nextQuestion} className="gap-2 text-base sm:text-lg px-6 sm:px-8 bg-gradient-to-r from-[var(--navy)] to-blue-700 hover:brightness-110 text-white w-full sm:w-auto">
              {currentQIndex < questions.length - 1 ? (
                <>{isCorrect ? "Keep Going!" : "Next One — You've Got This!"} <ArrowRight className="h-5 w-5" /></>
              ) : (
                <>See Your Results <Trophy className="h-5 w-5" /></>
              )}
            </Button>
          </div>
        )}
      </div>
    );
  }

  // ════════════════════════════════════════════
  // VIEW: Results
  // ════════════════════════════════════════════
  if (view === "results" && paperScore) {
    const title = getCompletionTitle(paperScore.pct);
    const message = getCompletionMessage(paperScore.pct, selectedSubject!);
    const topicLabel = selectedTopic === "mixed"
      ? "Mixed"
      : (SUBJECT_SUBTOPICS[selectedSubject!]?.find(t => t.slug === selectedTopic)?.label || "");

    return (
      <div className="max-w-2xl mx-auto py-8">
        {confetti}
        <Card className="overflow-hidden">
          <div className={`p-10 text-center ${
            paperScore.pct >= 80
              ? "bg-gradient-to-br from-amber-400 via-orange-400 to-red-400"
              : paperScore.pct >= 60
              ? "bg-gradient-to-br from-[var(--teal)] via-emerald-500 to-blue-500"
              : "bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800"
          } text-white`}>
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm mb-4">
              {paperScore.pct >= 80 ? <Crown className="h-10 w-10" /> :
               paperScore.pct >= 60 ? <Trophy className="h-10 w-10" /> :
               <Target className="h-10 w-10" />}
            </div>
            <h2 className="text-3xl font-bold">{title}</h2>
            <p className="text-lg opacity-90 mt-2">{topicLabel} — Paper {selectedPaper}</p>
          </div>

          <CardContent className="p-8">
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-emerald-50 rounded-xl text-center">
                <p className="text-3xl font-bold text-emerald-600">{paperScore.score}</p>
                <p className="text-sm text-emerald-700">Correct</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl text-center">
                <p className="text-3xl font-bold text-blue-600">{paperScore.total}</p>
                <p className="text-sm text-blue-700">Questions</p>
              </div>
              <div className="p-4 rounded-xl text-center" style={{
                background: paperScore.pct >= 80 ? "linear-gradient(135deg, #fef3c7, #fde68a)" :
                            paperScore.pct >= 60 ? "linear-gradient(135deg, #dbeafe, #bfdbfe)" :
                            "linear-gradient(135deg, #f3f4f6, #e5e7eb)"
              }}>
                <p className={`text-3xl font-bold ${
                  paperScore.pct >= 80 ? "text-amber-600" : paperScore.pct >= 60 ? "text-blue-600" : "text-gray-600"
                }`}>{paperScore.pct}%</p>
                <p className="text-sm text-gray-600">Score</p>
              </div>
            </div>

            <div className="bg-[var(--surface)] rounded-xl p-5 mb-6">
              <p className="text-base text-[var(--text-muted)] leading-relaxed">{message}</p>
            </div>

            <div className="flex items-center justify-center gap-3 mb-6 px-4 py-3 rounded-xl bg-purple-50 border border-purple-200">
              <Sparkles className="h-5 w-5 text-purple-500" />
              <span className="text-lg font-bold text-purple-700">
                +{paperScore.score * 10}{paperScore.pct === 100 ? " + 30 bonus" : ""} XP earned!
              </span>
            </div>

            <div className="flex gap-3 justify-center">
              <Button size="lg" onClick={goBack} className="gap-2 bg-gradient-to-r from-[var(--navy)] to-blue-700 hover:brightness-110 text-white">
                <ArrowLeft className="h-5 w-5" /> Back to Papers
              </Button>
              {selectedPaper! < PAPERS_PER_TOPIC && (
                <Button size="lg" onClick={() => startPaper(selectedPaper! + 1)} className="gap-2 bg-gradient-to-r from-[var(--teal)] to-emerald-500 hover:brightness-110 text-white">
                  Next Paper <ArrowRight className="h-5 w-5" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ════════════════════════════════════════════
  // VIEW: Paper selection (12 papers grid)
  // ════════════════════════════════════════════
  if (view === "papers" && selectedSubject && selectedTopic) {
    const topicLabel = selectedTopic === "mixed"
      ? "Mixed"
      : (SUBJECT_SUBTOPICS[selectedSubject]?.find(t => t.slug === selectedTopic)?.label || selectedTopic);
    const completed = papersCompletedFor(selectedSubject, selectedTopic);
    const avgScore = completed.length > 0
      ? Math.round(completed.reduce((s, p) => s + (p.totalMarks > 0 ? (p.score / p.totalMarks) * 100 : 0), 0) / completed.length)
      : null;

    return (
      <div className="space-y-6">
        {confetti}
        <div>
          <button onClick={goBack} className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--text)] mb-2 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to {getSubjectLabel(selectedSubject)} topics
          </button>
          <div className="flex items-center gap-3">
            <SubjectIcon subject={selectedSubject} size="lg" />
            <div>
              <h1 className="font-heading text-2xl font-bold text-[var(--text)]">{topicLabel}</h1>
              <p className="text-[var(--text-muted)]">{getSubjectLabel(selectedSubject)} — {PAPERS_PER_TOPIC} practice papers, {QUESTIONS_PER_PAPER} questions each</p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <Card className="bg-gradient-to-r from-[var(--navy)] to-blue-800 text-white border-0">
          <CardContent className="py-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold">{completed.length} of {PAPERS_PER_TOPIC} papers completed</span>
              {avgScore !== null && <span className="text-sm text-blue-200">Average: {avgScore}%</span>}
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--teal)] transition-all duration-700"
                style={{ width: `${(completed.length / PAPERS_PER_TOPIC) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Paper grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
          {Array.from({ length: PAPERS_PER_TOPIC }, (_, i) => i + 1).map(num => {
            const paper = getPaperCompletion(selectedSubject, selectedTopic, num);
            const pct = paper ? Math.round((paper.score / paper.totalMarks) * 100) : null;
            const isDone = !!paper;

            return (
              <button
                key={num}
                onClick={() => startPaper(num)}
                className={`group relative p-6 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.03] hover:shadow-lg text-center ${
                  isDone
                    ? pct! >= 80 ? "border-emerald-300 bg-emerald-50" : pct! >= 60 ? "border-blue-300 bg-blue-50" : "border-amber-300 bg-amber-50"
                    : "border-gray-200 bg-white hover:border-[var(--teal)]"
                }`}
              >
                {isDone && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle className={`h-5 w-5 ${pct! >= 80 ? "text-emerald-500" : pct! >= 60 ? "text-blue-500" : "text-amber-500"}`} />
                  </div>
                )}
                <p className={`text-3xl font-bold mb-1 ${isDone ? "text-[var(--text)]" : "text-gray-400 group-hover:text-[var(--teal)]"}`}>
                  {num}
                </p>
                {isDone ? (
                  <Badge variant={pct! >= 80 ? "success" : pct! >= 60 ? "blue" : "warning"} className="text-xs">
                    {pct}%
                  </Badge>
                ) : (
                  <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--teal)]">Start</span>
                )}
              </button>
            );
          })}
        </div>

        {completed.length === PAPERS_PER_TOPIC && (
          <Card className="p-6 text-center border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50">
            <div className="text-4xl mb-3">🏆</div>
            <h2 className="text-xl font-bold text-[var(--text)]">All {PAPERS_PER_TOPIC} papers complete!</h2>
            <p className="text-[var(--text-muted)] mt-1">Average score: {avgScore}%. You can redo any paper to improve your score.</p>
          </Card>
        )}
      </div>
    );
  }

  // ════════════════════════════════════════════
  // VIEW: Subtopic selection
  // ════════════════════════════════════════════
  if (view === "subtopics" && selectedSubject) {
    const subtopics = SUBJECT_SUBTOPICS[selectedSubject] || [];
    const allSubjectPapers = papersCompletedForSubject(selectedSubject);

    return (
      <div className="space-y-6">
        <div>
          <button onClick={goBack} className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--text)] mb-2 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to subjects
          </button>
          <div className="flex items-center gap-3">
            <SubjectIcon subject={selectedSubject} size="lg" />
            <div>
              <h1 className="font-heading text-2xl font-bold text-[var(--text)]">{getSubjectLabel(selectedSubject)}</h1>
              <p className="text-[var(--text-muted)]">Choose a topic to practise, or try Mixed for a bit of everything</p>
            </div>
          </div>
        </div>

        {/* Overall subject progress */}
        <Card className="bg-gradient-to-r from-[var(--navy)] to-blue-800 text-white border-0">
          <CardContent className="py-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold">{allSubjectPapers.length} papers completed</p>
                <p className="text-sm text-blue-200">{totalPapersForSubject(selectedSubject)} total across all topics</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">{subjectScores[selectedSubject] ?? 50}%</p>
                <p className="text-xs text-blue-200">Skill Level</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subtopic cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subtopics.map(topic => {
            const done = papersCompletedFor(selectedSubject, topic.slug);
            const score = subjectScores[selectedSubject] ?? 50;
            return (
              <button
                key={topic.slug}
                onClick={() => selectTopic(topic.slug)}
                className="text-left p-6 rounded-2xl border-2 border-gray-200 bg-white hover:border-[var(--teal)] hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-[var(--text)] group-hover:text-[var(--teal)]">{topic.label}</h3>
                  <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-[var(--teal)] transition-colors" />
                </div>
                <p className="text-sm text-[var(--text-muted)] mb-4">{topic.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div className="h-full rounded-full bg-[var(--teal)] transition-all" style={{ width: `${(done.length / PAPERS_PER_TOPIC) * 100}%` }} />
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">{done.length}/{PAPERS_PER_TOPIC}</span>
                  </div>
                  {done.length > 0 && (
                    <Badge variant={score >= 70 ? "success" : score >= 50 ? "blue" : "warning"} className="text-xs">
                      {Math.round(done.reduce((s, p) => s + (p.totalMarks > 0 ? (p.score / p.totalMarks) * 100 : 0), 0) / done.length)}% avg
                    </Badge>
                  )}
                </div>
              </button>
            );
          })}

          {/* Mixed option */}
          <button
            onClick={() => selectTopic("mixed")}
            className="text-left p-6 rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50/50 hover:border-purple-500 hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Shuffle className="h-5 w-5 text-purple-500" />
                <h3 className="text-lg font-bold text-purple-700">Mixed</h3>
              </div>
              <ChevronRight className="h-5 w-5 text-purple-300 group-hover:text-purple-500 transition-colors" />
            </div>
            <p className="text-sm text-purple-600 mb-4">Questions from all {getSubjectLabel(selectedSubject)} topics combined</p>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-purple-200 rounded-full h-2 overflow-hidden">
                <div className="h-full rounded-full bg-purple-500 transition-all" style={{ width: `${(papersCompletedFor(selectedSubject, "mixed").length / PAPERS_PER_TOPIC) * 100}%` }} />
              </div>
              <span className="text-xs text-purple-500">{papersCompletedFor(selectedSubject, "mixed").length}/{PAPERS_PER_TOPIC}</span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // ════════════════════════════════════════════
  // VIEW: Subject selection (default)
  // ════════════════════════════════════════════
  const visibleSubjects = getVisibleSubjects(examMode);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold text-[var(--text)]">Learning Journey</h1>
        <p className="text-lg text-[var(--text-muted)] mt-2">
          {examMode === "SATS"
            ? "Your personalised study plan — we pick what you need most"
            : "Your personalised study plan — more lessons on weaker topics, with recaps built in"}
        </p>
      </div>

      {/* Overall stats */}
      <Card className="bg-gradient-to-r from-[var(--navy)] to-blue-800 text-white border-0 overflow-hidden">
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Rocket className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold">
                  {completedPapers.length === 0
                    ? "Ready to start your journey?"
                    : `${completedPapers.length} paper${completedPapers.length !== 1 ? "s" : ""} completed`}
                </h3>
                <p className="text-blue-200 text-sm mt-0.5">
                  {completedPapers.length === 0
                    ? "Pick a subject and topic to begin practising"
                    : "Keep going to build confidence across all topics"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {completedPapers.length > 0 && (
                <div className="text-center">
                  <p className="text-2xl font-bold">
                    {Math.round(completedPapers.reduce((s, p) => s + (p.totalMarks > 0 ? (p.score / p.totalMarks) * 100 : 0), 0) / completedPapers.length)}%
                  </p>
                  <p className="text-xs text-blue-200">Average</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Today's Lessons (adaptive scheduler) ── */}
      {(() => {
        const scheduled = getNextLessons(completedPapers, subjectScores, visibleSubjects, visibleSubjects.length <= 2 ? 3 : 4);
        if (scheduled.length === 0) return null;
        return (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[var(--teal)] to-emerald-500 flex items-center justify-center">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[var(--text)]">Today&apos;s Lessons</h2>
                <p className="text-xs text-[var(--text-muted)]">Picked for you based on what you need most</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {scheduled.map((lesson, i) => (
                <button
                  key={`${lesson.subject}-${lesson.topicSlug}-${lesson.paperNumber}`}
                  onClick={() => startPaper(lesson.paperNumber, lesson.subject, lesson.topicSlug)}
                  className="flex items-center gap-4 p-4 rounded-2xl border-2 border-gray-200 bg-white hover:border-[var(--teal)] hover:shadow-md transition-all duration-200 text-left group"
                >
                  <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-[var(--surface)] shrink-0">
                    <span className="text-lg font-bold text-[var(--navy)]">{i + 1}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <SubjectIcon subject={lesson.subject} size="sm" />
                      <span className="text-sm font-bold text-[var(--text)] group-hover:text-[var(--teal)] truncate">{lesson.topicLabel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[var(--text-muted)]">{getSubjectLabel(lesson.subject)} — Paper {lesson.paperNumber}</span>
                      <Badge
                        variant={lesson.reason === "weak" ? "warning" : lesson.reason === "recap" ? "blue" : "success"}
                        className="text-[10px] px-1.5 py-0"
                      >
                        {lesson.reasonLabel}
                      </Badge>
                    </div>
                  </div>
                  <Play className="h-5 w-5 text-gray-300 group-hover:text-[var(--teal)] shrink-0 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        );
      })()}

      {/* ── Explore Topics ── */}
      <div>
        <h2 className="text-lg font-bold text-[var(--text)] mb-4">Explore Topics</h2>
      </div>

      {/* Subject cards */}
      <div className={`grid grid-cols-1 ${visibleSubjects.length <= 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"} gap-6`}>
        {visibleSubjects.map(subject => {
          const subtopics = SUBJECT_SUBTOPICS[subject] || [];
          const done = papersCompletedForSubject(subject);
          const total = totalPapersForSubject(subject);
          const score = subjectScores[subject] ?? 50;
          const pct = total > 0 ? Math.round((done.length / total) * 100) : 0;

          return (
            <button
              key={subject}
              onClick={() => selectSubject(subject)}
              className="text-left group"
            >
              <Card className="h-full hover:shadow-lg hover:border-[var(--teal)] transition-all duration-200 overflow-hidden">
                <div className={`h-2 ${
                  score >= 70 ? "bg-emerald-500" : score >= 50 ? "bg-[var(--teal)]" : "bg-amber-400"
                }`} />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <SubjectIcon subject={subject} size="lg" />
                    <div>
                      <h2 className="text-lg font-bold text-[var(--text)] group-hover:text-[var(--teal)]">{getSubjectLabel(subject)}</h2>
                      <p className="text-xs text-[var(--text-muted)]">{subtopics.length} topics + Mixed</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-[var(--teal)] ml-auto transition-colors" />
                  </div>

                  <div className="flex items-end justify-between mb-3">
                    <div>
                      <p className={`text-3xl font-bold ${score >= 70 ? "text-emerald-600" : score >= 50 ? "text-[var(--teal)]" : "text-amber-600"}`}>
                        {score}%
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">Skill level</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[var(--text)]">{done.length}</p>
                      <p className="text-xs text-[var(--text-muted)]">of {total} papers</p>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div className="h-full rounded-full bg-[var(--teal)] transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                </CardContent>
              </Card>
            </button>
          );
        })}
      </div>

      {/* Subject score breakdown */}
      {completedPapers.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-[var(--text)] mb-3">Topic Breakdown</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {visibleSubjects.flatMap(subject =>
              (SUBJECT_SUBTOPICS[subject] || []).map(topic => {
                const done = papersCompletedFor(subject, topic.slug);
                if (done.length === 0) return null;
                const avg = Math.round(done.reduce((s, p) => s + (p.totalMarks > 0 ? (p.score / p.totalMarks) * 100 : 0), 0) / done.length);
                return (
                  <button
                    key={`${subject}-${topic.slug}`}
                    onClick={() => { setSelectedSubject(subject); setSelectedTopic(topic.slug); setView("papers"); }}
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-[var(--teal)] hover:shadow-sm transition-all text-left"
                  >
                    <SubjectIcon subject={subject} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--text)] truncate">{topic.label}</p>
                      <p className="text-xs text-[var(--text-muted)]">{done.length}/{PAPERS_PER_TOPIC} papers</p>
                    </div>
                    <Badge variant={avg >= 80 ? "success" : avg >= 60 ? "blue" : "warning"} className="text-xs shrink-0">
                      {avg}%
                    </Badge>
                  </button>
                );
              })
            ).filter(Boolean)}
          </div>
        </div>
      )}
    </div>
  );
}
