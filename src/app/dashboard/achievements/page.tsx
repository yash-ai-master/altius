import { requireAuth } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Flame, Target, BookOpen, Award, Zap, Medal } from "lucide-react";
import { formatDate } from "@/lib/utils";

const achievementDefinitions = [
  { type: "first_test", name: "First Steps", description: "Complete your first practice test", icon: Star, color: "text-blue-500", bg: "bg-blue-50" },
  { type: "streak_7", name: "Week Warrior", description: "Maintain a 7-day streak", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
  { type: "streak_30", name: "Monthly Master", description: "Maintain a 30-day streak", icon: Flame, color: "text-red-500", bg: "bg-red-50" },
  { type: "score_90", name: "Star Pupil", description: "Score 90%+ on a mock exam (80 questions)", icon: Trophy, color: "text-amber-500", bg: "bg-amber-50" },
  { type: "perfect_score", name: "Perfect Score", description: "Get 100% on a mock exam", icon: Medal, color: "text-emerald-500", bg: "bg-emerald-50" },
  { type: "500_questions", name: "Question Master", description: "Answer 500 questions correctly", icon: Target, color: "text-purple-500", bg: "bg-purple-50" },
  { type: "1000_questions", name: "Question Legend", description: "Answer 1,000 questions correctly", icon: Target, color: "text-fuchsia-500", bg: "bg-fuchsia-50" },
  { type: "all_subjects", name: "All-Rounder", description: "Score 75%+ in all 4 subjects", icon: BookOpen, color: "text-indigo-500", bg: "bg-indigo-50" },
  { type: "mock_complete", name: "Exam Ready", description: "Complete 5 full mock exams", icon: Award, color: "text-pink-500", bg: "bg-pink-50" },
  { type: "mock_master", name: "Mock Master", description: "Average 85%+ across 10 mock exams", icon: Award, color: "text-rose-500", bg: "bg-rose-50" },
  { type: "xp_5000", name: "XP Champion", description: "Earn 5,000 XP", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-50" },
  { type: "xp_25000", name: "XP Legend", description: "Earn 25,000 XP", icon: Zap, color: "text-amber-600", bg: "bg-amber-50" },
];

export default async function AchievementsPage() {
  const session = await requireAuth();

  let student = await db.studentProfile.findUnique({
    where: { userId: session.user.id },
    include: { achievements: { orderBy: { earnedAt: "desc" } } },
  });

  if (!student) {
    try {
      await db.studentProfile.create({ data: { userId: session.user.id } });
    } catch { /* user may not exist */ }
    student = await db.studentProfile.findUnique({
      where: { userId: session.user.id },
      include: { achievements: { orderBy: { earnedAt: "desc" } } },
    });
    if (!student) return <p>Profile not found. Please complete registration first.</p>;
  }

  const earnedTypes = new Set(student.achievements.map((a) => a.type));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Achievements</h1>
          <p className="text-gray-500 mt-1">Track your milestones and earn rewards</p>
        </div>
        <Card className="px-5 py-3 flex items-center gap-3">
          <Zap className="h-5 w-5 text-amber-500" />
          <div>
            <p className="text-xs text-gray-500">Total XP</p>
            <p className="text-lg font-bold text-[#0f172a]">{student.totalXp.toLocaleString()}</p>
          </div>
        </Card>
      </div>

      {/* Achievement Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {achievementDefinitions.map((def) => {
          const earned = earnedTypes.has(def.type);
          const achievement = student.achievements.find((a) => a.type === def.type);

          return (
            <Card key={def.type} className={`p-5 transition-all ${earned ? "" : "opacity-50 grayscale"}`}>
              <div className={`rounded-lg ${def.bg} p-3 w-fit mb-3`}>
                <def.icon className={`h-6 w-6 ${def.color}`} />
              </div>
              <h3 className="font-semibold text-[#0f172a]">{def.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{def.description}</p>
              {earned ? (
                <Badge variant="success" className="mt-3">
                  Earned {achievement ? formatDate(achievement.earnedAt) : ""}
                </Badge>
              ) : (
                <Badge variant="secondary" className="mt-3">Locked</Badge>
              )}
            </Card>
          );
        })}
      </div>

      {/* Recent Achievements */}
      {student.achievements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recently Earned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {student.achievements.slice(0, 10).map((a) => (
                <div key={a.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <Trophy className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="text-sm font-medium text-[#0f172a]">{a.name}</p>
                      <p className="text-xs text-gray-500">{a.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="blue">+{a.xpAwarded} XP</Badge>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(a.earnedAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
