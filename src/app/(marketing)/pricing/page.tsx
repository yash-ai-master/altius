"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Check, ArrowRight,
  ChevronDown,
} from "lucide-react";
import { Footer } from "@/components/layout/footer";

const features = [
  "2,000+ practice questions across all subjects",
  "Maths, English, Verbal & Non-Verbal Reasoning",
  "Timed practice tests & mock exams",
  "AI tutor for personalised explanations",
  "Detailed results & analytics",
  "Learning journey with teaching content",
  "Avatar shop & achievements",
];

const faqs = [
  {
    q: "What age group is this for?",
    a: "Altius covers Year 3–6 content for the 11+ exam, as well as KS2 SATs. Toggle between modes in your dashboard settings.",
  },
  {
    q: "What subjects do you cover?",
    a: "Maths, English, Verbal Reasoning, and Non-Verbal Reasoning — the four pillars of the 11+ exam. Each has multiple subtopics with teaching content and practice questions.",
  },
  {
    q: "Is it really free?",
    a: "Yes. All features are available at no cost. No card required, no trial period, no hidden limits.",
  },
  {
    q: "Do I need to create an account?",
    a: "Yes — a free account lets us track your child's progress and personalise their learning journey.",
  },
];

export default function PricingPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  function applyPromo() {
    setPromoError("");
    if (promoCode.trim().toUpperCase() === "TESTALTIUS10") {
      setPromoApplied(true);
    } else {
      setPromoError("Invalid promo code");
      setPromoApplied(false);
    }
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[var(--text)] leading-tight">
            Everything included. No charge.
          </h1>
          <p className="mt-3 text-[var(--text-muted)] max-w-lg">
            Full access to every feature — practice questions, mock exams, AI tutor, analytics. No card needed.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="pb-16 bg-white">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8">
            <div className="mb-6">
              <span className="text-3xl font-bold font-heading text-[var(--text)]">£0</span>
              <span className="text-sm ml-1 text-[var(--text-muted)]">forever</span>
            </div>

            <button
              onClick={() => router.push(session ? "/dashboard" : "/register")}
              className="w-full py-2.5 px-4 rounded-lg font-medium text-sm bg-[var(--navy)] text-white hover:bg-[var(--navy-light)] transition-colors cursor-pointer flex items-center justify-center gap-2 mb-6"
            >
              {session ? "Go to Dashboard" : "Get Started"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <ul className="space-y-2.5">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-emerald-500" />
                  <span className="text-[var(--text-muted)]">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Promo code */}
          <div className="mt-8 max-w-sm mx-auto">
            <p className="text-sm text-[var(--text-muted)] text-center mb-2">Have a promo code?</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => { setPromoCode(e.target.value); setPromoError(""); setPromoApplied(false); }}
                placeholder="Enter code"
                className="flex-1 px-3 py-2 rounded-lg border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--teal)] focus:border-transparent uppercase tracking-wider"
              />
              <button
                onClick={applyPromo}
                disabled={!promoCode.trim()}
                className="px-4 py-2 rounded-lg bg-[var(--navy)] text-white text-sm font-medium hover:bg-[var(--navy-light)] disabled:opacity-40 cursor-pointer transition-colors"
              >
                Apply
              </button>
            </div>
            {promoApplied && (
              <p className="mt-2 text-sm text-emerald-600 text-center flex items-center justify-center gap-1.5">
                <Check className="h-4 w-4" /> Code applied!
              </p>
            )}
            {promoError && (
              <p className="mt-2 text-sm text-red-500 text-center">{promoError}</p>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-heading text-xl font-bold text-[var(--text)] mb-6">
            Questions
          </h2>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-lg border border-[var(--border)] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-left cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-[var(--text)] text-sm pr-4">{faq.q}</span>
                  <ChevronDown className={`h-4 w-4 text-[var(--text-muted)] shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-3.5 text-sm text-[var(--text-muted)] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="py-14 bg-white text-center">
        <div className="mx-auto max-w-lg px-4">
          <p className="text-[var(--text-muted)] mb-4">
            Ready to start? Create a free account and begin practising today.
          </p>
          <button
            onClick={() => router.push(session ? "/dashboard" : "/register")}
            className="inline-flex items-center gap-2 bg-[var(--navy)] text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-[var(--navy-light)] transition-colors cursor-pointer"
          >
            Get started <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
