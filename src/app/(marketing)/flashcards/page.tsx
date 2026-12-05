"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, RotateCcw, Check, X, Eye, Trophy, BookOpen } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { FLASHCARD_WORDS, type FlashcardWord } from "@/lib/flashcard-words";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = "playing" | "done";

export default function FlashcardsPage() {
  const [deck, setDeck] = useState<FlashcardWord[]>(() => shuffle(FLASHCARD_WORDS));
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState<FlashcardWord[]>([]);
  const [reviseList, setReviseList] = useState<FlashcardWord[]>([]);
  const [phase, setPhase] = useState<Phase>("playing");
  const [isReviseRound, setIsReviseRound] = useState(false);

  const card = deck[current] as FlashcardWord | undefined;
  const total = deck.length;
  const progressPct = total > 0 ? Math.round((current / total) * 100) : 0;

  const handleReveal = useCallback(() => setRevealed(true), []);

  const handleGotIt = useCallback(() => {
    if (!card) return;
    setCorrect(prev => [...prev, card]);
    const next = current + 1;
    if (next >= total) {
      setPhase("done");
    } else {
      setCurrent(next);
      setRevealed(false);
    }
  }, [card, current, total]);

  const handleRevise = useCallback(() => {
    if (!card) return;
    setReviseList(prev => [...prev, card]);
    const next = current + 1;
    if (next >= total) {
      setPhase("done");
    } else {
      setCurrent(next);
      setRevealed(false);
    }
  }, [card, current, total]);

  const handleRestart = useCallback(() => {
    setDeck(shuffle(FLASHCARD_WORDS));
    setCurrent(0);
    setRevealed(false);
    setCorrect([]);
    setReviseList([]);
    setPhase("playing");
    setIsReviseRound(false);
  }, []);

  const handleReviseRound = useCallback(() => {
    setDeck(shuffle(reviseList));
    setCurrent(0);
    setRevealed(false);
    setCorrect([]);
    setReviseList([]);
    setPhase("playing");
    setIsReviseRound(true);
  }, [reviseList]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="bg-[var(--navy)] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/50 mb-6 flex items-center gap-1 flex-wrap">
            <Link href="/" className="hover:text-white/80">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/learn" className="hover:text-white/80">Learn</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/learn/english/vocabulary" className="hover:text-white/80">Vocabulary</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white/80">Flashcards</span>
          </nav>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold">Vocabulary Flashcards</h1>
          <p className="mt-3 text-white/60 max-w-xl">
            Test yourself on 40 key 11+ vocabulary words. Tap the card to reveal the meaning, synonyms and antonyms — then mark whether you got it right.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="flex-1 py-10 bg-[var(--surface)]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Progress bar + score */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-emerald-600" />
                <span className="font-semibold text-emerald-700">{correct.length}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <X className="h-4 w-4 text-red-500" />
                <span className="font-semibold text-red-600">{reviseList.length}</span>
              </div>
            </div>
            <span className="text-sm text-[var(--text-muted)]">
              {phase === "done" ? total : current + 1} / {total}
              {isReviseRound && <span className="ml-2 text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">Revision</span>}
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-[var(--teal)] rounded-full transition-all duration-300"
              style={{ width: `${phase === "done" ? 100 : progressPct}%` }}
            />
          </div>

          {phase === "playing" && card && (
            <div className="rounded-2xl border border-[var(--border)] bg-white overflow-hidden shadow-sm">
              {/* Word header */}
              <div className="bg-[var(--navy)] text-white px-6 py-5 flex items-center justify-between">
                <div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold">{card.word}</h2>
                  <span className="text-sm text-white/50 mt-1 block">{card.pos}</span>
                </div>
                <span className="text-sm text-white/40 font-mono">
                  {current + 1}/{total}
                </span>
              </div>

              {/* Answer area */}
              {!revealed ? (
                <div className="p-6 sm:p-8">
                  <p className="text-center text-[var(--text-muted)] mb-6 text-sm">
                    Think of the meaning, synonyms and antonyms — then tap to reveal.
                  </p>
                  <button
                    onClick={handleReveal}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border-2 border-dashed border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--teal)] hover:text-[var(--teal-dark)] hover:bg-[var(--teal)]/5 transition-all cursor-pointer"
                  >
                    <Eye className="h-5 w-5" />
                    <span className="font-semibold">Tap to reveal answer</span>
                  </button>
                </div>
              ) : (
                <div className="p-6 sm:p-8">
                  {/* Meaning */}
                  <div className="mb-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Meaning</span>
                    <p className="mt-1.5 text-lg text-[var(--text)] leading-relaxed">{card.meaning}</p>
                  </div>

                  {/* Synonyms */}
                  <div className="mb-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Synonyms</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {card.synonyms.filter(Boolean).map(s => (
                        <span key={s} className="px-3 py-1.5 rounded-full text-sm font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Antonyms */}
                  <div className="mb-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Antonyms</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {card.antonyms.filter(Boolean).map(a => (
                        <span key={a} className="px-3 py-1.5 rounded-full text-sm font-medium bg-red-50 text-red-800 border border-red-200">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Correct / Revise buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleRevise}
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-red-50 text-red-700 font-semibold hover:bg-red-100 transition-colors cursor-pointer border border-red-200"
                    >
                      <X className="h-5 w-5" />
                      Revise later
                    </button>
                    <button
                      onClick={handleGotIt}
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-50 text-emerald-700 font-semibold hover:bg-emerald-100 transition-colors cursor-pointer border border-emerald-200"
                    >
                      <Check className="h-5 w-5" />
                      Got it
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {phase === "done" && (
            <div className="rounded-2xl border border-[var(--border)] bg-white overflow-hidden shadow-sm">
              <div className="p-8 sm:p-10 text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 mb-5">
                  <Trophy className="h-8 w-8 text-emerald-600" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-[var(--text)] mb-2">
                  {reviseList.length === 0 ? "All correct!" : "Round complete!"}
                </h2>
                <p className="text-[var(--text-muted)] mb-8 max-w-md mx-auto">
                  {reviseList.length === 0
                    ? `You got all ${total} words right. Excellent work!`
                    : `You got ${correct.length} out of ${total} correct. ${reviseList.length} word${reviseList.length === 1 ? " needs" : "s need"} revision.`}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                  {reviseList.length > 0 && (
                    <button
                      onClick={handleReviseRound}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--navy)] text-white font-semibold hover:bg-[var(--navy)]/90 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Revise {reviseList.length} word{reviseList.length === 1 ? "" : "s"}
                    </button>
                  )}
                  <button
                    onClick={handleRestart}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--text)] font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Start over with all words
                  </button>
                </div>

                {/* Revise word list */}
                {reviseList.length > 0 && (
                  <div className="text-left border-t border-[var(--border)] pt-6">
                    <h3 className="font-semibold text-[var(--text)] mb-4 flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-[var(--teal)]" />
                      Words to revise
                    </h3>
                    <div className="space-y-2">
                      {reviseList.map(w => (
                        <div key={w.word} className="flex items-center justify-between p-3 rounded-lg bg-[var(--surface)]">
                          <span className="font-semibold text-[var(--text)] text-sm">{w.word}</span>
                          <span className="text-xs text-[var(--text-muted)]">{w.meaning.slice(0, 50)}…</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-xl font-bold text-[var(--text)] mb-3">
            Want more vocabulary practice?
          </h2>
          <p className="text-[var(--text-muted)] mb-6 text-sm max-w-md mx-auto">
            Sign up for free access to 12 vocabulary practice papers with instant feedback and detailed explanations.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--navy)] text-white font-semibold hover:bg-[var(--navy)]/90 transition-colors"
          >
            Start Free Trial <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
