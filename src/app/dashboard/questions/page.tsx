"use client";

import { UpgradeGate } from "@/components/ui/upgrade-gate";
import { Card } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function QuestionBankPage() {
  return (
    <UpgradeGate feature="questions">
      <div className="mx-auto max-w-2xl space-y-5">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--text)]">Question bank</h1>
          <p className="mt-1 text-[var(--text-muted)]">The question library is currently empty.</p>
        </div>
        <Card className="flex items-start gap-3 p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--navy)]" />
          <div>
            <h2 className="font-semibold text-[var(--text)]">Questions have been cleared</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              We have removed the old question bank and are leaving it empty for now. Your account and saved progress are unchanged.
            </p>
          </div>
        </Card>
      </div>
    </UpgradeGate>
  );
}
