export interface LessonContent {
  keyConcepts: string[];
  workedExamples: { question: string; steps: string[]; answer: string }[];
  tips: string[];
}

export const LESSON_CONTENT: Record<string, LessonContent> = {
  "Number Foundations": {
    keyConcepts: [
      "Addition means combining quantities. Subtraction means finding the difference.",
      "Multiplication is repeated addition: 4 × 3 means 4 + 4 + 4 = 12.",
      "Division splits a number into equal groups: 12 ÷ 3 = 4 means 12 split into 3 groups of 4.",
      "BODMAS tells us the order of operations: Brackets, Orders (powers), Division, Multiplication, Addition, Subtraction.",
      "When multiplying by 10, digits move one place to the left. By 100, two places left.",
    ],
    workedExamples: [
      {
        question: "Calculate 348 + 567",
        steps: [
          "Add the ones: 8 + 7 = 15 (write 5, carry 1)",
          "Add the tens: 4 + 6 + 1 = 11 (write 1, carry 1)",
          "Add the hundreds: 3 + 5 + 1 = 9",
        ],
        answer: "348 + 567 = 915",
      },
      {
        question: "What is 3 + 4 × 2?",
        steps: [
          "Use BODMAS: multiplication comes before addition",
          "First: 4 × 2 = 8",
          "Then: 3 + 8 = 11",
        ],
        answer: "3 + 4 × 2 = 11 (not 14!)",
      },
    ],
    tips: [
      "Always line up place values when adding or subtracting in columns.",
      "Check your answer by doing the inverse operation — if 15 + 7 = 22, then 22 − 7 should equal 15.",
      "For BODMAS, remember: 'Big Orangutans Drink Milky Apple Smoothies'.",
    ],
  },

  "Word Power": {
    keyConcepts: [
      "A synonym is a word with a similar meaning (happy → joyful, glad, cheerful).",
      "An antonym is a word with the opposite meaning (happy → sad, miserable, unhappy).",
      "Context clues help you work out what unfamiliar words mean — look at the words around them.",
      "Prefixes change a word's meaning at the start: un- (not), re- (again), pre- (before), mis- (wrongly).",
      "Suffixes change a word at the end: -ful (full of), -less (without), -tion (action/state), -ly (in this way).",
    ],
    workedExamples: [
      {
        question: "What is a synonym for 'enormous'?",
        steps: [
          "'Enormous' means very large or huge",
          "Think of words with similar meanings: huge, massive, gigantic, colossal",
          "Any of these would be a correct synonym",
        ],
        answer: "Synonyms for 'enormous': huge, massive, gigantic",
      },
      {
        question: "What does 'uncomfortable' mean? Break it down.",
        steps: [
          "Start with the root word: 'comfort' (a state of ease)",
          "Add the suffix '-able' = 'comfortable' (able to be in comfort)",
          "Add the prefix 'un-' = 'uncomfortable' (NOT able to be in comfort)",
        ],
        answer: "'Uncomfortable' means not in a state of physical ease or relaxation.",
      },
    ],
    tips: [
      "Build a vocabulary notebook — write new words, their meanings, and a sentence using each one.",
      "When you see an unfamiliar word, break it into parts: prefix + root + suffix.",
      "Read widely! The more you read, the more words you naturally learn.",
    ],
  },

  "Pattern Spotter": {
    keyConcepts: [
      "In verbal reasoning, patterns often involve letter positions in the alphabet (A=1, B=2, C=3...).",
      "Hidden words are complete words hidden inside a phrase, spanning across two or more words.",
      "Letter codes work by shifting letters forward or backward in the alphabet.",
      "Word patterns may involve the first letter, last letter, or middle letters of words.",
      "Always look for the simplest rule first — the obvious pattern is usually the right one.",
    ],
    workedExamples: [
      {
        question: "Find the hidden word in: 'The boy ran to wet his hair.'",
        steps: [
          "Read across word boundaries looking for hidden words",
          "'to wet' — look: t-o-w-e-t → the word 'towel'? No...",
          "'ran to' — r-a-n-t-o → 'rant'? Let's check: 'to wet' = 'towe' + 't'...",
          "Actually: 'to wet' contains 'owe' and 'wet'",
        ],
        answer: "The hidden word is 'owe' (spanning 'to' and 'wet').",
      },
      {
        question: "If APPLE is coded as DSSOH, what is the rule?",
        steps: [
          "Compare each letter: A→D (shift +3), P→S (shift +3), P→S (shift +3), L→O (shift +3), E→H (shift +3)",
          "Every letter is shifted 3 places forward in the alphabet",
        ],
        answer: "The code shifts each letter 3 places forward.",
      },
    ],
    tips: [
      "Write out the alphabet with numbers (A=1, B=2...) and keep it handy during practice.",
      "For hidden words, try reading letter by letter across word boundaries — don't just look at whole words.",
      "In code questions, compare the first letter of each pair first to find the shift amount.",
    ],
  },

  "Shape Sequences": {
    keyConcepts: [
      "In shape sequences, look for patterns in: number of sides, size, colour/shading, rotation, position.",
      "Common patterns: shapes rotate 90° each step, alternate between two types, grow/shrink.",
      "Number sequences follow rules like: +2 each time, ×2 each time, alternating +3 and −1.",
      "Some sequences have two rules alternating (e.g., +1, +2, +1, +2...).",
      "The difference between consecutive terms often reveals the rule.",
    ],
    workedExamples: [
      {
        question: "What comes next: 2, 5, 8, 11, ?",
        steps: [
          "Find the differences: 5−2=3, 8−5=3, 11−8=3",
          "The rule is +3 each time",
          "Next: 11 + 3 = 14",
        ],
        answer: "The next number is 14.",
      },
      {
        question: "A triangle rotates 90° clockwise each step. After 3 steps, what total rotation?",
        steps: [
          "Step 1: 90°, Step 2: 180°, Step 3: 270°",
          "Total rotation = 3 × 90° = 270°",
        ],
        answer: "The triangle has rotated 270° (three-quarter turn).",
      },
    ],
    tips: [
      "Write out the differences between terms — if they're constant, the rule is simple addition/subtraction.",
      "If differences change, look at the differences of the differences (second differences).",
      "For shape sequences, check each property separately: shape type, size, colour, orientation.",
    ],
  },

  "Fractions Mastery": {
    keyConcepts: [
      "A fraction has a numerator (top) and denominator (bottom): ¾ means 3 parts out of 4.",
      "Equivalent fractions have the same value: ½ = 2/4 = 3/6 = 4/8.",
      "To simplify a fraction, divide top and bottom by their highest common factor (HCF).",
      "To add fractions with different denominators, find the lowest common multiple (LCM) first.",
      "To multiply fractions, multiply the numerators and multiply the denominators: ⅔ × ¾ = 6/12 = ½.",
    ],
    workedExamples: [
      {
        question: "Simplify 12/18",
        steps: [
          "Find the HCF of 12 and 18",
          "Factors of 12: 1, 2, 3, 4, 6, 12",
          "Factors of 18: 1, 2, 3, 6, 9, 18",
          "HCF = 6",
          "Divide both by 6: 12÷6 = 2, 18÷6 = 3",
        ],
        answer: "12/18 = 2/3",
      },
      {
        question: "Calculate ⅓ + ¼",
        steps: [
          "Find the LCM of 3 and 4 = 12",
          "Convert: ⅓ = 4/12, ¼ = 3/12",
          "Add: 4/12 + 3/12 = 7/12",
        ],
        answer: "⅓ + ¼ = 7/12",
      },
    ],
    tips: [
      "A fraction bar means division: ¾ is the same as 3 ÷ 4 = 0.75.",
      "To convert a fraction to a percentage, divide then multiply by 100: ¾ = 0.75 × 100 = 75%.",
      "When comparing fractions, convert them to the same denominator first.",
    ],
  },

  "Grammar Essentials": {
    keyConcepts: [
      "A noun names a person, place, thing, or idea (dog, London, happiness).",
      "A verb is an action or state word (run, think, is, have).",
      "An adjective describes a noun (big, blue, clever, three).",
      "An adverb describes a verb, adjective, or other adverb — often ends in -ly (quickly, very, extremely).",
      "A preposition shows position or direction (in, on, under, between, through).",
      "A conjunction joins words or clauses (and, but, or, because, although).",
    ],
    workedExamples: [
      {
        question: "Identify the parts of speech: 'The clever fox quickly jumped over the lazy dog.'",
        steps: [
          "'The' — determiner (article)",
          "'clever' — adjective (describes the fox)",
          "'fox' — noun (the subject)",
          "'quickly' — adverb (describes how it jumped)",
          "'jumped' — verb (the action)",
          "'over' — preposition (shows direction)",
          "'the' — determiner, 'lazy' — adjective, 'dog' — noun",
        ],
        answer: "The sentence contains: determiners, adjectives, nouns, an adverb, a verb, and a preposition.",
      },
    ],
    tips: [
      "To check if a word is an adjective, try putting 'very' before it — 'very clever' works, so 'clever' is an adjective.",
      "Most adverbs are formed by adding -ly to an adjective: quick → quickly, careful → carefully.",
      "Remember: 'a' before consonant sounds, 'an' before vowel sounds (a cat, an elephant, an hour).",
    ],
  },

  "Shapes & Space": {
    keyConcepts: [
      "Perimeter is the total distance around a shape — add all the side lengths.",
      "Area measures the space inside a shape. Rectangle area = length × width.",
      "Area of a triangle = ½ × base × height.",
      "A right angle is exactly 90°. A straight line is 180°. A full turn is 360°.",
      "Regular shapes have all sides and angles equal (equilateral triangle, square, regular pentagon).",
      "3D shapes have faces (flat surfaces), edges (where faces meet), and vertices (corners).",
    ],
    workedExamples: [
      {
        question: "Find the area and perimeter of a rectangle 8cm × 5cm",
        steps: [
          "Perimeter = 2 × (length + width) = 2 × (8 + 5) = 2 × 13 = 26cm",
          "Area = length × width = 8 × 5 = 40cm²",
        ],
        answer: "Perimeter = 26cm, Area = 40cm²",
      },
      {
        question: "How many faces, edges, and vertices does a cube have?",
        steps: [
          "Faces: 6 (top, bottom, front, back, left, right)",
          "Edges: 12 (4 on top, 4 on bottom, 4 vertical)",
          "Vertices: 8 (4 on top, 4 on bottom)",
        ],
        answer: "A cube has 6 faces, 12 edges, and 8 vertices.",
      },
    ],
    tips: [
      "Perimeter is measured in cm, m, etc. Area is measured in cm², m² (squared units).",
      "For compound shapes, split them into rectangles and triangles, find each area, then add.",
      "Euler's formula for 3D shapes: Faces + Vertices − Edges = 2.",
    ],
  },

  "Making Connections": {
    keyConcepts: [
      "An analogy shows a relationship between two pairs of words: cat is to kitten as dog is to puppy.",
      "Common relationships: synonyms, antonyms, part-to-whole, tool-to-user, cause-to-effect.",
      "The key is identifying the relationship in the first pair, then applying it to the second.",
      "In 11+ tests, analogies test vocabulary AND logical thinking together.",
    ],
    workedExamples: [
      {
        question: "Hot is to cold as big is to ___?",
        steps: [
          "Identify the relationship: hot and cold are antonyms (opposites)",
          "Apply the same relationship: the opposite of 'big' is 'small'",
        ],
        answer: "Big is to small (antonym relationship).",
      },
      {
        question: "Pen is to writer as brush is to ___?",
        steps: [
          "Identify the relationship: a pen is the tool used by a writer",
          "Apply: a brush is the tool used by a... painter/artist",
        ],
        answer: "Brush is to painter/artist (tool-to-user relationship).",
      },
    ],
    tips: [
      "Name the relationship type to yourself before looking at options — this prevents distraction.",
      "Common analogy types: opposites, synonyms, part/whole, tool/user, young/adult, male/female.",
      "If stuck, try each option in the relationship and see which fits the same pattern.",
    ],
  },

  "Spelling Champion": {
    keyConcepts: [
      "The 'i before e' rule: i before e except after c (receive, believe). Exceptions: weird, seize, their.",
      "Silent letters: k in 'knife', w in 'write', b in 'doubt', h in 'hour', p in 'psychology'.",
      "Double consonants often appear when adding suffixes: run → running, big → bigger, stop → stopped.",
      "Words ending in -ful have only one 'l': beautiful, wonderful, grateful.",
      "Words ending in -ly: simply add -ly to most adjectives. If it ends in -le, change to -ly (gentle → gently).",
    ],
    workedExamples: [
      {
        question: "Which is correct: 'recieve' or 'receive'?",
        steps: [
          "Apply 'i before e except after c'",
          "The letters come after 'c', so it's 'ei' not 'ie'",
        ],
        answer: "'receive' is correct (e before i after c).",
      },
      {
        question: "Add -ing to 'hope': hoping or hopping?",
        steps: [
          "'hope' ends in silent 'e'",
          "When adding -ing to words ending in silent 'e', drop the 'e'",
          "hope → hoping (not hopping — that comes from 'hop')",
        ],
        answer: "'hoping' (drop the silent e before -ing).",
      },
    ],
    tips: [
      "Look, say, cover, write, check — the best way to learn spellings.",
      "Break long words into syllables: beau-ti-ful, sep-a-rate, nec-es-sa-ry.",
      "Make mnemonics for tricky words: 'necessary' has one collar (c) and two socks (ss).",
    ],
  },

  "Problem Solving": {
    keyConcepts: [
      "Read the problem twice. Underline the key information and what you need to find.",
      "Decide which operation(s) to use: adding groups → multiply, sharing equally → divide.",
      "Draw a diagram or picture if it helps visualise the problem.",
      "'How many more' or 'how many fewer' means find the difference (subtract).",
      "Multi-step problems need you to find one answer first, then use it for the next step.",
    ],
    workedExamples: [
      {
        question: "A shop sells apples in bags of 6. Tom needs 50 apples. How many bags must he buy?",
        steps: [
          "We need to divide: 50 ÷ 6 = 8 remainder 2",
          "8 bags would give 48 apples — not enough",
          "He needs 9 bags (54 apples) to have at least 50",
        ],
        answer: "Tom must buy 9 bags (you must round UP when you need 'at least' a certain amount).",
      },
      {
        question: "Tickets cost £4.50 each. Emma has £20. How many tickets can she buy and how much change?",
        steps: [
          "Divide: £20 ÷ £4.50 = 4.44...",
          "She can only buy whole tickets: 4 tickets",
          "Cost: 4 × £4.50 = £18.00",
          "Change: £20.00 − £18.00 = £2.00",
        ],
        answer: "4 tickets with £2.00 change.",
      },
    ],
    tips: [
      "Key words: 'total' or 'altogether' usually means add; 'each' or 'per' usually means multiply or divide.",
      "Always check if your answer makes sense — does it fit the real-world situation?",
      "Write your working out clearly. You might spot mistakes, and in exams you can get marks for method.",
    ],
  },

  "Advanced Patterns": {
    keyConcepts: [
      "Some sequences use two alternating rules (e.g., +2, ×3, +2, ×3...).",
      "Fibonacci-style sequences add the two previous terms: 1, 1, 2, 3, 5, 8, 13...",
      "Square number sequences: 1, 4, 9, 16, 25, 36... (1², 2², 3², 4²...).",
      "Triangular numbers: 1, 3, 6, 10, 15, 21... (differences increase by 1 each time).",
      "In shape sequences, multiple properties may change at once — check each one separately.",
    ],
    workedExamples: [
      {
        question: "What comes next: 2, 6, 4, 12, 10, 30, ?",
        steps: [
          "Look at the pattern: 2→6 (×3), 6→4 (−2), 4→12 (×3), 12→10 (−2), 10→30 (×3)",
          "The pattern alternates: ×3, −2, ×3, −2, ×3...",
          "Next should be −2: 30 − 2 = 28",
        ],
        answer: "The next number is 28 (alternating ×3, −2).",
      },
    ],
    tips: [
      "If simple differences don't work, try looking at the differences of the differences.",
      "Try separating alternate terms — the odd-positioned and even-positioned terms might each follow their own pattern.",
      "Square numbers end in 0, 1, 4, 5, 6, or 9 — never 2, 3, 7, or 8.",
    ],
  },

  "Advanced Vocabulary": {
    keyConcepts: [
      "Many English words come from Latin or Greek roots. Knowing roots helps you guess meanings.",
      "Common Latin roots: 'aud' (hear), 'dict' (say), 'port' (carry), 'scrib/script' (write), 'vis/vid' (see).",
      "Common Greek roots: 'graph' (write), 'phon' (sound), 'scope' (look), 'bio' (life), 'geo' (earth).",
      "Homophones sound the same but have different meanings: their/there/they're, to/too/two, bare/bear.",
      "Formal vocabulary is expected in 11+ — 'however' instead of 'but', 'therefore' instead of 'so'.",
    ],
    workedExamples: [
      {
        question: "What does 'benevolent' mean?",
        steps: [
          "Break it down: 'bene-' is a Latin prefix meaning 'good' or 'well'",
          "'volent' comes from Latin 'volo' meaning 'to wish'",
          "So 'benevolent' = wishing good/well = kind, generous",
        ],
        answer: "'Benevolent' means kind and generous, well-meaning.",
      },
    ],
    tips: [
      "Learn word families: 'port' gives us transport, portable, import, export, report, deport.",
      "When you learn a new word, find its synonym and antonym straight away — that's three words learned at once.",
      "In comprehension exams, if a word is in context, use the surrounding sentences to deduce its meaning.",
    ],
  },

  "Speed Arithmetic": {
    keyConcepts: [
      "Know your times tables up to 12 × 12 instantly — this is the foundation of fast mental maths.",
      "Rounding: to round to the nearest 10, look at the ones digit. 5 or more → round up.",
      "Estimation: round numbers first, calculate, then check if your exact answer is close.",
      "To multiply by 25, multiply by 100 then divide by 4. To multiply by 50, multiply by 100 then halve.",
      "Complementary addition (counting up) is often faster than column subtraction: 100 − 67 = 33.",
    ],
    workedExamples: [
      {
        question: "Calculate 36 × 25 mentally",
        steps: [
          "36 × 25 = 36 × 100 ÷ 4",
          "36 × 100 = 3600",
          "3600 ÷ 4 = 900",
        ],
        answer: "36 × 25 = 900",
      },
    ],
    tips: [
      "Practise times tables daily — even 5 minutes makes a huge difference over time.",
      "Use 'near doubles': 7 + 8 = double 7 + 1 = 15.",
      "For subtraction, count up from the smaller number: 1000 − 683 → 683 + 17 = 700, + 300 = 1000, answer is 317.",
    ],
  },

  "Code Cracking": {
    keyConcepts: [
      "Number-letter codes assign numbers to letters: A=1, B=2, ... Z=26.",
      "Shift codes move every letter by the same amount: shift +1 means A→B, B→C, etc.",
      "Reverse codes flip the alphabet: A=Z, B=Y, C=X, ... Z=A.",
      "Some codes use the position of letters in a word rather than the alphabet.",
      "In 11+ exams, you may need to work backwards — given the coded word, find the original.",
    ],
    workedExamples: [
      {
        question: "If CAT is coded as FDW, what is DOG coded as?",
        steps: [
          "Find the shift: C→F (+3), A→D (+3), T→W (+3)",
          "The rule is: shift each letter +3",
          "Apply to DOG: D→G, O→R, G→J",
        ],
        answer: "DOG is coded as GRJ.",
      },
    ],
    tips: [
      "Always write out the alphabet and number it 1-26 when solving code questions.",
      "If the shift goes past Z, wrap around: X(24) + 3 = A(1).",
      "Check your rule works on ALL letters in the example, not just the first one.",
    ],
  },

  "Decimals & Percentages": {
    keyConcepts: [
      "To convert a fraction to a decimal, divide the numerator by the denominator: ¾ = 3 ÷ 4 = 0.75.",
      "To convert a decimal to a percentage, multiply by 100: 0.75 × 100 = 75%.",
      "To convert a percentage to a fraction, put it over 100 and simplify: 60% = 60/100 = 3/5.",
      "Common conversions to memorise: ½=0.5=50%, ¼=0.25=25%, ¾=0.75=75%, ⅕=0.2=20%, ⅓≈0.333=33⅓%.",
      "To find a percentage of an amount: find 10% first (÷10), then build up.",
    ],
    workedExamples: [
      {
        question: "Find 35% of 240",
        steps: [
          "10% of 240 = 24",
          "30% = 3 × 24 = 72",
          "5% = half of 10% = 12",
          "35% = 72 + 12 = 84",
        ],
        answer: "35% of 240 = 84",
      },
    ],
    tips: [
      "10% is the key building block. From 10% you can find 5% (halve it), 20% (double it), 1% (divide by 10).",
      "To increase by a percentage: find the percentage, then add to the original.",
      "VAT at 20%: find 10% and double it, then add to the price.",
    ],
  },

  "Punctuation Perfect": {
    keyConcepts: [
      "An apostrophe shows possession (the dog's bone) or contraction (don't = do not).",
      "Commas separate items in a list, clauses in a sentence, and come after fronted adverbials.",
      "A colon introduces a list, explanation, or example. A semicolon links two related clauses.",
      "Speech marks (inverted commas) surround the exact words someone says. Punctuation goes inside them.",
      "An exclamation mark shows strong emotion. A question mark ends a direct question only.",
    ],
    workedExamples: [
      {
        question: "Add punctuation: the girls team won their match on saturday",
        steps: [
          "Capital letter at start: 'The'",
          "'girls' needs an apostrophe for possession: 'girls'' (plural possessive)",
          "'Saturday' is a proper noun: capital 'S'",
          "Full stop at the end",
        ],
        answer: "The girls' team won their match on Saturday.",
      },
    ],
    tips: [
      "Its (no apostrophe) = belonging to it. It's (apostrophe) = it is or it has.",
      "Plural possessives: one dog's bone (one dog), two dogs' bones (more than one dog).",
      "Read your writing aloud — where you naturally pause, you probably need a comma.",
    ],
  },

  "Word Relationships": {
    keyConcepts: [
      "Compound analogies test multiple relationships at once — word meaning AND word structure.",
      "Function analogies: what does this thing DO? (knife : cut :: pen : write).",
      "Degree analogies: these words show different intensities (warm : hot :: cool : cold).",
      "Part-whole analogies: this is part of that (page : book :: brick : wall).",
      "Category analogies: these belong to the same group (rose : flower :: oak : tree).",
    ],
    workedExamples: [
      {
        question: "Finger is to hand as toe is to ___?",
        steps: [
          "Relationship: a finger is a part of a hand (part-to-whole)",
          "Apply: a toe is a part of a... foot",
        ],
        answer: "Foot (part-to-whole analogy).",
      },
    ],
    tips: [
      "If more than one answer seems to fit, the best answer has the SAME type of relationship as the original pair.",
      "Watch out for traps — 'bird is to sky' is not the same relationship as 'fish is to water' (one flies IN it, the other LIVES in it).",
    ],
  },

  "Spatial Reasoning": {
    keyConcepts: [
      "Reflection flips a shape over a mirror line — like looking in a mirror. Left and right swap.",
      "Rotation turns a shape around a point. 90° is a quarter turn, 180° is a half turn, 270° is a three-quarter turn.",
      "A line of symmetry divides a shape into two identical halves that are mirror images.",
      "Nets are 2D shapes that fold up to make 3D shapes. A cube has 11 possible nets.",
      "When a shape is reflected, its size and shape don't change — only its orientation (direction) changes.",
    ],
    workedExamples: [
      {
        question: "How many lines of symmetry does a regular hexagon have?",
        steps: [
          "A regular hexagon has 6 equal sides",
          "Lines of symmetry can go: vertex to opposite vertex (3 lines), or midpoint to midpoint of opposite sides (3 lines)",
          "Total: 3 + 3 = 6 lines of symmetry",
        ],
        answer: "A regular hexagon has 6 lines of symmetry.",
      },
    ],
    tips: [
      "A regular polygon with n sides has exactly n lines of symmetry.",
      "When reflecting, each point stays the same distance from the mirror line.",
      "To check rotation, pick one corner and track where it moves.",
    ],
  },

  "Angles & Symmetry": {
    keyConcepts: [
      "Acute angles are less than 90°. Right angles are exactly 90°. Obtuse angles are between 90° and 180°.",
      "Angles on a straight line add up to 180°. Angles at a point add up to 360°.",
      "Angles in a triangle add up to 180°. Angles in a quadrilateral add up to 360°.",
      "Vertically opposite angles are equal (when two lines cross).",
      "Interior angle of a regular polygon = (n−2) × 180° ÷ n, where n is the number of sides.",
    ],
    workedExamples: [
      {
        question: "Two angles in a triangle are 55° and 70°. Find the third angle.",
        steps: [
          "Angles in a triangle add up to 180°",
          "55° + 70° = 125°",
          "Third angle = 180° − 125° = 55°",
        ],
        answer: "The third angle is 55°.",
      },
    ],
    tips: [
      "Remember: angles in a triangle = 180°, quadrilateral = 360°, pentagon = 540°, hexagon = 720°.",
      "Isosceles triangles have two equal angles. Equilateral triangles have three 60° angles.",
      "If you're asked about angles and parallel lines, look for Z-angles (alternate), F-angles (corresponding), and C-angles (co-interior).",
    ],
  },

  "Tricky Spellings": {
    keyConcepts: [
      "Words with 'ough' can be pronounced many ways: though, through, thought, rough, cough, bough.",
      "Common mistakes: separate (not seperate), definitely (not definately), necessary (one c, two s's).",
      "Words ending in -ance/-ence: importance, difference, independence, appearance.",
      "Words ending in -able/-ible: comfortable, responsible, terrible, noticeable.",
      "Silent letters in common words: knight, psychology, pneumonia, receipt, scissors.",
    ],
    workedExamples: [
      {
        question: "Is it 'accomodation' or 'accommodation'?",
        steps: [
          "This word needs double 'c' AND double 'm'",
          "Remember: accommodation has 2 c's, 2 m's, and 2 spaces (bedrooms!) to remember it",
        ],
        answer: "'accommodation' — double c, double m.",
      },
    ],
    tips: [
      "Group tricky spellings by pattern: words with silent letters, double letters, unusual vowel combinations.",
      "Use silly mnemonics: 'Big Elephants Can Always Understand Small Elephants' → BECAUSE.",
      "Test yourself: cover the word, write it, then check. Repeat until you get it right three times in a row.",
    ],
  },

  "Multi-Step Problems": {
    keyConcepts: [
      "Multi-step problems require at least two operations to reach the answer.",
      "Read the whole problem first, then plan your steps before calculating.",
      "Sometimes you need to find a piece of information that isn't directly asked for, to use in the next step.",
      "Money problems: always work in pence to avoid decimal errors, then convert back to pounds at the end.",
      "Time problems: remember there are 60 minutes in an hour, not 100!",
    ],
    workedExamples: [
      {
        question: "Cinema tickets cost £6.50 for adults and £4.25 for children. A family of 2 adults and 3 children has a £30 voucher. How much more do they need to pay?",
        steps: [
          "Adults: 2 × £6.50 = £13.00",
          "Children: 3 × £4.25 = £12.75",
          "Total: £13.00 + £12.75 = £25.75",
          "After voucher: £25.75 is less than £30, so they don't need to pay anything extra!",
        ],
        answer: "The family pays nothing extra — the voucher covers the full £25.75 with £4.25 to spare.",
      },
    ],
    tips: [
      "Write out each step clearly and label what each number represents.",
      "Check: does your answer make sense in the real world?",
      "For time calculations, draw a number line or clock face.",
    ],
  },

  "VR Challenge": {
    keyConcepts: [
      "In exam conditions, you have roughly 45-60 seconds per VR question — practise working quickly.",
      "Elimination is powerful: if you can rule out 2 options, you have a 50/50 chance even if you guess.",
      "Don't spend too long on one question — mark your best guess, flag it, and move on.",
      "For letter-number codes, set up a quick reference table at the start if allowed.",
      "Double-check that you've answered the right question — 'which does NOT belong' is different from 'which belongs'.",
    ],
    workedExamples: [
      {
        question: "Which word does not belong: apple, banana, carrot, grape?",
        steps: [
          "Apple, banana, grape are all fruits",
          "Carrot is a vegetable",
          "The odd one out is carrot",
        ],
        answer: "Carrot — it's a vegetable, not a fruit.",
      },
    ],
    tips: [
      "In 'odd one out' questions, try to find a category that includes all but one word.",
      "If multiple answers seem possible, the intended answer usually has the clearest, most obvious reason.",
      "Practise under timed conditions at least once a week.",
    ],
  },

  "Comprehension Skills": {
    keyConcepts: [
      "Comprehension tests your ability to understand what you read and find evidence in the text.",
      "Literal questions ask you to find facts directly stated in the text ('What colour was the car?').",
      "Inference questions ask you to read between the lines ('How did the character feel?').",
      "Always refer back to the text — don't rely on what you think or what you know from elsewhere.",
      "PEE: Point, Evidence, Explain — make a point, quote the text, explain how it supports your point.",
    ],
    workedExamples: [
      {
        question: "A passage says: 'Sarah slammed the door and threw her bag on the floor.' How does Sarah feel?",
        steps: [
          "She 'slammed' the door — this is aggressive/forceful",
          "She 'threw' her bag — this is careless/frustrated",
          "Both actions suggest anger or frustration",
        ],
        answer: "Sarah feels angry or frustrated. The verbs 'slammed' and 'threw' show forceful, upset actions.",
      },
    ],
    tips: [
      "Skim the questions BEFORE reading the passage — then you know what to look for.",
      "Underline key words in the question so you know exactly what's being asked.",
      "For inference questions, the answer isn't directly in the text — you have to work it out from clues.",
    ],
  },

  "Number Challenge": {
    keyConcepts: [
      "Prime numbers have exactly two factors: themselves and 1. First primes: 2, 3, 5, 7, 11, 13, 17, 19, 23.",
      "Square numbers: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.",
      "Cube numbers: 1, 8, 27, 64, 125.",
      "HCF (Highest Common Factor): the largest number that divides into both numbers.",
      "LCM (Lowest Common Multiple): the smallest number that both numbers divide into.",
    ],
    workedExamples: [
      {
        question: "Find the HCF and LCM of 12 and 18",
        steps: [
          "Factors of 12: 1, 2, 3, 4, 6, 12",
          "Factors of 18: 1, 2, 3, 6, 9, 18",
          "Common factors: 1, 2, 3, 6 → HCF = 6",
          "Multiples of 12: 12, 24, 36, 48...",
          "Multiples of 18: 18, 36, 54...",
          "First common multiple: LCM = 36",
        ],
        answer: "HCF = 6, LCM = 36",
      },
    ],
    tips: [
      "2 is the only even prime number.",
      "Quick check: HCF × LCM = product of the two numbers (6 × 36 = 216 = 12 × 18).",
      "Use factor trees to find prime factorisation, then use it to find HCF and LCM.",
    ],
  },

  "NVR Exam Practice": {
    keyConcepts: [
      "In NVR exams, look for: shape type, size, shading, rotation, reflection, position, number.",
      "Odd-one-out: find which shape breaks the pattern that the other four share.",
      "Analogies: shape A is to shape B as shape C is to shape ___. Apply the same transformation.",
      "Series: find the rule that changes one shape to the next, then apply it to find the missing shape.",
      "Codes: shapes are given letter/number codes. Work out what each code element represents.",
    ],
    workedExamples: [
      {
        question: "In a series, a shape rotates 45° clockwise and gains one more side each step. Step 1 is a triangle pointing up. What is step 3?",
        steps: [
          "Step 1: triangle (3 sides), pointing up (0°)",
          "Step 2: square (4 sides), rotated 45°",
          "Step 3: pentagon (5 sides), rotated 90°",
        ],
        answer: "A pentagon rotated 90° clockwise from the original position.",
      },
    ],
    tips: [
      "Systematically check each property: sides, size, colour, rotation, position, extras (dots, lines).",
      "Draw out the shapes if you have time — seeing them helps more than imagining.",
      "In matrix questions, check both rows AND columns — patterns work in both directions.",
    ],
  },

  "Grammar Challenge": {
    keyConcepts: [
      "Active voice: the subject does the action (The cat caught the mouse). More direct and preferred.",
      "Passive voice: the subject receives the action (The mouse was caught by the cat). More formal.",
      "Subordinate clauses depend on the main clause and can't stand alone: 'Although it was raining, we went out.'",
      "Relative clauses give extra information using who, which, that, whose, where, when.",
      "Modal verbs show possibility or necessity: can, could, may, might, must, shall, should, will, would.",
    ],
    workedExamples: [
      {
        question: "Change to passive voice: 'The chef cooked the meal.'",
        steps: [
          "The object becomes the subject: 'The meal'",
          "Use the past participle: 'was cooked'",
          "The original subject becomes 'by the chef'",
        ],
        answer: "'The meal was cooked by the chef.'",
      },
    ],
    tips: [
      "In 11+ exams, you're expected to identify sentence types: simple, compound, complex.",
      "Simple = one clause. Compound = two clauses joined by and/but/or. Complex = main clause + subordinate clause.",
      "Use varied sentence structures in creative writing to show skill.",
    ],
  },

  "Shape Challenge": {
    keyConcepts: [
      "Area of a parallelogram = base × perpendicular height (not the slant height!).",
      "Area of a trapezium = ½ × (a + b) × h, where a and b are the parallel sides.",
      "Circumference of a circle ≈ π × diameter (π ≈ 3.14). Area = π × radius².",
      "Scale factors: if a shape is enlarged by scale factor 2, lengths double, area quadruples.",
      "Coordinates: (x, y) — x is across, y is up. Remember: 'along the corridor, up the stairs'.",
    ],
    workedExamples: [
      {
        question: "A circle has radius 5cm. Find its circumference and area (use π = 3.14).",
        steps: [
          "Circumference = π × diameter = 3.14 × 10 = 31.4cm",
          "Area = π × r² = 3.14 × 25 = 78.5cm²",
        ],
        answer: "Circumference = 31.4cm, Area = 78.5cm²",
      },
    ],
    tips: [
      "Diameter = 2 × radius. Always check which one the question gives you!",
      "For compound shapes with circles: find the area of the whole shape, then subtract the circle (or vice versa).",
      "Coordinates for translation: add to x to move right, add to y to move up.",
    ],
  },

  "VR Mastery": {
    keyConcepts: [
      "At mastery level, verbal reasoning combines vocabulary knowledge with logical deduction.",
      "Some questions use double meanings of words — think about ALL meanings, not just the most common.",
      "In complex code questions, multiple substitutions may be needed.",
      "Eliminate systematically: cross out options you know are wrong before choosing.",
      "Time management is critical — aim for under 45 seconds per question on average.",
    ],
    workedExamples: [
      {
        question: "Find two words, one from each group, that are closest in meaning: (large, fast, rough) (smooth, quick, tiny)",
        steps: [
          "Check each combination:",
          "large-smooth? No. large-quick? No. large-tiny? Opposites, not synonyms.",
          "fast-smooth? No. fast-quick? Yes! Both mean moving at high speed.",
          "rough-smooth? Opposites. rough-quick? No. rough-tiny? No.",
        ],
        answer: "fast and quick (synonyms meaning moving at high speed).",
      },
    ],
    tips: [
      "For 'closest meaning' questions, all options may have SOME connection — pick the CLOSEST match.",
      "Read every option before choosing. The first one that seems right might not be the best.",
      "In exam conditions, don't change your answer unless you're certain — first instinct is often right.",
    ],
  },

  "Mixed Maths Review": {
    keyConcepts: [
      "This lesson covers all maths topics. Focus on areas where you scored lowest in previous lessons.",
      "When facing a mixed paper, read each question carefully — don't assume it's the same type as the last.",
      "Show your working even in multiple choice — it helps you avoid silly mistakes.",
      "Convert units before calculating: make sure everything is in the same unit (cm, kg, litres, etc.).",
      "Estimate first, then calculate — this helps you spot answers that are clearly wrong.",
    ],
    workedExamples: [
      {
        question: "A train travels 180km in 2 hours 15 minutes. What is its average speed?",
        steps: [
          "Convert time: 2 hours 15 min = 2.25 hours (or 2¼ hours)",
          "Speed = distance ÷ time = 180 ÷ 2.25",
          "180 ÷ 2.25 = 80 km/h",
        ],
        answer: "Average speed = 80 km/h",
      },
    ],
    tips: [
      "Speed = Distance ÷ Time. Distance = Speed × Time. Time = Distance ÷ Speed.",
      "Draw the 'SDT triangle' if you forget the formula.",
      "Always include units in your answer!",
    ],
  },

  "English Review": {
    keyConcepts: [
      "In English exams, marks are given for: comprehension (understanding), grammar, spelling, and vocabulary.",
      "When answering comprehension questions, ALWAYS quote from the text as evidence.",
      "Check your spelling of key words — especially common mistakes like their/there/they're.",
      "Vary your vocabulary — use 'furthermore' instead of 'also', 'however' instead of 'but'.",
      "In cloze passages, read the WHOLE passage first before filling in any blanks.",
    ],
    workedExamples: [
      {
        question: "Which sentence is grammatically correct? a) Me and Tom went to the park. b) Tom and I went to the park.",
        steps: [
          "Remove the other person and check: 'Me went to the park' vs 'I went to the park'",
          "'I went to the park' is correct",
          "So 'Tom and I went to the park' is correct",
          "Also note: put yourself last (Tom and I, not I and Tom)",
        ],
        answer: "b) 'Tom and I went to the park' is correct.",
      },
    ],
    tips: [
      "The 'remove the other person' trick works every time for I/me confusion.",
      "In exams, if you're unsure about a spelling, try writing it two ways and see which looks right.",
      "Read the question three times: once to understand, once to plan, once to check you've answered everything.",
    ],
  },
};
