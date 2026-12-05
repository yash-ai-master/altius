import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Target, CheckCircle } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { SUBJECT_SEO, getAllSubjectSlugs, getSubjectSeo } from "@/lib/seo-data";

export function generateStaticParams() {
  return getAllSubjectSlugs().map(subject => ({ subject }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const { subject: slug } = await params;
  const data = getSubjectSeo(slug);
  if (!data) return { title: "Not Found | Altius" };

  return {
    title: `${data.label} — 11+ Practice & Explanations | Altius`,
    description: data.description,
    openGraph: {
      title: `${data.label} — 11+ Practice & Explanations | Altius`,
      description: data.description,
      type: "website",
      siteName: "Altius",
    },
  };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: slug } = await params;
  const data = getSubjectSeo(slug);

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <h1 className="text-2xl font-bold">Subject not found</h1>
        <Link href="/learn" className="mt-4 text-[var(--teal-dark)] underline">Browse all subjects</Link>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `11+ ${data.label} Practice`,
    description: data.longDescription,
    provider: {
      "@type": "Organization",
      name: "Altius",
      url: "https://altius.co.uk",
    },
    hasCourseInstance: data.topics.map(t => ({
      "@type": "CourseInstance",
      name: `${data.label} — ${t.label}`,
      description: t.description,
      courseMode: "online",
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
            <Link href="/learn" className="hover:text-white/80">Learn</Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">{data.label}</span>
          </nav>
          <h1 className="font-heading text-4xl font-bold">
            11+ {data.label} Practice
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl leading-relaxed">
            {data.longDescription}
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--teal)] text-[var(--navy)] font-semibold hover:bg-[var(--teal)]/90 transition-colors"
            >
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-8">
            {data.label} Topics
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {data.topics.map(topic => (
              <Link
                key={topic.slug}
                href={`/learn/${slug}/${topic.slug}`}
                className="group block rounded-xl border border-[var(--border)] p-6 hover:border-[var(--teal)] hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-[var(--text)] group-hover:text-[var(--teal-dark)]">
                    {topic.label}
                  </h3>
                  <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-[var(--teal)] transition-colors" />
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {topic.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {topic.keySkills.slice(0, 3).map(skill => (
                    <span key={skill} className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] bg-gray-50 px-2 py-1 rounded-full">
                      <CheckCircle className="h-3 w-3 text-emerald-400" />
                      {skill.length > 35 ? skill.slice(0, 35) + "…" : skill}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[var(--surface)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-8">
            Why Practise {data.label} with Altius?
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="bg-white rounded-xl p-6 border border-[var(--border)]">
              <BookOpen className="h-8 w-8 text-[var(--teal)] mb-3" />
              <h3 className="font-semibold text-[var(--text)] mb-2">Learn First, Then Prove It</h3>
              <p className="text-sm text-[var(--text-muted)]">
                Every topic starts with clear explanations and worked examples before you attempt practice questions.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-[var(--border)]">
              <Target className="h-8 w-8 text-[var(--teal)] mb-3" />
              <h3 className="font-semibold text-[var(--text)] mb-2">12 Papers Per Topic</h3>
              <p className="text-sm text-[var(--text-muted)]">
                Plenty of practice to build confidence. Each paper has 10 questions with instant feedback and explanations.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-[var(--border)]">
              <CheckCircle className="h-8 w-8 text-[var(--teal)] mb-3" />
              <h3 className="font-semibold text-[var(--text)] mb-2">Track Your Progress</h3>
              <p className="text-sm text-[var(--text-muted)]">
                See skill levels improve over time with detailed progress tracking across every topic.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-4">
            Ready to start practising {data.label}?
          </h2>
          <p className="text-[var(--text-muted)] mb-8 max-w-lg mx-auto">
            Join thousands of families using Altius to prepare for the 11+ exam. Start your 7-day free trial today.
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
