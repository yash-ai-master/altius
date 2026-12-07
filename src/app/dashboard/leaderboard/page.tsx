"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, Flame, Crown, Medal } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeaderboardEntry {
  rank: number;
  displayName: string;
  totalXp: number;
  streakDays: number;
  level: number;
  isCurrentUser: boolean;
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

function getInitials(displayName: string) {
  return displayName.trim().charAt(0).toUpperCase() || "?";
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
  const [optIn, setOptIn] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [groupAvailable, setGroupAvailable] = useState(true);
  const [savingPrivacy, setSavingPrivacy] = useState(false);
  const [privacyMessage, setPrivacyMessage] = useState("");
  const [period, setPeriod] = useState<Period>("week");
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [currentUserEntry, setCurrentUserEntry] =
    useState<LeaderboardEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      setLoading(true);
      try {
        const res = await fetch(`/api/leaderboard?period=${period}`);
        if (res.ok) {
          const data = await res.json();
          setLeaderboard(data.leaderboard);
          setCurrentUserEntry(data.currentUserEntry);
          setOptIn(data.optIn);
          setDisplayName(data.displayName);
          setGroupAvailable(data.groupAvailable);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, [period]);

  async function saveLeaderboardPrivacy() {
    setSavingPrivacy(true);
    setPrivacyMessage("");
    try {
      const res = await fetch("/api/leaderboard", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optIn, displayName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save leaderboard settings.");
      setOptIn(data.optIn);
      setDisplayName(data.displayName);
      setPrivacyMessage(data.optIn ? "Your nickname is on your family leaderboard." : "You are hidden from the family leaderboard.");
      const refresh = await fetch(`/api/leaderboard?period=${period}`);
      if (refresh.ok) {
        const board = await refresh.json();
        setLeaderboard(board.leaderboard);
        setCurrentUserEntry(board.currentUserEntry);
      }
    } catch (cause) {
      setPrivacyMessage(cause instanceof Error ? cause.message : "Could not save leaderboard settings.");
    } finally {
      setSavingPrivacy(false);
    }
  }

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

      <Card>
        <CardHeader><CardTitle>Privacy and display</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-gray-600">
            Leaderboards are limited to students linked to your family account. Use a nickname; your real name, account ID and profile avatar are never shown. You are hidden unless you opt in.
          </p>
          {!groupAvailable && (
            <p className="text-sm text-amber-700">A parent has not linked this student account yet, so no shared family ranking is available.</p>
          )}
          <label className="block text-sm font-medium text-gray-700" htmlFor="leaderboard-name">Leaderboard nickname</label>
          <input id="leaderboard-name" maxLength={24} value={displayName} onChange={(event) => setDisplayName(event.target.value)} className="w-full max-w-sm rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Choose a nickname" />
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={optIn} disabled={!groupAvailable} onChange={(event) => setOptIn(event.target.checked)} />
            Show my nickname and scores to opted-in students in my family group
          </label>
          <div className="flex items-center gap-3">
            <Button onClick={saveLeaderboardPrivacy} disabled={savingPrivacy || !groupAvailable || (optIn && !displayName.trim())}>
              {savingPrivacy ? "Saving…" : "Save privacy settings"}
            </Button>
            {privacyMessage && <p role="status" className="text-sm text-gray-600">{privacyMessage}</p>}
          </div>
        </CardContent>
      </Card>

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
              <p className="font-medium">{groupAvailable ? "No opted-in students this week." : "No family leaderboard yet."}</p>
              <p className="text-sm mt-1">
                {groupAvailable ? "Opt in to appear here using your nickname." : "Ask your parent to link this student account to the family account."}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {leaderboard.map((entry) => {
                const isCurrentUser = entry.isCurrentUser;
                return (
                  <div
                    key={entry.rank}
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
                        getAvatarColor(entry.displayName)
                      )}
                    >
                      {getInitials(entry.displayName)}
                    </div>

                    {/* Name and level */}
                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "font-semibold text-[#0f172a] truncate",
                          isCurrentUser && "text-blue-700"
                        )}
                      >
                        {entry.displayName}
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
                        getAvatarColor(currentUserEntry.displayName)
                      )}
                    >
                      {getInitials(currentUserEntry.displayName)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-blue-700 truncate">
                        {currentUserEntry.displayName}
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
