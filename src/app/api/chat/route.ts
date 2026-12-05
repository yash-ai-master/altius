import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { LESSON_CONTENT } from "@/lib/lesson-content";

const TOPIC_KEYWORDS: Record<string, string[]> = {
  "Number Foundations": ["addition", "subtraction", "multiply", "divide", "arithmetic", "bodmas", "add", "subtract", "times", "number", "operation", "calculate", "plus", "minus", "sum", "total", "product"],
  "Speed Arithmetic": ["mental maths", "quick maths", "speed", "fast calculation", "times table", "multiplication table", "head maths", "mental arithmetic"],
  "Number Challenge": ["number challenge", "place value", "rounding", "round up", "round down", "estimate"],
  "Fractions Mastery": ["fraction", "numerator", "denominator", "half", "quarter", "third", "improper", "mixed number", "simplify fraction", "split equally", "equal part", "sharing equally", "divide equally", "part of", "piece of", "portion"],
  "Decimals & Percentages": ["decimal", "percent", "percentage", "decimal point", "convert", "decimal place", "hundredths", "tenths"],
  "Shapes & Space": ["shape", "2d", "3d", "polygon", "triangle", "rectangle", "pentagon", "hexagon", "circle", "square", "cube", "cylinder", "sphere", "prism", "area", "perimeter", "volume"],
  "Angles & Symmetry": ["angle", "symmetry", "acute", "obtuse", "right angle", "reflex", "parallel", "perpendicular", "line of symmetry", "degree", "protractor", "turn"],
  "Problem Solving": ["word problem", "problem solving", "story sum", "multi-step", "real life maths", "worded question"],
  "Multi-Step Problems": ["multi-step", "two step", "complex problem", "multiple step"],
  "Mixed Maths Review": ["maths review", "maths revision", "revise maths", "maths practice"],
  "Spelling Champion": ["spelling", "spell", "prefix", "suffix", "silent letter", "double letter", "how to spell", "misspell"],
  "Tricky Spellings": ["tricky spelling", "ie", "ei", "ough", "difficult spell", "hard to spell", "confusing spelling"],
  "Word Power": ["vocabulary", "synonym", "antonym", "word meaning", "definition", "homophone", "vocab", "word definition", "meaning of", "what does mean"],
  "Advanced Vocabulary": ["advanced vocab", "word root", "etymology", "latin root", "greek root"],
  "Word Relationships": ["word relationship", "analogy", "word pair", "connection", "related words"],
  "Grammar Essentials": ["grammar", "noun", "verb", "adjective", "adverb", "tense", "clause", "sentence", "past tense", "present tense", "future tense", "subject", "object", "preposition", "conjunction", "pronoun", "determiner", "article"],
  "Punctuation Perfect": ["punctuation", "comma", "apostrophe", "semicolon", "colon", "full stop", "speech mark", "quotation mark", "exclamation mark", "question mark", "bracket", "dash", "hyphen"],
  "Grammar Challenge": ["grammar test", "grammar practice", "grammar quiz"],
  "Comprehension Skills": ["comprehension", "reading", "passage", "infer", "inference", "main idea", "author", "understand text", "reading comprehension", "read and answer"],
  "English Review": ["english review", "english revision", "revise english", "english practice"],
  "Pattern Spotter": ["pattern", "odd one out", "verbal reasoning", "vr", "find the pattern", "spot the pattern", "what comes next"],
  "Advanced Patterns": ["advanced pattern", "letter pattern", "word pattern", "letter sequence"],
  "Code Cracking": ["code", "letter code", "number code", "encode", "decode", "crack the code", "cipher", "coded word"],
  "VR Challenge": ["vr challenge", "verbal reasoning test", "vr test", "verbal test"],
  "VR Mastery": ["vr mastery", "verbal reasoning practice", "vr practice"],
  "Making Connections": ["analogy", "connection", "word link", "relate", "is to", "as to"],
  "Shape Sequences": ["sequence", "nvr", "non-verbal", "shape sequence", "next in series", "what comes next shape", "continue the pattern"],
  "Spatial Reasoning": ["spatial", "reflection", "rotation", "mirror", "fold", "cube net", "paper fold", "flip", "rotate", "3d view"],
  "Shape Challenge": ["shape challenge", "nvr test", "shape test"],
  "NVR Exam Practice": ["nvr practice", "nvr exam", "non-verbal test", "non verbal practice"],
};

const INTENT_PHRASES: Record<string, RegExp> = {
  help: /(?:help(?:\s+me)?(?:\s+(?:with|in|on|about|understand|learn))?|(?:i(?:'m|\s+am)\s+)?(?:struggling|stuck|confused|lost|unsure|having\s+(?:trouble|difficulty|problems?))(?:\s+(?:with|in|on|about))?|(?:can(?:'t|\s+not)\s+(?:understand|get|do|figure\s+out|work\s+out|grasp|solve))|(?:don(?:'t|t)\s+(?:understand|get|know))|(?:teach|explain|show|walk\s+me\s+through|break\s+down)(?:\s+(?:me|to\s+me))?|(?:what\s+(?:is|are|does)\s+)|(?:how\s+(?:do|does|to|can)\s+))/i,
};

function normalizeMessage(msg: string): string {
  let normalized = msg.toLowerCase().trim();
  normalized = normalized.replace(/[?!.,;:]+$/g, "");
  normalized = normalized.replace(/\b(please|pls|plz|thanks|thank\s+you|cheers|ta)\b/gi, "");
  normalized = normalized.replace(/\b(can you|could you|would you|will you|i need|i want)\b/gi, "");
  normalized = normalized.replace(/\b(a bit|a little|really|very|quite|so|too|just|actually|basically)\b/gi, "");
  normalized = normalized.replace(/\s{2,}/g, " ").trim();
  return normalized;
}

function findRelevantContent(message: string) {
  const normalized = normalizeMessage(message);
  const lower = message.toLowerCase();

  let bestMatch = "";
  let bestScore = 0;

  for (const [key, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (normalized.includes(kw) || lower.includes(kw)) score += kw.length + 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = key;
    }
  }

  if (bestMatch && bestScore > 0 && LESSON_CONTENT[bestMatch]) {
    return LESSON_CONTENT[bestMatch];
  }

  for (const content of Object.values(LESSON_CONTENT)) {
    for (const concept of content.keyConcepts) {
      const conceptLower = concept.toLowerCase();
      const words = normalized.split(/\s+/).filter(w => w.length > 3);
      if (words.some(word => conceptLower.includes(word))) {
        return content;
      }
    }
  }

  return null;
}

function generateResponse(message: string): string {
  const lower = message.toLowerCase().trim();
  const normalized = normalizeMessage(message);

  if (lower.match(/^(hi|hello|hey|hiya|yo)\b/) && !INTENT_PHRASES.help.test(lower)) {
    return "Hello! I'm your Altius study helper. Ask me anything about Maths, English, Verbal Reasoning, or Non-Verbal Reasoning. For example, try asking \"What is BODMAS?\" or \"How do fractions work?\"";
  }

  if (lower.match(/^(help|what can you do|how do you work)$/) && !findRelevantContent(message)) {
    return "I can help you understand 11+ and SATs topics! Try asking me about:\n\n• **Maths** — fractions, decimals, algebra, geometry, ratios\n• **English** — grammar, spelling rules, vocabulary, comprehension\n• **Verbal Reasoning** — codes, patterns, analogies\n• **Non-Verbal Reasoning** — shapes, reflections, sequences\n\nJust type your question and I'll explain it!";
  }

  const content = findRelevantContent(message);

  if (content) {
    const isStruggling = /struggling|stuck|confused|lost|can'?t\s+(understand|get|do|figure)|don'?t\s+(understand|get)/i.test(lower);
    let response = "";

    if (isStruggling) {
      response += "No worries — let's work through this together!\n\n";
    }

    if (content.keyConcepts.length > 0) {
      response += "Here's what you need to know:\n\n";
      content.keyConcepts.forEach(c => {
        response += `• ${c}\n`;
      });
    }

    if (content.workedExamples.length > 0) {
      const ex = content.workedExamples[0];
      response += `\n**Worked Example:** ${ex.question}\n`;
      ex.steps.forEach((step, i) => {
        response += `${i + 1}. ${step}\n`;
      });
      response += `**Answer:** ${ex.answer}\n`;
    }

    if (content.tips.length > 0) {
      response += "\n**Top tip:** " + content.tips[0];
    }

    return response;
  }

  if (normalized.match(/exam|test|prepare|revision|study|revise|ready|prepared|worried about exam|nervous/)) {
    return "Great question about exam prep! Here are my top tips:\n\n1. **Practice daily** — even 20 minutes makes a difference\n2. **Focus on weak areas** — check your Learning Journey for personalised lessons\n3. **Time yourself** — the real exam is timed, so practise under pressure\n4. **Review mistakes** — understanding why you got something wrong is more valuable than getting it right\n\nWant help with a specific topic? Just ask!";
  }

  if (normalized.match(/score|mark|grade|pass|how many|what score|cut off|cutoff/)) {
    return "For the 11+, most grammar schools look for scores in the **top 15-20%**. That usually means getting around **80%+** on the exam.\n\nThe best way to improve your score is to:\n• Practise your weak areas (check the AI Tutor page)\n• Do timed mock exams to build speed\n• Review every mistake carefully\n\nWant me to explain a specific topic?";
  }

  if (INTENT_PHRASES.help.test(lower)) {
    return "I'd love to help! Which topic are you working on?\n\n• **Maths** — fractions, decimals, geometry, BODMAS\n• **English** — grammar, spelling, vocabulary, comprehension\n• **Verbal Reasoning** — codes, patterns, analogies\n• **Non-Verbal Reasoning** — shapes, sequences, spatial reasoning\n\nJust tell me the topic and I'll explain it step by step!";
  }

  return "I'm not sure about that one, but I can help with 11+ topics! Try asking me:\n\n• \"What is BODMAS?\"\n• \"How do fractions work?\"\n• \"Explain grammar rules\"\n• \"What is verbal reasoning?\"\n• \"Help with angles\"\n\nWhat would you like to learn about?";
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { message } = await req.json();
  if (!message || typeof message !== "string" || message.length > 500) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }

  const reply = generateResponse(message);
  return NextResponse.json({ reply });
}
