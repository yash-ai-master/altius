import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Clock3, Shapes } from "lucide-react";
import { UpgradeGate } from "@/components/ui/upgrade-gate";
import { Card } from "@/components/ui/card";

const topics = [
  { name: "Number operations", icon: Calculator, tone: "bg-amber-50 text-amber-700" },
  { name: "Number sequences", icon: Shapes, tone: "bg-violet-50 text-violet-700" },
  { name: "Factors and multiples", icon: Calculator, tone: "bg-sky-50 text-sky-700" },
  { name: "Algebra and number machines", icon: BookOpen, tone: "bg-rose-50 text-rose-700" },
  { name: "Fractions and decimals", icon: Shapes, tone: "bg-emerald-50 text-emerald-700" },
  { name: "Ratios and percentages", icon: Calculator, tone: "bg-orange-50 text-orange-700" },
  { name: "Dates, time and timetables", icon: Clock3, tone: "bg-indigo-50 text-indigo-700" },
  { name: "Mean, median and mode", icon: BookOpen, tone: "bg-teal-50 text-teal-700" },
  { name: "Measurement conversions", icon: Shapes, tone: "bg-cyan-50 text-cyan-700" },
];

export default function QuestionBankPage() {
  return (
    <UpgradeGate feature="questions">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-semibold uppercase tracking-[.14em] text-teal-700">260 reviewed questions</p><h1 className="mt-2 font-heading text-3xl font-bold text-[var(--text)]">Question bank</h1><p className="mt-2 max-w-xl text-[var(--text-muted)]">Choose a topic and build confidence with a focused set of exam-style questions.</p></div>
          <Link href="/dashboard/practice" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800">Open practice sets <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ name, icon: Icon, tone }, index) => <Link href="/dashboard/practice" key={name} className="group rounded-2xl border border-[var(--border)] bg-white p-5 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md">
            <div className="flex items-center justify-between"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span><span className="text-xs font-medium text-[var(--text-muted)]">{String(index + 1).padStart(2, "0")}</span></div>
            <h2 className="mt-5 font-semibold text-[var(--text)]">{name}</h2><p className="mt-1 text-sm text-[var(--text-muted)]">Maths · Practice questions</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800">View questions <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
          </Link>)}
        </div>
        <Card className="flex flex-wrap items-center justify-between gap-4 border-teal-100 bg-teal-50/70 p-5">
          <div><p className="font-semibold text-slate-900">Ready to start?</p><p className="mt-1 text-sm text-slate-600">Choose a practice set and review every answer when you finish.</p></div>
          <Link href="/dashboard/practice" className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">Choose a set</Link>
        </Card>
      </div>
    </UpgradeGate>
  );
}
