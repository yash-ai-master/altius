"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, Flame, Crown, Medal } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeaderboardEntry {
  rank: number;
  userId: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  totalXp: number;
  streakDays: number;
  level: number;
}

type Period = "week" | "all";

const avatarColors = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-purple-500",
  "bg-amber-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-rose-500",
  "bg-teal-500",
];

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

function getRankIcon(rank: number) {
  if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />;
  if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
  if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
  return null;
}

function getRankAccent(rank: number) {
  if (rank === 1) return "border-l-4 border-l-[#FFD700] bg-yellow-50/50";
  if (rank === 2) return "border-l-4 border-l-[#C0C0C0] bg-gray-50/50";
  if (rank === 3) return "border-l-4 border-l-[#CD7F32] bg-orange-50/50";
  return "";
}

export default function LeaderboardPage() {
  const { data: session } = useSession();
  const [period, setPeriod] = useState<Period>("week");
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [currentUserEntry, setCurrentUserEntry] =
    useState<LeaderboardEntry | null>(null);
  const [loading, setLoading] = useState(true);

  const currentUserId = (session?.user as Record<string, unknown> | undefined)
    ?.id as string | undefined;

  useEffect(() => {
    async function fetchLeaderboard() {
      setLoading(true);
      try {
        const res = await fetch(`/api/leaderboard?period=${period}`);
        if (res.ok) {
          const data = await res.json();
          setLeaderboard(data.leaderboard);
          setCurrentUserEntry(data.currentUserEntry);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, [period]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <Trophy className="h-7 w-7 text-amber-500" />
            Leaderboard
          </h1>
          <p className="text-gray-500 mt-1">
            See how you stack up against other students!
          </p>
        </div>
      </div>

      {/* Period tabs */}
      <div className="flex gap-2">
        <Button
          variant={period === "week" ? "primary" : "secondary"}
          size="sm"
          onClick={() => setPeriod("week")}
        >
          This Week
        </Button>
        <Button
          variant={period === "all" ? "primary" : "secondary"}
          size="sm"
          onClick={() => setPeriod("all")}
        >
          All Time
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            Top Students
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 bg-gray-100 rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Trophy className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p className="font-medium">No students yet!</p>
              <p className="text-sm mt-1">
                Complete some practice to appear on the leaderboard.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {leaderboard.map((entry) => {
                const isCurrentUser = entry.userId === currentUserId;
                return (
                  <div
                    key={entry.userId}
                    className={cn(
                      "flex items-center gap-4 p-3 rounded-lg transition-colors",
                      getRankAccent(entry.rank),
                      isCurrentUser && "bg-blue-50 ring-2 ring-blue-200",
                      !isCurrentUser &&
                        entry.rank > 3 &&
                        "hover:bg-gray-50"
                    )}
                  >
                    {/* Rank */}
                    <div className="flex items-center justify-center w-10 shrink-0">
                      {getRankIcon(entry.rank) || (
                        <span className="text-lg font-bold text-gray-400">
                          {entry.rank}
                        </span>
                      )}
                    </div>

                    {/* Avatar */}
                    <div
                      className={cn(
                        "h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0",
                        getAvatarColor(entry.firstName + entry.lastName)
                      )}
                    >
                      {getInitials(entry.firstName, entry.lastName)}
                    </div>

                    {/* Name and level */}
                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "font-semibold text-[#0f172a] truncate",
                          isCurrentUser && "text-blue-700"
                        )}
                      >
                        {entry.firstName} {entry.lastName}
                        {isCurrentUser && (
                          <span className="text-xs font-normal text-blue-500 ml-2">
                            (You)
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-gray-500">
                        Level {entry.level}
                      </p>
                    </div>

                    {/* Streak */}
                    {entry.streakDays > 0 && (
                      <div className="flex items-center gap-1 shrink-0">
                        <Flame className="h-4 w-4 text-orange-500" />
                        <span className="text-sm font-medium text-orange-600">
                          {entry.streakDays}
                        </span>
                      </div>
                    )}

                    {/* XP */}
                    <Badge
                      variant={entry.rank <= 3 ? "warning" : "secondary"}
                      className="shrink-0"
                    >
                      {entry.totalXp.toLocaleString()} XP
                    </Badge>
                  </div>
                );
              })}

              {/* Current user row if not in top 20 */}
              {currentUserEntry && (
                <>
                  <div className="flex items-center gap-2 py-2">
                    <div className="flex-1 border-t border-dashed border-gray-300" />
                    <span className="text-xs text-gray-400">Your position</span>
                    <div className="flex-1 border-t border-dashed border-gray-300" />
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-blue-50 ring-2 ring-blue-200">
                    <div className="flex items-center justify-center w-10 shrink-0">
                      <span className="text-lg font-bold text-blue-600">
                        {currentUserEntry.rank}
                      </span>
                    </div>
                    <div
                      className={cn(
                        "h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0",
                        getAvatarColor(
                          currentUserEntry.firstName +
                            currentUserEntry.lastName
                        )
                      )}
                    >
                      {getInitials(
                        currentUserEntry.firstName,
                        currentUserEntry.lastName
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-blue-700 truncate">
                        {currentUserEntry.firstName}{" "}
                        {currentUserEntry.lastName}
                        <span className="text-xs font-normal text-blue-500 ml-2">
                          (You)
                        </span>
                      </p>
                      <p className="text-xs text-gray-500">
                        Level {currentUserEntry.level}
                      </p>
                    </div>
                    {currentUserEntry.streakDays > 0 && (
                      <div className="flex items-center gap-1 shrink-0">
                        <Flame className="h-4 w-4 text-orange-500" />
                        <span className="text-sm font-medium text-orange-600">
                          {currentUserEntry.streakDays}
                        </span>
                      </div>
                    )}
                    <Badge variant="blue" className="shrink-0">
                      {currentUserEntry.totalXp.toLocaleString()} XP
                    </Badge>
                  </div>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
