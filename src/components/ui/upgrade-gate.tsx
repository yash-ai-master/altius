"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { Lock, ArrowRight, Sparkles } from "lucide-react";
import { hasFeature, getMinTierForFeature, PLAN_DISPLAY, type Feature, type PlanTier } from "@/lib/plans";

export function UpgradeGate({ feature, children }: { feature: Feature; children: React.ReactNode }) {
  const { data: session } = useSession();
  const tier = ((session?.user as Record<string, unknown>)?.subscriptionTier as PlanTier) || "FREE";

  if (hasFeature(tier, feature)) return <>{children}</>;

  const minTier = getMinTierForFeature(feature);
  const planName = PLAN_DISPLAY[minTier];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[var(--navy)]/10 mb-6">
        <Lock className="h-10 w-10 text-[var(--navy)]" />
      </div>
      <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-2">
        Upgrade to {planName}
      </h2>
      <p className="text-[var(--text-muted)] mb-8 max-w-md">
        This feature is available on the {planName} plan and above. Upgrade to unlock full access.
      </p>
      <Link
        href="/pricing?upgrade=true"
        className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-[var(--navy)] text-white font-semibold hover:bg-[var(--navy)]/90 transition-colors"
      >
        <Sparkles className="h-4 w-4" /> View Plans <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
