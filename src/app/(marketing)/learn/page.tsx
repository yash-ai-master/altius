import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { SUBJECT_SEO } from "@/lib/seo-data";

export const metadata: Metadata = {
  title: "11+ Exam Practice — Maths, English, Verbal & Non-Verbal Reasoning | Altius",
  description: "Free 11+ practice papers with explanations for Maths, English, Verbal Reasoning and Non-Verbal Reasoning. Prepare for GL and CEM exams with Altius.",
  openGraph: {
    title: "11+ Exam Practice — Maths, English, VR & NVR | Altius",
    description: "Free 11+ practice papers with explanations. Prepare for GL and CEM exams with structured practice and progress tracking.",
    type: "website",
    siteName: "Altius",
  },
};

export default function LearnIndexPage() {
  const subjects = Object.values(SUBJECT_SEO);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "11+ Exam Subjects",
    description: "Complete 11+ exam preparation covering all four subjects tested in GL and CEM assessments.",
    itemListElement: subjects.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: `11+ ${s.label}`,
        description: s.description,
        url: `https://altius.co.uk/learn/${s.slug}`,
      },
    })),
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-[var(--navy)] text-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/50 mb-6">
            <Link href="/" className="hover:text-white/80">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">Learn</span>
          </nav>
          <h1 className="font-heading text-4xl font-bold">
            11+ Exam Practice
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl leading-relaxed">
            Structured practice across all four 11+ subjects — Maths, English, Verbal Reasoning and Non-Verbal Reasoning. Each topic includes clear explanations, worked examples, and 12 practice papers.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {subjects.map(subject => (
              <div key={subject.slug} className="rounded-xl border border-[var(--border)] overflow-hidden">
                <div className="p-6 bg-[var(--surface)] border-b border-[var(--border)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-heading text-xl font-bold text-[var(--text)]">
                        <Link href={`/learn/${subject.slug}`} className="hover:text-[var(--teal-dark)]">
                          {subject.label}
                        </Link>
                      </h2>
                      <p className="text-sm text-[var(--text-muted)] mt-1">{subject.description}</p>
                    </div>
                    <Link
                      href={`/learn/${subject.slug}`}
                      className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-[var(--teal-dark)] hover:underline"
                    >
                      View all <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {subject.topics.map(topic => (
                      <Link
                        key={topic.slug}
                        href={`/learn/${subject.slug}/${topic.slug}`}
                        className="group flex items-start gap-3 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                      >
                        <BookOpen className="h-5 w-5 text-[var(--teal)] mt-0.5 shrink-0" />
                        <div>
                          <h3 className="font-semibold text-[var(--text)] group-hover:text-[var(--teal-dark)] text-sm">
                            {topic.label}
                          </h3>
                          <p className="text-xs text-[var(--text-muted)] mt-0.5">{topic.description.slice(0, 80)}…</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--surface)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-6 text-center">
            How Altius Works
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--navy)] text-white font-bold text-lg mb-3">1</div>
              <h3 className="font-semibold text-[var(--text)] mb-1">Choose a Topic</h3>
              <p className="text-sm text-[var(--text-muted)]">Pick a subject and subtopic to focus on, or try Mixed for a bit of everything.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--navy)] text-white font-bold text-lg mb-3">2</div>
              <h3 className="font-semibold text-[var(--text)] mb-1">Learn First</h3>
              <p className="text-sm text-[var(--text-muted)]">Read the key concepts and worked examples before attempting the practice questions.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--navy)] text-white font-bold text-lg mb-3">3</div>
              <h3 className="font-semibold text-[var(--text)] mb-1">Prove It</h3>
              <p className="text-sm text-[var(--text-muted)]">Answer 10 questions per paper with instant feedback and detailed explanations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-4">
            Start Preparing Today
          </h2>
          <p className="text-[var(--text-muted)] mb-8 max-w-lg mx-auto">
            Join thousands of families using Altius to prepare for the 11+. Free trial includes full access to all subjects and topics.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-[var(--navy)] text-white font-semibold hover:bg-[var(--navy)]/90 transition-colors"
          >
            Create Free Account <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
