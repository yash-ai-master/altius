import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { QUESTION_BANK_PAUSED_MESSAGE } from "@/lib/question-bank-status";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { questionId, studentAnswer, type } = await req.json();

  if (type === "explain") {
    return NextResponse.json({ paused: true, error: QUESTION_BANK_PAUSED_MESSAGE }, { status: 503 });
  }

  if (type === "revision-plan") {
    const student = await db.studentProfile.findUnique({
      where: { userId: session.user.id },
      include: {
        skillScores: true,
        testAttempts: {
          where: { status: "COMPLETED" },
          orderBy: { completedAt: "desc" },
          take: 10,
        },
      },
    });

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    const weakAreas = student.skillScores
      .filter((s) => s.score < 60)
      .sort((a, b) => a.score - b.score)
      .slice(0, 5);

    const strongAreas = student.skillScores
      .filter((s) => s.score >= 80)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    const recentPerformance = student.testAttempts.map((a) => ({
      subject: a.subject,
      percentage: a.percentage,
      date: a.completedAt,
    }));

    // Calculate predicted exam score and marks impact
    const allScores = student.skillScores;
    const subjectAvg = ["ENGLISH", "MATHS", "VERBAL_REASONING", "NON_VERBAL_REASONING"].map(sub => {
      const subScores = allScores.filter(s => s.subject === sub);
      return subScores.length > 0
        ? subScores.reduce((sum, s) => sum + s.score, 0) / subScores.length
        : 50;
    });
    const predictedScore = Math.round(subjectAvg.reduce((a, b) => a + b, 0) / 4);

    const plan = {
      predictedScore,
      weakAreas: weakAreas.map((w) => {
        const marksAtStake = Math.round((100 - w.score) * 0.15);
        return {
          topic: w.topicSlug,
          subject: w.subject,
          score: Math.round(w.score),
          marksAtStake,
          recommendation: marksAtStake > 8
            ? `Worth ~${marksAtStake} exam marks. This is your biggest opportunity for improvement.`
            : `Worth ~${marksAtStake} exam marks. Practise 10 questions daily to improve.`,
        };
      }),
      strongAreas: strongAreas.map((s) => ({
        topic: s.topicSlug,
        subject: s.subject,
        score: Math.round(s.score),
      })),
      recentPerformance,
      weeklyPlan: generateWeeklyPlan(weakAreas, strongAreas),
    };

    return NextResponse.json(plan);
  }

  return NextResponse.json({ error: "Invalid request type" }, { status: 400 });
}

function generateTips(subject: string, topic: string) {
  const tips: Record<string, string[]> = {
    ENGLISH: [
      "Read the passage carefully before answering comprehension questions",
      "Look for context clues when unsure about vocabulary",
      "Check your spelling and punctuation in written answers",
    ],
    MATHS: [
      "Show your working out clearly for multi-step problems",
      "Double-check your calculations",
      "Use estimation to verify your answer makes sense",
    ],
    VERBAL_REASONING: [
      "Look for root words and prefixes to decode unfamiliar words",
      "Use the process of elimination for multiple choice",
      "Practice word relationships and analogies regularly",
    ],
    NON_VERBAL_REASONING: [
      "Look for patterns in rotation, reflection, and size changes",
      "Count sides, shapes, and shading systematically",
      "Work through each option methodically",
    ],
  };
  return tips[subject] || [`Review the topic: ${topic}`];
}

function generateNextSteps(isCorrect: boolean, subject: string, topic: string) {
  if (isCorrect) {
    return [
      `Great work! Try harder questions on ${topic}`,
      `Move on to the next topic in ${subject}`,
      "Challenge yourself with a timed practice test",
    ];
  }
  return [
    `Review the explanation carefully and try similar questions`,
    `Practise more ${topic} questions at an easier difficulty`,
    `Ask your parent or teacher for help with this topic`,
  ];
}

function generateWeeklyPlan(
  weakAreas: { topicSlug: string; subject: string; score: number }[],
  strongAreas: { topicSlug: string; subject: string; score: number }[]
) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return days.map((day, i) => {
    if (i < 5 && weakAreas[i]) {
      return {
        day,
        focus: weakAreas[i].topicSlug.replace(/-/g, " "),
        subject: weakAreas[i].subject,
        activity: "Practice 15 questions",
        duration: "30 minutes",
      };
    }
    if (i === 5) {
      return {
        day,
        focus: "Mixed practice",
        subject: "ALL",
        activity: "Timed practice test",
        duration: "45 minutes",
      };
    }
    return {
      day,
      focus: strongAreas[0]?.topicSlug.replace(/-/g, " ") || "Review",
      subject: strongAreas[0]?.subject || "ALL",
      activity: "Light revision and review",
      duration: "20 minutes",
    };
  });
}
