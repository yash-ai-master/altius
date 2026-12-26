import Link from "next/link";
import { ArrowRight, BookOpen, Brain, Calculator, Shapes } from "lucide-react";
import { Button } from "@/components/ui/button";

const topics = [
  { title: "Number operations", subject: "Maths", icon: Calculator, color: "bg-amber-100 text-amber-700" },
  { title: "Number sequences", subject: "Maths", icon: Brain, color: "bg-violet-100 text-violet-700" },
  { title: "Factors and multiples", subject: "Maths", icon: Shapes, color: "bg-sky-100 text-sky-700" },
  { title: "Algebra and number machines", subject: "Maths", icon: Calculator, color: "bg-rose-100 text-rose-700" },
  { title: "Fractions and decimals", subject: "Maths", icon: BookOpen, color: "bg-emerald-100 text-emerald-700" },
  { title: "Ratios and percentages", subject: "Maths", icon: Shapes, color: "bg-orange-100 text-orange-700" },
  { title: "Dates, time and timetables", subject: "Maths", icon: BookOpen, color: "bg-indigo-100 text-indigo-700" },
  { title: "Mean, median and mode", subject: "Maths", icon: Calculator, color: "bg-teal-100 text-teal-700" },
  { title: "Measurement conversions", subject: "Maths", icon: Shapes, color: "bg-cyan-100 text-cyan-700" },
];

export default function HomePage() {
  return (
    <main className="flex-1 bg-[#f7f8fb]">
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[.16em] text-teal-800">
              <span className="h-2 w-2 rounded-full bg-teal-500" /> Practice, one question at a time
            </span>
            <h1 className="mt-6 max-w-2xl font-heading text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl">
              Find your next question.
              <span className="mt-2 block text-teal-700">Build your confidence.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              A focused question bank for 11+ maths. Pick a topic, practise at your pace, and review clear explanations when you finish.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard/questions"><Button size="lg" className="gap-2 bg-slate-950 text-white hover:bg-slate-800">Explore the question bank <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link href="/dashboard/practice"><Button size="lg" variant="secondary">Start a practice set</Button></Link>
            </div>
            <p className="mt-4 text-sm text-slate-500">9 topic collections · 260 reviewed questions</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-4 shadow-[0_24px_70px_-36px_rgba(15,23,42,.35)] sm:p-6">
            <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">NUMBER SEQUENCES</span>
                <span className="text-xs text-slate-400">Question 4 of 12</span>
              </div>
              <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-slate-400">What comes next?</p>
              <p className="mt-2 font-heading text-2xl font-semibold tracking-wide text-slate-900 sm:text-3xl">4, 9, 19, 39, ?</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {["59", "79", "78", "80"].map((answer, index) => <div key={answer} className={`rounded-xl border px-4 py-3 text-sm font-medium ${index === 1 ? "border-teal-500 bg-teal-50 text-teal-900 ring-2 ring-teal-100" : "border-slate-200 bg-white text-slate-600"}`}>{String.fromCharCode(65 + index)}. {answer}</div>)}
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">✓</span>
                Correct — double each number, then add one.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-semibold uppercase tracking-[.16em] text-teal-700">The question bank</p><h2 className="mt-2 font-heading text-3xl font-bold text-slate-950">Choose a topic to get going</h2></div>
          <Link href="/dashboard/questions" className="text-sm font-semibold text-teal-800 hover:underline">View all topics <span aria-hidden="true">→</span></Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(({ title, subject, icon: Icon, color }, index) => <Link key={title} href="/dashboard/practice" className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md">
            <div className="flex items-start justify-between"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></span><span className="text-xs font-medium text-slate-400">{String(index + 1).padStart(2, "0")}</span></div>
            <h3 className="mt-5 font-semibold text-slate-900">{title}</h3><p className="mt-1 text-sm text-slate-500">{subject} <span className="px-1">·</span> Practice set</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800">Practise <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
          </Link>)}
        </div>
      </section>
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div><h2 className="font-heading text-xl font-bold text-slate-950">Ready for a quick round?</h2><p className="mt-1 text-sm text-slate-600">Choose a set, answer the questions, then see what you’ve learned.</p></div>
          <Link href="/dashboard/practice"><Button className="gap-2 bg-teal-700 text-white hover:bg-teal-800">Browse practice sets <ArrowRight className="h-4 w-4" /></Button></Link>
        </div>
      </section>
    </main>
  );
}
