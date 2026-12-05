import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "./auth";
import { hasFeature, type Feature, type PlanTier } from "./plans";
import { db } from "./db";

export async function getSession() {
  return getServerSession(authOptions);
}

export async function requireAuth() {
  const session = await getSession();
  if (!session?.user) redirect("/login");
  return session;
}

export async function requireRole(role: "STUDENT" | "PARENT" | "ADMIN") {
  const session = await requireAuth();
  if ((session.user as Record<string, unknown>).role !== role) redirect("/unauthorized");
  return session;
}

export function getUserTier(session: { user: unknown }): PlanTier {
  return ((session.user as Record<string, unknown>).subscriptionTier as PlanTier) || "FREE";
}

export async function requireFeature(feature: Feature) {
  const session = await requireAuth();
  const tier = getUserTier(session);
  if (!hasFeature(tier, feature)) redirect("/pricing?upgrade=true");
  return session;
}

export async function requireSubscription(minTier: "ESSENTIALS" | "PREMIUM" | "ULTIMATE") {
  const session = await requireAuth();
  const tierOrder = ["FREE", "ESSENTIALS", "PREMIUM", "ULTIMATE"];
  const userTier = getUserTier(session);
  if (tierOrder.indexOf(userTier) < tierOrder.indexOf(minTier)) redirect("/pricing?upgrade=true");
  return session;
}

export async function ensureStudentProfile(userId: string) {
  let student = await db.studentProfile.findUnique({ where: { userId } });
  if (!student) {
    try {
      student = await db.studentProfile.create({ data: { userId } });
    } catch {
      student = await db.studentProfile.findUnique({ where: { userId } });
    }
  }
  return student;
}
