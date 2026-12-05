import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Lightbulb, AlertTriangle, CheckCircle, ChevronRight, GraduationCap, Target } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { getAllTopicPaths, getTopicSeo } from "@/lib/seo-data";
import { TOPIC_TEACHING } from "@/lib/topic-teaching";

export function generateStaticParams() {
  return getAllTopicPaths();
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string; topic: string }> }): Promise<Metadata> {
  const { subject: subjectSlug, topic: topicSlug } = await params;
  const data = getTopicSeo(subjectSlug, topicSlug);
  if (!data) return { title: "Not Found | Altius" };

  const { subject, topic } = data;
  return {
    title: `${topic.label} — Step-by-Step Techniques & Worked Examples | Altius`,
    description: `Learn ${topic.label.toLowerCase()} with clear techniques, step-by-step worked examples, and exam tips. ${topic.description}`,
    openGraph: {
      title: `${topic.label} — 11+ ${subject.label} Techniques & Examples | Altius`,
      description: `Learn ${topic.label.toLowerCase()} with structured techniques, worked examples, and practice papers for the 11+ exam.`,
      type: "website",
      siteName: "Altius",
    },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ subject: string; topic: string }> }) {
  const { subject: subjectSlug, topic: topicSlug } = await params;
  const data = getTopicSeo(subjectSlug, topicSlug);

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <h1 className="text-2xl font-bold">Topic not found</h1>
        <Link href="/learn" className="mt-4 text-[var(--teal-dark)] underline">Browse all subjects</Link>
      </div>
    );
  }

  const { subject, topic } = data;
  const teaching = TOPIC_TEACHING[subjectSlug]?.[topicSlug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `11+ ${subject.label} — ${topic.label}`,
    description: teaching?.introduction || topic.longDescription,
    provider: { "@type": "Organization", name: "Altius", url: "https://altius.co.uk" },
    courseMode: "online",
    educationalLevel: "Primary (Year 5-6)",
    teaches: topic.keySkills.join(", "),
    hasPart: {
      "@type": "Quiz",
      name: `${topic.label} Practice Papers`,
      description: `12 practice papers with 10 questions each for ${topic.label}`,
      numberOfQuestions: 120,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What ${topic.label.toLowerCase()} skills are tested in the 11+?`,
        acceptedAnswer: { "@type": "Answer", text: topic.keySkills.join(". ") + "." },
      },
      {
        "@type": "Question",
        name: `How can I improve my child's ${topic.label.toLowerCase()} for the 11+?`,
        acceptedAnswer: { "@type": "Answer", text: (teaching?.examTips || topic.examTips).join(" ") },
      },
    ],
  };

  return (
    <div className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="bg-[var(--navy)] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/50 mb-6 flex items-center gap-1 flex-wrap">
            <Link href="/" className="hover:text-white/80">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/learn" className="hover:text-white/80">Learn</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/learn/${subjectSlug}`} className="hover:text-white/80">{subject.label}</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white/80">{topic.label}</span>
          </nav>
          <p className="text-sm font-medium text-[var(--teal)] mb-2">{subject.label}</p>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold">{topic.label}</h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl leading-relaxed">
            {teaching?.introduction || topic.longDescription}
          </p>

          {teaching && (
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm text-white/80">
                <BookOpen className="h-4 w-4" /> {teaching.techniques.length} techniques
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm text-white/80">
                <Target className="h-4 w-4" /> {teaching.techniques.length + teaching.workedExamples.length} worked examples
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm text-white/80">
                <GraduationCap className="h-4 w-4" /> 12 practice papers
              </span>
            </div>
          )}
        </div>
      </section>

      {/* On This Page */}
      {teaching && (
        <section className="bg-[var(--surface)] border-b border-[var(--border)] py-4">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] overflow-x-auto">
              <span className="font-medium text-[var(--text)] shrink-0">On this page:</span>
              <a href="#what-you-will-learn" className="hover:text-[var(--teal-dark)] shrink-0">What you&apos;ll learn</a>
              <span className="text-[var(--border)]">·</span>
              <a href="#techniques" className="hover:text-[var(--teal-dark)] shrink-0">Techniques</a>
              <span className="text-[var(--border)]">·</span>
              <a href="#worked-examples" className="hover:text-[var(--teal-dark)] shrink-0">Worked examples</a>
              <span className="text-[var(--border)]">·</span>
              <a href="#common-mistakes" className="hover:text-[var(--teal-dark)] shrink-0">Common mistakes</a>
              <span className="text-[var(--border)]">·</span>
              <a href="#exam-tips" className="hover:text-[var(--teal-dark)] shrink-0">Exam tips</a>
            </div>
          </div>
        </section>
      )}

      {teaching ? (
        <>
          {/* What You Will Learn */}
          <section id="what-you-will-learn" className="py-12 bg-white">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-6">
                What You&apos;ll Learn
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {teaching.whatYouWillLearn.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-lg border border-[var(--border)] p-4">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-[var(--text)] text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Techniques */}
          <section id="techniques" className="py-12 bg-[var(--surface)]">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-2">
                Techniques & Methods
              </h2>
              <p className="text-[var(--text-muted)] mb-8">
                Master these step-by-step techniques and you&apos;ll be able to tackle any {topic.label.toLowerCase()} question in the exam.
              </p>

              <div className="space-y-8">
                {teaching.techniques.map((technique, ti) => (
                  <div key={ti} className="bg-white rounded-xl border border-[var(--border)] overflow-hidden">
                    <div className="px-6 py-4 bg-[var(--navy)] text-white">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
                          {ti + 1}
                        </span>
                        <h3 className="font-heading text-lg font-bold">{technique.name}</h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-[var(--text)] leading-relaxed mb-5">{technique.description}</p>

                      <div className="mb-6">
                        <h4 className="text-sm font-bold text-[var(--text)] uppercase tracking-wide mb-3">Step-by-Step Method</h4>
                        <ol className="space-y-2">
                          {technique.steps.map((step, si) => (
                            <li key={si} className="flex items-start gap-3">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--teal)]/10 text-[var(--teal-dark)] text-xs font-bold mt-0.5">
                                {si + 1}
                              </span>
                              <span className="text-[var(--text)] text-sm leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="rounded-lg bg-amber-50 border border-amber-200 p-5">
                        <div className="flex items-center gap-2 mb-3">
                          <Lightbulb className="h-5 w-5 text-amber-600" />
                          <span className="text-sm font-bold text-amber-800">Worked Example</span>
                        </div>
                        <p className="font-medium text-[var(--text)] mb-3">{technique.example.question}</p>
                        <div className="space-y-1.5 mb-3">
                          {technique.example.working.map((line, wi) => (
                            <div key={wi} className="flex items-start gap-2">
                              <ChevronRight className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                              <span className="text-sm text-[var(--text)]">{line}</span>
                            </div>
                          ))}
                        </div>
                        <div className="pt-3 border-t border-amber-200">
                          <p className="font-bold text-emerald-700 text-sm">{technique.example.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* More Worked Examples */}
          {teaching.workedExamples.length > 0 && (
            <section id="worked-examples" className="py-12 bg-white">
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-2">
                  More Worked Examples
                </h2>
                <p className="text-[var(--text-muted)] mb-8">
                  Try these exam-style questions. Work through each one step by step before revealing the answer.
                </p>

                <div className="space-y-6">
                  {teaching.workedExamples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-[var(--border)] overflow-hidden">
                      <div className="p-5 border-b border-[var(--border)] bg-[var(--surface)]">
                        <div className="flex items-start gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-white text-xs font-bold mt-0.5">
                            Q{i + 1}
                          </span>
                          <p className="font-medium text-[var(--text)]">{ex.question}</p>
                        </div>
                      </div>
                      <div className="p-5">
                        <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wide mb-3">Solution</h4>
                        <div className="space-y-2 mb-4">
                          {ex.steps.map((step, si) => (
                            <div key={si} className="flex items-start gap-3">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--teal)]/10 text-[var(--teal-dark)] text-xs font-bold mt-0.5">
                                {si + 1}
                              </span>
                              <span className="text-sm text-[var(--text)]">{step}</span>
                            </div>
                          ))}
                        </div>
                        <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3">
                          <p className="font-bold text-emerald-700 text-sm flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" />
                            {ex.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Common Mistakes */}
          <section id="common-mistakes" className="py-12 bg-[var(--surface)]">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-2">
                Common Mistakes to Avoid
              </h2>
              <p className="text-[var(--text-muted)] mb-8">
                These are the errors students make most often. Learn to spot them and you&apos;ll avoid losing easy marks.
              </p>

              <div className="space-y-4">
                {teaching.commonMistakes.map((item, i) => (
                  <div key={i} className="bg-white rounded-xl border border-[var(--border)] overflow-hidden">
                    <div className="grid sm:grid-cols-2">
                      <div className="p-5 border-b sm:border-b-0 sm:border-r border-[var(--border)]">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <span className="text-xs font-bold text-red-600 uppercase tracking-wide">Common mistake</span>
                        </div>
                        <p className="text-sm text-[var(--text)]">{item.mistake}</p>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">Instead, do this</span>
                        </div>
                        <p className="text-sm text-[var(--text)]">{item.correction}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Exam Tips */}
          <section id="exam-tips" className="py-12 bg-white">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-6">
                Exam Tips
              </h2>
              <div className="space-y-3">
                {teaching.examTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--navy)] text-sm font-bold">
                      {i + 1}
                    </span>
                    <p className="text-[var(--text)] leading-relaxed pt-1">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA — Start Practising */}
          <section className="py-16 bg-[var(--navy)]">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
              <GraduationCap className="h-10 w-10 text-[var(--teal)] mx-auto mb-4" />
              <h2 className="font-heading text-2xl font-bold text-white mb-3">
                Ready to Put This Into Practice?
              </h2>
              <p className="text-white/60 mb-8 max-w-lg mx-auto">
                {teaching.practicePrompt}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-[var(--teal)] text-[var(--navy)] font-semibold hover:bg-[var(--teal)]/90 transition-colors"
                >
                  Start Practising Free <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/learn/${subjectSlug}`}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors"
                >
                  More {subject.label} Topics
                </Link>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Fallback for topics without teaching content */}
          <section className="py-16 bg-white">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-6">Key Skills Covered</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {topic.keySkills.map(skill => (
                  <div key={skill} className="flex items-start gap-3 rounded-lg border border-[var(--border)] p-4">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-[var(--text)]">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-[var(--surface)]">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-6">Exam Tips</h2>
              <div className="space-y-4">
                {topic.examTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-4 rounded-lg border border-[var(--border)] p-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-white text-sm font-bold">{i + 1}</span>
                    <p className="text-[var(--text)] leading-relaxed pt-1">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-white">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-4">Ready to practise {topic.label.toLowerCase()}?</h2>
              <p className="text-[var(--text-muted)] mb-8 max-w-lg mx-auto">12 practice papers with 10 questions each, plus instant feedback.</p>
              <Link href="/register" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-[var(--navy)] text-white font-semibold hover:bg-[var(--navy)]/90 transition-colors">
                Start Free Trial <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  );
}
