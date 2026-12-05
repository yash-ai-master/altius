export type PlanTier = "FREE" | "ESSENTIALS" | "PREMIUM" | "ULTIMATE";

export const PLAN_DISPLAY: Record<PlanTier, string> = {
  FREE: "Free",
  ESSENTIALS: "Basic",
  PREMIUM: "Max",
  ULTIMATE: "Max",
};

export type Feature =
  | "avatar-shop"
  | "leaderboard"
  | "achievements"
  | "learning-journey"
  | "practice"
  | "questions"
  | "mock-exams"
  | "ai-tutor"
  | "results"
  | "settings"
  | "parent-dashboard";

const FREE_FEATURES: Feature[] = [
  "avatar-shop",
  "leaderboard",
  "achievements",
  "learning-journey",
  "settings",
  "practice",
  "questions",
  "results",
  "mock-exams",
  "ai-tutor",
  "parent-dashboard",
];

const BASIC_FEATURES: Feature[] = [
  ...FREE_FEATURES,
  "practice",
  "questions",
  "results",
];

const MAX_FEATURES: Feature[] = [
  ...BASIC_FEATURES,
  "mock-exams",
  "ai-tutor",
  "parent-dashboard",
];

const TIER_FEATURES: Record<PlanTier, Feature[]> = {
  FREE: FREE_FEATURES,
  ESSENTIALS: BASIC_FEATURES,
  PREMIUM: MAX_FEATURES,
  ULTIMATE: MAX_FEATURES,
};

export function hasFeature(tier: PlanTier | undefined | null, feature: Feature): boolean {
  const t = tier || "FREE";
  return TIER_FEATURES[t]?.includes(feature) ?? false;
}

export function getMinTierForFeature(feature: Feature): PlanTier {
  if (FREE_FEATURES.includes(feature)) return "FREE";
  if (BASIC_FEATURES.includes(feature)) return "ESSENTIALS";
  return "PREMIUM";
}

export function getTierLabel(tier: PlanTier | undefined | null): string {
  return PLAN_DISPLAY[tier || "FREE"];
}
