"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";

const words = [
  { word: "Abundant", type: "adjective", meaning: "Existing in large quantities; more than enough.", example: "The garden had an abundant supply of fresh vegetables." },
  { word: "Benevolent", type: "adjective", meaning: "Well-meaning and kindly.", example: "The benevolent teacher stayed late to help her students." },
  { word: "Concise", type: "adjective", meaning: "Giving a lot of information clearly in a few words.", example: "His concise summary covered all the key points." },
  { word: "Diligent", type: "adjective", meaning: "Having or showing care in one's work or duties.", example: "The diligent student checked her work twice before handing it in." },
  { word: "Eloquent", type: "adjective", meaning: "Fluent or persuasive in speaking or writing.", example: "She gave an eloquent speech at the school assembly." },
  { word: "Flourish", type: "verb", meaning: "To grow or develop in a healthy way.", example: "The plants began to flourish after the rain." },
  { word: "Gratitude", type: "noun", meaning: "The quality of being thankful.", example: "He expressed his gratitude with a handwritten letter." },
  { word: "Hesitant", type: "adjective", meaning: "Slow to act or speak through lack of confidence.", example: "She was hesitant to raise her hand in class." },
  { word: "Impartial", type: "adjective", meaning: "Treating all people and sides equally; fair.", example: "A good judge must be impartial." },
  { word: "Jubilant", type: "adjective", meaning: "Feeling or expressing great happiness.", example: "The team were jubilant after winning the final." },
  { word: "Keen", type: "adjective", meaning: "Eager or enthusiastic.", example: "She was keen to start her new project." },
  { word: "Luminous", type: "adjective", meaning: "Giving off light; bright or shining.", example: "The luminous moon lit up the night sky." },
  { word: "Meticulous", type: "adjective", meaning: "Showing great attention to detail.", example: "His meticulous planning ensured the event ran smoothly." },
  { word: "Negligent", type: "adjective", meaning: "Failing to take proper care over something.", example: "The negligent driver caused the accident." },
  { word: "Obscure", type: "adjective", meaning: "Not well known; hard to understand.", example: "The meaning of the poem was obscure." },
  { word: "Persevere", type: "verb", meaning: "To continue trying despite difficulty.", example: "She persevered with her revision even when it was hard." },
  { word: "Quaint", type: "adjective", meaning: "Attractively unusual or old-fashioned.", example: "They visited a quaint village in the countryside." },
  { word: "Resilient", type: "adjective", meaning: "Able to recover quickly from difficulties.", example: "Children are often more resilient than adults expect." },
  { word: "Scrutinise", type: "verb", meaning: "To examine or inspect closely and thoroughly.", example: "The teacher scrutinised every answer on the test." },
  { word: "Tenacious", type: "adjective", meaning: "Holding firmly to something; persistent.", example: "Her tenacious attitude helped her overcome every obstacle." },
  { word: "Unanimous", type: "adjective", meaning: "Fully in agreement.", example: "The decision was unanimous — everyone voted yes." },
  { word: "Vivid", type: "adjective", meaning: "Producing powerful feelings or strong, clear images in the mind.", example: "She gave a vivid description of the sunset." },
  { word: "Wary", type: "adjective", meaning: "Feeling or showing caution about possible dangers.", example: "He was wary of the slippery path." },
  { word: "Yearn", type: "verb", meaning: "To have an intense feeling of longing for something.", example: "She yearned for the summer holidays." },
  { word: "Zealous", type: "adjective", meaning: "Having great energy or enthusiasm for a cause.", example: "The zealous volunteers cleaned the entire park." },
  { word: "Candid", type: "adjective", meaning: "Truthful and straightforward; frank.", example: "He gave a candid account of what happened." },
  { word: "Diminish", type: "verb", meaning: "To make or become less.", example: "The noise began to diminish as the crowd left." },
  { word: "Exquisite", type: "adjective", meaning: "Extremely beautiful and delicate.", example: "The exquisite painting hung in the gallery." },
  { word: "Frugal", type: "adjective", meaning: "Sparing or economical with money or food.", example: "Her frugal habits meant she always had savings." },
  { word: "Hostile", type: "adjective", meaning: "Unfriendly; showing opposition.", example: "The hostile weather made the journey dangerous." },
  { word: "Immense", type: "adjective", meaning: "Extremely large or great.", example: "The immense mountain towered above the valley." },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function VocabularyPage() {
  const [deck, setDeck] = useState<typeof words | null>(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [knownCount, setKnownCount] = useState(0);

  useEffect(() => {
    setDeck(shuffle(words));
  }, []);

  const total = deck ? deck.length : words.length;

  if (!deck) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-[var(--teal)]" />
      </div>
    );
  }

  function next() {
    setRevealed(false);
    if (index < total - 1) {
      setIndex(index + 1);
    }
  }

  function prev() {
    setRevealed(false);
    if (index > 0) {
      setIndex(index - 1);
    }
  }

  function markKnown() {
    setKnownCount((c) => c + 1);
    next();
  }

  function restart() {
    setDeck(shuffle(words));
    setIndex(0);
    setRevealed(false);
    setKnownCount(0);
  }

  const card = deck[index];
  const finished = index >= total;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[var(--text)]">Vocabulary</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Tap the card to reveal the meaning</p>
        </div>
        <Link
          href="/dashboard"
          className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
        >
          Back to Dashboard
        </Link>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-[var(--border)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--teal)] rounded-full transition-all duration-300"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
        <span className="text-sm font-medium text-[var(--text-muted)] shrink-0">
          {Math.min(index + 1, total)}/{total}
        </span>
      </div>

      {finished ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">&#127881;</p>
          <h2 className="font-heading text-xl font-bold text-[var(--text)] mb-2">All done!</h2>
          <p className="text-[var(--text-muted)] mb-1">
            You marked {knownCount} of {total} words as known.
          </p>
          <button
            onClick={restart}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--navy)] text-white text-sm font-medium hover:bg-[var(--navy-light)] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" /> Shuffle &amp; restart
          </button>
        </div>
      ) : (
        <>
          {/* Flashcard */}
          <button
            onClick={() => setRevealed(!revealed)}
            className="w-full text-left cursor-pointer focus:outline-none"
          >
            <div className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
              revealed
                ? "bg-white border-[var(--teal)] shadow-lg"
                : "bg-[var(--navy)] border-[var(--navy)] shadow-md"
            }`}>
              {/* Front: word only */}
              <div className={`px-6 py-8 sm:px-8 sm:py-10 ${revealed ? "" : "text-center"}`}>
                {!revealed ? (
                  <>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40 mb-3">Tap to reveal</p>
                    <p className="font-heading text-3xl sm:text-4xl font-bold text-white">{card.word}</p>
                    <p className="text-sm text-white/50 italic mt-2">{card.type}</p>
                  </>
                ) : (
                  <>
                    <div className="flex items-baseline gap-3 mb-1">
                      <p className="font-heading text-2xl font-bold text-[var(--text)]">{card.word}</p>
                      <span className="text-xs text-[var(--text-muted)] italic">{card.type}</span>
                    </div>
                    <p className="text-[var(--text)] mt-3 leading-relaxed">{card.meaning}</p>
                    <p className="text-sm text-[var(--text-muted)] mt-4 italic leading-relaxed border-l-2 border-[var(--teal)] pl-3">
                      &ldquo;{card.example}&rdquo;
                    </p>
                  </>
                )}
              </div>
            </div>
          </button>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={prev}
              disabled={index === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-white border border-[var(--border)] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>

            <button
              onClick={() => setRevealed(!revealed)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {revealed ? "Hide" : "Reveal"}
            </button>

            {revealed ? (
              <div className="flex gap-2">
                <button
                  onClick={next}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors cursor-pointer"
                >
                  Still learning
                </button>
                <button
                  onClick={markKnown}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
                >
                  I know this
                </button>
              </div>
            ) : (
              <button
                onClick={next}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-[var(--navy)] text-white hover:bg-[var(--navy-light)] transition-colors cursor-pointer"
              >
                Skip <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
