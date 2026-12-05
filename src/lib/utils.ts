import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function getSubjectColor(subject: string) {
  const colors: Record<string, string> = {
    ENGLISH: "bg-blue-500",
    MATHS: "bg-emerald-500",
    VERBAL_REASONING: "bg-purple-500",
    NON_VERBAL_REASONING: "bg-amber-500",
  };
  return colors[subject] || "bg-gray-500";
}

export function getSubjectLabel(subject: string) {
  const labels: Record<string, string> = {
    ENGLISH: "English",
    MATHS: "Maths",
    VERBAL_REASONING: "Verbal Reasoning",
    NON_VERBAL_REASONING: "Non-Verbal Reasoning",
  };
  return labels[subject] || subject;
}

export const SATS_SUBJECTS = ["ENGLISH", "MATHS"] as const;
export const ALL_SUBJECTS = ["ENGLISH", "MATHS", "VERBAL_REASONING", "NON_VERBAL_REASONING"] as const;

export function getVisibleSubjects(examMode: string): string[] {
  return examMode === "SATS" ? [...SATS_SUBJECTS] : [...ALL_SUBJECTS];
}

export function calculatePercentage(score: number, total: number) {
  if (total === 0) return 0;
  return Math.round((score / total) * 100);
}

export function getGrade(percentage: number) {
  if (percentage >= 90) return { grade: "A*", color: "text-emerald-600" };
  if (percentage >= 80) return { grade: "A", color: "text-emerald-500" };
  if (percentage >= 70) return { grade: "B", color: "text-blue-500" };
  if (percentage >= 60) return { grade: "C", color: "text-yellow-500" };
  if (percentage >= 50) return { grade: "D", color: "text-orange-500" };
  return { grade: "U", color: "text-red-500" };
}
