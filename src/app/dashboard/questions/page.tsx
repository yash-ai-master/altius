import Link from "next/link";
import { UpgradeGate } from "@/components/ui/upgrade-gate";
import { Card } from "@/components/ui/card";

export default function QuestionBankPage() {
  return (
    <UpgradeGate feature="questions">
      <div className="mx-auto max-w-2xl space-y-5">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--text)]">Question bank</h1>
          <p className="mt-1 text-[var(--text-muted)]">260 reviewed questions across nine maths topics.</p>
        </div>
        <Card className="space-y-3 p-5">
          <h2 className="font-semibold text-[var(--text)]">Ready to practise</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Choose from number operations, number sequences, factors and multiples, algebra, fractions and decimals, ratios and percentages, dates and timetables, averages, or measurement conversions. Your answers are marked after you finish each set, with explanations to review.
          </p>
          <Link href="/dashboard/practice" className="inline-flex rounded-lg bg-[var(--teal-dark)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
            Choose a practice set
          </Link>
        </Card>
      </div>
    </UpgradeGate>
  );
}
