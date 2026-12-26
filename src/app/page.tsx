import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/footer";

const curriculum: { code: string; name: string; blurb: string; topics: string[] }[] = [
  {
    code: "En",
    name: "English",
    blurb: "Comprehension, grammar, spelling, punctuation, vocabulary — including the tricky bits like homophones and figurative language that trip kids up.",
    topics: ["Comprehension", "Grammar", "Punctuation", "Spelling rules", "Vocabulary", "Word relationships"],
  },
  {
    code: "Ma",
    name: "Maths",
    blurb: "Arithmetic, fractions, percentages, geometry, algebra, word problems. Questions match the style and difficulty of real exam papers.",
    topics: ["Arithmetic & BODMAS", "Fractions", "Decimals & percentages", "Geometry & angles", "Word problems", "Algebra basics"],
  },
  {
    code: "VR",
    name: "Verbal Reasoning",
    blurb: "Codes, hidden words, analogies, odd-one-out — the kind of questions schools don't really teach. The only way to get better is practice.",
    topics: ["Letter codes", "Hidden words", "Analogies", "Odd one out", "Letter sequences", "Word patterns"],
  },
  {
    code: "NV",
    name: "Non-Verbal Reasoning",
    blurb: "Shape sequences, reflections, rotations, nets of cubes. Pattern recognition you can only build through repetition.",
    topics: ["Shape sequences", "Reflections", "Rotations", "Nets of cubes", "Matrices", "Spatial reasoning"],
  },
];

const subjectTones = [
  "border-sky-300 bg-sky-50/70",
  "border-amber-300 bg-amber-50/70",
  "border-violet-300 bg-violet-50/70",
  "border-rose-300 bg-rose-50/70",
];

const steps = [
  {
    n: "1",
    title: "Create a free account",
    body: "Tell us your child's year group and whether they're preparing for the 11+ or SATs. That's it — no card, no trial clock.",
  },
  {
    n: "2",
    title: "Start with short practice sessions",
    body: "We recommend 15–20 minutes a day. Little and often beats a two-hour cram every weekend — and it's much easier on your child.",
  },
  {
    n: "3",
    title: "The difficulty adapts automatically",
    body: "Every answer feeds the engine. Strong on fractions? Questions get harder. Struggling with codes? They get more of those, pitched slightly easier until scores come up.",
  },
  {
    n: "4",
    title: "Mock exams when they're ready",
    body: "Full-length, timed papers in GL and CEM formats. Afterwards you get a per-subject breakdown, not just a raw score — so you know exactly what to work on next.",
  },
];

const testimonials = [
  {
    quote: "My daughter actually asks to do her practice now. The explanations after wrong answers are what sold me — she learns from mistakes instead of just repeating them.",
    name: "Sarah",
    detail: "Parent of a Year 5 student",
  },
  {
    quote: "Verbal reasoning was our weak spot because school never covered it. Three months of short daily sessions and his VR score went from 55% to over 80%.",
    name: "James",
    detail: "Parent of a Year 6 student",
  },
  {
    quote: "The parent dashboard tells me exactly which topics need work, so the time we spend together is actually useful instead of guessing.",
    name: "Priya",
    detail: "Parent of a Year 4 student",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-amber-50/70 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm font-medium text-[var(--teal-dark)] mb-4">
            GL &amp; CEM exam prep for Years 3&ndash;6
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text)] leading-tight tracking-tight">
            Your child&apos;s 11+ exam is coming.
            <br className="hidden sm:block" />
            <span className="text-[var(--text-muted)]">Are they ready?</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed">
            Altius generates exam-style questions across all four subjects,
            adjusts difficulty based on how they&apos;re doing, and shows you
            exactly which topics need more work.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link href="/register">
              <Button size="lg" className="bg-teal-700 text-white hover:bg-teal-800 gap-2">
                Try it free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <span className="text-sm text-[var(--text-muted)]">No card needed</span>
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)]">
            Works on laptop, tablet and phone &mdash; practise anywhere.
          </p>
        </div>
      </section>

      {/* Example question */}
      <section className="border-y border-violet-100 bg-gradient-to-br from-violet-50/80 via-slate-50 to-sky-50/80 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-6">
            Here&apos;s what a question looks like
          </p>

          <div className="bg-white rounded-xl border border-[var(--border)] p-5 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-semibold bg-sky-100 text-sky-800 px-2.5 py-1 rounded-full">Verbal Reasoning</span>
              <span className="text-xs text-[var(--text-muted)]">Year 5 difficulty</span>
            </div>
            <p className="text-[var(--text)] font-medium leading-relaxed mb-6">
              Find the word hidden across two words in this sentence:
              <br />
              <span className="mt-2 block text-base sm:text-lg font-serif">
                &ldquo;The <span className="underline decoration-[var(--teal)] decoration-2 underline-offset-4">pl</span>umber f<span className="underline decoration-[var(--teal)] decoration-2 underline-offset-4">ound</span> the leak.&rdquo;
              </span>
            </p>
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              <div className="px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm text-center text-[var(--text-muted)]">plumb</div>
              <div className="px-4 py-2.5 rounded-lg border-2 border-teal-500 bg-teal-50 text-sm text-center font-medium text-[var(--teal-dark)]">found</div>
              <div className="px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm text-center text-[var(--text-muted)]">under</div>
              <div className="px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm text-center text-[var(--text-muted)]">leak</div>
            </div>
            <div className="mt-5 pt-4 border-t border-[var(--border)]">
              <p className="text-sm text-emerald-700 font-medium mb-1">Correct!</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                The word &ldquo;found&rdquo; is hidden across &ldquo;pl<strong>umber f</strong>ound&rdquo; &mdash;
                the last letters of one word join the first letters of the next. This is a common pattern
                in GL verbal reasoning papers.
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-[var(--text-muted)]">
            Every question comes with an explanation. Not just &ldquo;wrong, try again&rdquo; &mdash;
            your child learns <em>why</em> the answer works.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-amber-50/40 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-2">
            How it works
          </h2>
          <p className="text-[var(--text-muted)] mb-10 max-w-lg">
            From signing up to exam day &mdash; here&apos;s the journey.
          </p>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.n} className="flex items-start gap-5">
                <span className="font-heading text-lg font-bold text-white bg-[var(--navy)] rounded-full w-10 h-10 flex items-center justify-center shrink-0">
                  {step.n}
                </span>
                <div>
                  <p className="font-semibold text-[var(--text)] mb-1">{step.title}</p>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What the parent dashboard shows */}
      <section className="border-y border-indigo-100 bg-indigo-50/60 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-2">
            You see exactly where they stand
          </h2>
          <p className="text-[var(--text-muted)] mb-8 max-w-lg">
            The parent dashboard shows per-topic accuracy, trends over time, and an
            exam-readiness estimate &mdash; not just a score.
          </p>

          {/* Dashboard preview mockup */}
          <div className="bg-white rounded-xl border border-[var(--border)] p-5 sm:p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
              Subject progress &mdash; example
            </p>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[var(--text)]">Maths</span>
                  <span className="text-sm text-[var(--text-muted)]">86%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: "86%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[var(--text)]">English</span>
                  <span className="text-sm text-[var(--text-muted)]">78%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--teal)]" style={{ width: "78%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[var(--text)]">Verbal Reasoning</span>
                  <span className="text-sm text-[var(--text-muted)]">61% &mdash; needs work</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
                  <div className="h-full rounded-full bg-amber-400" style={{ width: "61%" }} />
                </div>
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-[var(--border)] flex items-start gap-3">
              <span className="shrink-0 h-8 w-8 rounded-full bg-[var(--teal)]/10 flex items-center justify-center text-xs font-bold text-[var(--teal-dark)]">AI</span>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                <span className="font-medium text-[var(--text)]">Altius suggests:</span>{" "}
                Letter codes are the weakest VR area this week. Two short sessions on codes
                would make the biggest difference before Friday&apos;s mock.
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-[var(--text-muted)] leading-relaxed">
            The AI tutor works two ways: every wrong answer gets an instant written explanation,
            and there&apos;s a conversational &ldquo;Ask Altius&rdquo; helper your child can ask
            about any topic, any time &mdash; like a patient tutor who never gets tired of questions.
          </p>
        </div>
      </section>

      {/* Curriculum coverage */}
      <section className="bg-rose-50/30 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-2">
            The full syllabus, covered
          </h2>
          <p className="text-[var(--text-muted)] mb-8 max-w-lg">
            Every topic across all four subjects for GL and CEM boards.
            SATs mode available too if that&apos;s what you need.
          </p>

          <div className="space-y-6">
            {curriculum.map((subject, index) => (
              <div key={subject.code} className={`p-4 sm:p-5 rounded-xl border border-l-4 ${subjectTones[index % subjectTones.length]} hover:shadow-sm transition-all`}>
                <div className="flex items-start gap-4">
                  <span className="font-heading text-lg font-bold text-[var(--navy)] bg-white/80 rounded-lg w-12 h-12 flex items-center justify-center shrink-0">
                    {subject.code}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-[var(--text)]">{subject.name}</p>
                    <p className="text-sm text-[var(--text-muted)] mb-3">{subject.blurb}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {subject.topics.map((topic) => (
                        <span key={topic} className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] bg-[var(--surface)] border border-[var(--border)] rounded-full px-2.5 py-1">
                          <Check className="h-3 w-3 text-emerald-500" /> {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GL or CEM guide */}
      <section className="border-y border-amber-100 bg-amber-50/60 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-2">
            GL or CEM? Here&apos;s how to tell
          </h2>
          <p className="text-[var(--text-muted)] mb-8 max-w-xl">
            Different regions and schools use different exam boards. Your target school&apos;s
            admissions page will say which &mdash; and Altius covers both.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-[var(--border)] p-5 sm:p-6">
              <p className="font-heading font-bold text-[var(--text)] mb-2">GL Assessment</p>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Separate papers per subject</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Mostly multiple choice</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Familiar question types that reward focused practice</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Used by most grammar school regions</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-[var(--border)] p-5 sm:p-6">
              <p className="font-heading font-bold text-[var(--text)] mb-2">CEM style</p>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Mixed papers combining subjects</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Tighter timing per section</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Heavier vocabulary emphasis</li>
                <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--teal)]" /> Used by some regions and independents</li>
              </ul>
            </div>
          </div>

          <p className="mt-6 text-sm text-[var(--text-muted)]">
            Not sure? Start with GL &mdash; the skills transfer &mdash; and switch mock formats
            any time once you&apos;ve confirmed with the school.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-8">
            From families using Altius
          </h2>
          <div className="space-y-6">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="border-l-2 border-teal-500 pl-5">
                <p className="text-[var(--text)] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-2 text-sm text-[var(--text-muted)]">
                  {t.name} &middot; {t.detail}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-8">
            Things parents ask us
          </h2>

          <div className="space-y-8">
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;Will it match what&apos;s on the actual exam?&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Yes. Questions follow GL and CEM formats &mdash; not generic worksheets.
                If your child is sitting a CEM-style exam, they&apos;ll practise CEM-style questions.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;What exactly are the mock exams?&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Full-length, timed papers in GL and CEM formats &mdash; the same length and time
                pressure as the real thing. Questions are freshly generated each attempt, so they
                can sit as many mocks as they need. Afterwards you get a per-subject breakdown
                showing exactly where marks were lost.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;Do I need to sit with them?&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                No. The AI tutor explains every wrong answer, so they can work through mistakes
                on their own. You get a parent dashboard to check progress whenever you want.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;How much time should my child spend on it?&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                We recommend 15&ndash;20 minutes a day, four or five days a week. Short, regular
                sessions build skills faster than long weekend crams &mdash; and keep screen time
                and pressure manageable.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;Does it work alongside school?&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Yes. Maths and English follow the national curriculum, so practice here reinforces
                classwork. Verbal and non-verbal reasoning aren&apos;t taught in most schools at all
                &mdash; that&apos;s the gap Altius fills.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;My child struggles with verbal reasoning specifically.&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                That&apos;s the most common one. VR isn&apos;t taught in school, so every child starts
                from scratch. Altius tracks which VR question types they find hardest and gives them
                more of those until the scores come up.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;How is this different from Bond books?&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Bond books are fine, but they&apos;re static &mdash; same questions every time, no
                explanations, no way to track where your child is actually struggling. Altius
                generates fresh questions every session and adapts the difficulty automatically.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--text)] mb-1">&ldquo;What does the free plan include?&rdquo;</p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Everything. All four subjects, unlimited practice, mock exams, the AI tutor, and
                the parent dashboard &mdash; free, with no card, no trial clock, and no hidden limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-4">
            Why we built Altius
          </h2>
          <p className="text-[var(--text-muted)] leading-relaxed mb-4">
            The 11+ shouldn&apos;t depend on whether a family can afford &pound;40-an-hour tutoring.
            Bright children miss grammar school places every year simply because they never practised
            question types their school doesn&apos;t teach.
          </p>
          <p className="text-[var(--text-muted)] leading-relaxed">
            Altius exists to level that field: exam-accurate practice, patient explanations, and
            honest progress tracking &mdash; for every child, not just the ones with tutors.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-teal-100 bg-gradient-to-r from-teal-50 via-violet-50/70 to-amber-50 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)] mb-3">
            Start practising today
          </h2>
          <p className="text-[var(--text-muted)] mb-8">
            Every feature is free &mdash; practice, mock exams, AI tutor, parent dashboard.
            No card, no trial clock.
          </p>
          <Link href="/register">
            <Button size="lg" className="bg-teal-700 text-white hover:bg-teal-800 gap-2">
              Create free account <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <p className="mt-4 text-xs text-[var(--text-muted)]">
            Works on laptop, tablet and phone &middot; Cancel anytime (there&apos;s nothing to cancel)
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
