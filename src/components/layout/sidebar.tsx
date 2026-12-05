"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  LayoutDashboard, BookOpen, Clock, FileText, BarChart3,
  Trophy, Brain, Settings, Users,
  Map, Sparkles, Lock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { hasFeature, type Feature, type PlanTier } from "@/lib/plans";

const studentNav: { label: string; href: string; icon: typeof LayoutDashboard; feature?: Feature }[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Learning Journey", href: "/dashboard/learning-journey", icon: Map, feature: "learning-journey" },
  { label: "Practice Tests", href: "/dashboard/practice", icon: Clock, feature: "practice" },
  { label: "Mock Exams", href: "/dashboard/mocks", icon: FileText, feature: "mock-exams" },
  { label: "My Results", href: "/dashboard/results", icon: BarChart3, feature: "results" },
  { label: "AI Tutor", href: "/dashboard/ai-tutor", icon: Brain, feature: "ai-tutor" },
  { label: "Achievements", href: "/dashboard/achievements", icon: Trophy, feature: "achievements" },
  { label: "Avatar Shop", href: "/dashboard/avatar-shop", icon: Sparkles, feature: "avatar-shop" },
  { label: "Leaderboard", href: "/dashboard/leaderboard", icon: Trophy, feature: "leaderboard" },
  { label: "Settings", href: "/dashboard/settings", icon: Settings, feature: "settings" },
];

const parentNav: { label: string; href: string; icon: typeof LayoutDashboard; feature?: Feature }[] = [
  { label: "Overview", href: "/parent/dashboard", icon: LayoutDashboard },
  { label: "Children", href: "/parent/children", icon: Users },
  { label: "Progress Reports", href: "/parent/reports", icon: BarChart3 },
  { label: "Readiness Score", href: "/parent/readiness", icon: Trophy },
  { label: "Settings", href: "/parent/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const isParent = session?.user?.role === "PARENT";
  const tier = ((session?.user as Record<string, unknown>)?.subscriptionTier as PlanTier) || "FREE";
  const nav = isParent ? parentNav : studentNav;

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:border-r lg:border-[var(--border)] lg:bg-white lg:pt-16">
      <div className="flex flex-col flex-1 overflow-y-auto py-6 px-4">
        <div className="mb-6 px-3">
          <span className="text-sm font-semibold tracking-wide text-[var(--navy)]">
            {isParent ? "Parent Portal" : "Student Portal"}
          </span>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">11+ Exam Preparation</p>
        </div>

        <nav className="space-y-0.5">
          {nav.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/dashboard" && item.href !== "/parent/dashboard" && pathname.startsWith(item.href));
            const locked = "feature" in item && item.feature && !hasFeature(tier, item.feature);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-[var(--navy)] text-white"
                    : locked
                      ? "text-[var(--text-muted)]/50 hover:bg-[var(--surface)]"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                )}
              >
                <item.icon className={cn("h-[18px] w-[18px]", isActive ? "text-[var(--teal)]" : "text-[var(--text-muted)]")} />
                <span className="flex-1">{item.label}</span>
                {locked && <Lock className="h-3.5 w-3.5 text-[var(--text-muted)]/40" />}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
