export const SUBJECT_SEO: Record<string, {
  label: string;
  slug: string;
  description: string;
  longDescription: string;
  topics: {
    slug: string;
    label: string;
    description: string;
    longDescription: string;
    keySkills: string[];
    examTips: string[];
    sampleQuestion: { question: string; answer: string; explanation: string };
  }[];
}> = {
  maths: {
    label: "Maths",
    slug: "maths",
    description: "11+ Maths practice — arithmetic, fractions, geometry and word problems with worked explanations.",
    longDescription: "Master the maths skills tested in GL and CEM 11+ exams. Our adaptive practice covers mental arithmetic, fractions and decimals, geometry, and multi-step word problems — all with step-by-step explanations designed for Year 5 and Year 6 pupils.",
    topics: [
      {
        slug: "arithmetic",
        label: "Arithmetic",
        description: "11+ arithmetic practice — addition, subtraction, multiplication, division, BODMAS and mental maths strategies.",
        longDescription: "Build speed and accuracy with the four operations. Covers long multiplication, short and long division, BODMAS order of operations, inverse operations, and mental maths shortcuts used in timed 11+ papers.",
        keySkills: [
          "Long multiplication and division",
          "BODMAS / order of operations",
          "Inverse operations to check answers",
          "Mental maths strategies (near doubles, partitioning)",
          "Negative numbers and place value",
        ],
        examTips: [
          "Show your working — you may get method marks even if the final answer is wrong.",
          "Estimate before you calculate to catch silly mistakes.",
          "In timed papers, skip hard questions and come back — don't lose easy marks.",
        ],
        sampleQuestion: {
          question: "What is 347 × 26?",
          answer: "9,022",
          explanation: "Break it down: 347 × 20 = 6,940 and 347 × 6 = 2,082. Add them: 6,940 + 2,082 = 9,022.",
        },
      },
      {
        slug: "fractions",
        label: "Fractions & Decimals",
        description: "11+ fractions and decimals practice — simplifying, converting, adding, subtracting, and comparing fractions.",
        longDescription: "Fractions and decimals appear in almost every 11+ maths paper. Practise simplifying fractions, converting between fractions, decimals and percentages, ordering fractions, and solving fraction word problems.",
        keySkills: [
          "Simplifying fractions to lowest terms",
          "Adding and subtracting fractions with different denominators",
          "Converting between fractions, decimals and percentages",
          "Multiplying and dividing fractions",
          "Finding fractions of amounts",
        ],
        examTips: [
          "Always simplify your final answer — examiners expect the lowest-terms fraction.",
          "To compare fractions, convert to the same denominator or to decimals.",
          "Remember: 'of' means multiply (e.g. ¾ of 60 = ¾ × 60).",
        ],
        sampleQuestion: {
          question: "What is ¾ + ⅝?",
          answer: "1⅜ or 11/8",
          explanation: "Convert to the same denominator: ¾ = 6/8. Then 6/8 + 5/8 = 11/8 = 1⅜.",
        },
      },
      {
        slug: "geometry",
        label: "Geometry",
        description: "11+ geometry practice — shapes, angles, perimeter, area, symmetry and coordinates.",
        longDescription: "Covers 2D and 3D shapes, properties of triangles and quadrilaterals, calculating perimeter and area, angle rules, lines of symmetry, reflection, rotation, and reading coordinates — all key topics in the 11+ maths paper.",
        keySkills: [
          "Properties of 2D shapes (triangles, quadrilaterals, polygons)",
          "Calculating perimeter, area and volume",
          "Angle rules (angles in a triangle, on a straight line, at a point)",
          "Lines of symmetry and rotational symmetry",
          "Coordinates and translation",
        ],
        examTips: [
          "Learn the angle rules — they come up almost every year.",
          "For area questions, always check which units the answer should be in.",
          "Draw diagrams if they aren't provided — it makes the question much clearer.",
        ],
        sampleQuestion: {
          question: "A rectangle has a length of 12 cm and a width of 7 cm. What is its area?",
          answer: "84 cm²",
          explanation: "Area of a rectangle = length × width = 12 × 7 = 84 cm².",
        },
      },
      {
        slug: "word-problems",
        label: "Word Problems",
        description: "11+ word problems practice — multi-step problems, ratio, proportion, money and time.",
        longDescription: "Word problems test whether pupils can apply their maths knowledge to real-world scenarios. Practise multi-step problems involving money, time, distance, ratio, proportion, and data interpretation — the trickiest part of most 11+ papers.",
        keySkills: [
          "Identifying what the question is really asking",
          "Breaking multi-step problems into smaller parts",
          "Working with money, time and units",
          "Ratio and proportion",
          "Reading tables, charts and timetables",
        ],
        examTips: [
          "Underline the key numbers and the question — what exactly are you being asked to find?",
          "Write out each step clearly — this helps avoid mistakes in multi-step problems.",
          "Check your answer makes sense in context (e.g. you can't have 3.5 people).",
        ],
        sampleQuestion: {
          question: "A shop sells pencils for 35p each. Tom buys 8 pencils and pays with a £5 note. How much change does he get?",
          answer: "£2.20",
          explanation: "8 × 35p = 280p = £2.80. Change = £5.00 − £2.80 = £2.20.",
        },
      },
      {
        slug: "algebra",
        label: "Algebra",
        description: "11+ algebra practice — missing numbers, sequences, simple equations and function machines.",
        longDescription: "Algebra at 11+ level involves finding missing numbers, solving simple one- and two-step equations, continuing number sequences, and using function machines. These questions test logical thinking and number fluency.",
        keySkills: [
          "Finding missing numbers in calculations",
          "Solving one-step and two-step equations",
          "Continuing and describing number sequences",
          "Using function machines (input → output)",
          "Using letters to represent unknowns",
        ],
        examTips: [
          "Use inverse operations to find unknowns — if 3 × ? = 24, divide 24 by 3.",
          "For sequences, find the difference between consecutive terms first.",
          "Always check your answer by substituting it back into the equation.",
        ],
        sampleQuestion: {
          question: "If 5n + 3 = 28, what is n?",
          answer: "5",
          explanation: "5n + 3 = 28 → 5n = 25 → n = 5. Check: 5 × 5 + 3 = 28 ✓",
        },
      },
      {
        slug: "measurement",
        label: "Measurement",
        description: "11+ measurement practice — units, converting measures, time, money and reading scales.",
        longDescription: "Measurement questions test knowledge of metric and imperial units, converting between units (mm, cm, m, km; g, kg; ml, l), reading scales, telling the time in 12- and 24-hour formats, and working with money.",
        keySkills: [
          "Converting between metric units (mm↔cm↔m↔km, g↔kg, ml↔l)",
          "Reading scales and dials accurately",
          "Calculating time intervals and reading timetables",
          "Working with money — giving change, totals, best value",
          "Understanding imperial units (miles, pints, pounds, ounces)",
        ],
        examTips: [
          "Remember the key conversions: 10mm = 1cm, 100cm = 1m, 1000m = 1km, 1000g = 1kg, 1000ml = 1l.",
          "For time questions, use a number line to count on from start to finish time.",
          "Always check what unit the answer should be in before you start.",
        ],
        sampleQuestion: {
          question: "Convert 3.5 km to metres.",
          answer: "3,500 m",
          explanation: "1 km = 1,000 m, so 3.5 × 1,000 = 3,500 m.",
        },
      },
      {
        slug: "data-handling",
        label: "Data Handling",
        description: "11+ data handling practice — bar charts, pie charts, tables, mean, median and mode.",
        longDescription: "Data handling questions involve reading and interpreting bar charts, pie charts, line graphs, tables and tally charts. You may also need to calculate the mean, median, mode and range of a data set.",
        keySkills: [
          "Reading bar charts, pie charts and line graphs",
          "Interpreting tables and tally charts",
          "Calculating mean (average), median, mode and range",
          "Drawing conclusions from data",
          "Comparing two data sets",
        ],
        examTips: [
          "Mean = total ÷ number of items. Median = middle value when in order. Mode = most common.",
          "Always read the scale carefully — each square might represent 2, 5, or 10.",
          "For pie charts, remember the whole circle = 360°.",
        ],
        sampleQuestion: {
          question: "The ages of five children are 8, 10, 9, 10, 8. What is the mean age?",
          answer: "9",
          explanation: "Mean = (8 + 10 + 9 + 10 + 8) ÷ 5 = 45 ÷ 5 = 9.",
        },
      },
      {
        slug: "ratio-proportion",
        label: "Ratio & Proportion",
        description: "11+ ratio and proportion practice — sharing, scaling, recipes and best-value problems.",
        longDescription: "Ratio and proportion questions test the ability to share amounts in a given ratio, scale quantities up and down (e.g. recipes), compare unit prices, and solve direct proportion problems.",
        keySkills: [
          "Sharing amounts in a given ratio",
          "Simplifying ratios",
          "Scaling recipes up and down",
          "Finding unit prices (best value for money)",
          "Solving direct proportion problems",
        ],
        examTips: [
          "To share in a ratio, add the parts, divide the total, then multiply each part.",
          "For best-value problems, find the price per unit (e.g. per gram or per ml).",
          "Draw bar models — they make ratio problems much clearer.",
        ],
        sampleQuestion: {
          question: "Share £40 in the ratio 3:5.",
          answer: "£15 and £25",
          explanation: "Total parts = 3 + 5 = 8. One part = £40 ÷ 8 = £5. So 3 parts = £15, 5 parts = £25.",
        },
      },
      {
        slug: "number-properties",
        label: "Number Properties",
        description: "11+ number properties practice — primes, factors, multiples, square numbers and HCF/LCM.",
        longDescription: "Questions on number properties test knowledge of prime numbers, factors and multiples, square and cube numbers, and finding the highest common factor (HCF) and lowest common multiple (LCM).",
        keySkills: [
          "Identifying prime numbers",
          "Finding all factors of a number",
          "Listing multiples and recognising common multiples",
          "Square numbers and cube numbers",
          "Finding HCF and LCM",
        ],
        examTips: [
          "Learn the prime numbers up to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.",
          "Remember: 1 is NOT a prime number. 2 is the only even prime.",
          "Use factor pairs to find all factors: for 24 → 1×24, 2×12, 3×8, 4×6.",
        ],
        sampleQuestion: {
          question: "What is the highest common factor (HCF) of 18 and 24?",
          answer: "6",
          explanation: "Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Common: 1, 2, 3, 6. Highest = 6.",
        },
      },
    ],
  },
  english: {
    label: "English",
    slug: "english",
    description: "11+ English practice — comprehension, grammar, spelling and vocabulary with clear explanations.",
    longDescription: "Prepare for the English section of GL and CEM 11+ exams. Our practice covers reading comprehension with age-appropriate passages, grammar and punctuation rules, commonly misspelt words, and vocabulary building — all with detailed explanations.",
    topics: [
      {
        slug: "comprehension",
        label: "Comprehension",
        description: "11+ comprehension practice — read passages and answer inference, retrieval and vocabulary questions.",
        longDescription: "Comprehension is the highest-weighted section in most 11+ English papers. Practise reading fiction and non-fiction passages and answering literal, inferential, and evaluative questions. Learn the PEE technique (Point, Evidence, Explain) for full-mark answers.",
        keySkills: [
          "Finding evidence in the text (retrieval questions)",
          "Reading between the lines (inference)",
          "Understanding vocabulary in context",
          "Identifying the author's purpose and tone",
          "Using PEE: Point, Evidence, Explain",
        ],
        examTips: [
          "Skim the questions BEFORE reading the passage — then you know what to look for.",
          "Always quote from the text to support your answer.",
          "For 'How does the author…' questions, focus on language techniques like similes, metaphors, and powerful verbs.",
        ],
        sampleQuestion: {
          question: "In the passage, the author describes the forest as 'a cathedral of ancient oaks.' What does this suggest about the forest?",
          answer: "It suggests the forest is grand, old, and inspires a sense of awe, similar to a cathedral.",
          explanation: "The metaphor 'cathedral' implies size, age, and reverence. The adjective 'ancient' reinforces how old the trees are.",
        },
      },
      {
        slug: "grammar",
        label: "Grammar & Punctuation",
        description: "11+ grammar practice — sentence structure, word classes, punctuation and common errors.",
        longDescription: "Grammar and punctuation questions test knowledge of sentence structure, word classes (nouns, verbs, adjectives, adverbs), tenses, active and passive voice, clauses, and correct punctuation — including apostrophes, colons, semicolons, and speech marks.",
        keySkills: [
          "Identifying word classes (nouns, verbs, adjectives, adverbs, pronouns)",
          "Using correct tenses consistently",
          "Punctuating speech, lists, and clauses",
          "Understanding active vs passive voice",
          "Spotting and correcting common grammatical errors",
        ],
        examTips: [
          "Read the sentence aloud in your head — does it sound right?",
          "Apostrophes: it's = it is. Its = belonging to it. This trips up most students.",
          "For punctuation questions, remember that commas separate items in a list and clauses in a sentence.",
        ],
        sampleQuestion: {
          question: "Which sentence uses the correct punctuation? A) The dogs bone was buried. B) The dog's bone was buried. C) The dogs' bone was buried.",
          answer: "B) The dog's bone was buried.",
          explanation: "One dog owns the bone, so the apostrophe goes before the 's' — dog's. 'Dogs'' would mean multiple dogs sharing one bone.",
        },
      },
      {
        slug: "spelling",
        label: "Spelling",
        description: "11+ spelling practice — commonly misspelt words, spelling rules and patterns for exam success.",
        longDescription: "Spelling questions appear in both GL and CEM papers. Master the most commonly tested words, learn key spelling rules (i before e, doubling consonants, silent letters), and practise identifying misspelt words in sentences.",
        keySkills: [
          "Year 5/6 statutory spelling words",
          "Spelling rules: i before e, doubling consonants",
          "Silent letters (knife, psychology, pneumonia)",
          "Homophones (there/their/they're, weather/whether)",
          "Common prefixes and suffixes",
        ],
        examTips: [
          "Learn the top 100 most commonly misspelt words — they come up repeatedly.",
          "Look, say, cover, write, check — the classic method works.",
          "Break long words into syllables: un-for-tu-nate-ly.",
        ],
        sampleQuestion: {
          question: "Which word is spelt correctly? A) neccessary B) necessary C) neccesary D) necesary",
          answer: "B) necessary",
          explanation: "Remember: one Collar, two Socks — one 'c', two 's's: ne-CES-SA-ry.",
        },
      },
      {
        slug: "vocabulary",
        label: "Vocabulary",
        description: "11+ vocabulary practice — synonyms, antonyms, word meanings and vocabulary in context.",
        longDescription: "A strong vocabulary is essential for both the English and Verbal Reasoning sections of the 11+. Practise identifying synonyms and antonyms, understanding words from context, and learning word roots, prefixes and suffixes to decode unfamiliar words.",
        keySkills: [
          "Synonyms (words with similar meanings)",
          "Antonyms (words with opposite meanings)",
          "Working out word meanings from context",
          "Common prefixes (un-, re-, pre-, dis-, mis-)",
          "Common suffixes (-tion, -ful, -less, -able, -ment)",
        ],
        examTips: [
          "If you don't know a word, break it into parts — the prefix or suffix often gives a clue.",
          "Read widely — novels, newspapers, and non-fiction all build vocabulary naturally.",
          "Keep a vocabulary notebook — write the word, meaning, and a sentence using it.",
        ],
        sampleQuestion: {
          question: "What is a synonym for 'reluctant'?",
          answer: "Unwilling (also: hesitant, disinclined)",
          explanation: "Reluctant means not wanting to do something. 'Un-willing' uses the prefix 'un-' (not) + willing.",
        },
      },
    ],
  },
  "verbal-reasoning": {
    label: "Verbal Reasoning",
    slug: "verbal-reasoning",
    description: "11+ Verbal Reasoning practice — word patterns, analogies, codes and logic puzzles with explanations.",
    longDescription: "Verbal Reasoning (VR) tests are a core part of GL 11+ exams. Our practice covers all major VR question types including hidden words, letter sequences, word analogies, code-cracking, and word–number puzzles — with strategies for each type.",
    topics: [
      {
        slug: "word-patterns",
        label: "Word Patterns",
        description: "11+ word pattern practice — hidden words, letter sequences, codes and letter puzzles.",
        longDescription: "Word pattern questions test the ability to spot hidden words within sentences, complete letter sequences, decode word–number codes, and rearrange letters to form words. These are among the most common VR question types in GL papers.",
        keySkills: [
          "Finding hidden words across two or more words",
          "Completing letter sequences (alphabetical patterns)",
          "Decoding word–letter and word–number codes",
          "Anagrams — rearranging letters to form words",
          "Compound words and word-within-a-word",
        ],
        examTips: [
          "For hidden words, look at the END of one word and the START of the next.",
          "For letter sequences, write out the alphabet and count the gaps.",
          "Practise these regularly — speed comes from familiarity with the patterns.",
        ],
        sampleQuestion: {
          question: "Find the four-letter word hidden across two words: 'the ARCH enemy'",
          answer: "ARCH (hidden in 'the ARCH enemy')",
          explanation: "Look at where 'the' ends and 'arch' begins — the letters A-R-C-H span across the gap.",
        },
      },
      {
        slug: "analogies",
        label: "Analogies",
        description: "11+ analogy practice — word relationships, 'is to' questions and verbal connections.",
        longDescription: "Analogy questions test the ability to identify relationships between words and apply the same relationship to a new pair. Common relationships include synonyms, antonyms, part-to-whole, cause-and-effect, and category membership.",
        keySkills: [
          "Identifying the relationship between word pairs",
          "Synonym and antonym relationships",
          "Part-to-whole relationships (page is to book as…)",
          "Function relationships (pen is to write as…)",
          "Degree relationships (warm is to hot as…)",
        ],
        examTips: [
          "Always state the relationship in words first: 'A is a type of B' or 'A is the opposite of B'.",
          "If more than one answer seems right, pick the one with the most precise relationship.",
          "A strong vocabulary helps enormously — learn new words every week.",
        ],
        sampleQuestion: {
          question: "Puppy is to dog as kitten is to ___?",
          answer: "Cat",
          explanation: "A puppy is a young dog. Following the same pattern: a kitten is a young cat.",
        },
      },
      {
        slug: "word-codes",
        label: "Word Codes",
        description: "11+ word code practice — letter-number codes, substitution ciphers and coded words.",
        longDescription: "Word code questions give you a code for one or more words and ask you to apply the same code to encode or decode another word. They test logical thinking and the ability to spot letter-number relationships.",
        keySkills: [
          "Decoding letter-number substitutions",
          "Encoding words using a given code",
          "Spotting patterns in code tables",
          "Working with shifted alphabets",
          "Comparing coded and uncoded words to crack the system",
        ],
        examTips: [
          "Write out the alphabet with numbers 1–26 underneath — it saves time.",
          "Compare coded words letter by letter to find the rule.",
          "Check your decoded word makes sense as a real word.",
        ],
        sampleQuestion: {
          question: "If CAT = 3-1-20, what is DOG?",
          answer: "4-15-7",
          explanation: "Each letter is replaced by its position in the alphabet: D=4, O=15, G=7.",
        },
      },
      {
        slug: "odd-one-out-vr",
        label: "Odd One Out",
        description: "11+ odd one out practice — find the word that doesn't belong in a group of five.",
        longDescription: "Odd-one-out questions present four or five words and ask you to identify which one does not fit. The connection might be meaning, word class, number of letters, or another pattern.",
        keySkills: [
          "Identifying common themes or categories",
          "Spotting synonyms and antonyms within groups",
          "Recognising word-class differences (noun, verb, adjective)",
          "Noticing spelling or letter patterns",
          "Eliminating to find the misfit",
        ],
        examTips: [
          "First, try to find what four of the five words have in common.",
          "Think about meaning first, then word class, then letter patterns.",
          "If two words seem like they could be the odd one out, the more specific connection is usually the answer.",
        ],
        sampleQuestion: {
          question: "Which is the odd one out? apple, banana, carrot, grape, orange",
          answer: "carrot",
          explanation: "Apple, banana, grape and orange are all fruits. Carrot is a vegetable.",
        },
      },
      {
        slug: "cloze",
        label: "Cloze (Missing Words)",
        description: "11+ cloze practice — complete sentences by choosing the correct missing word.",
        longDescription: "Cloze questions present a sentence with a blank and ask you to choose or work out the missing word. They test vocabulary, grammar, and contextual understanding.",
        keySkills: [
          "Using context clues to determine the missing word",
          "Checking grammatical agreement (tense, number)",
          "Considering meaning and sentence flow",
          "Using prefixes and suffixes as clues",
          "Reading the whole sentence before choosing",
        ],
        examTips: [
          "Read the whole sentence first, then consider what type of word is missing (noun, verb, adjective).",
          "Try each option in the gap and read aloud in your head — does it make sense?",
          "Look for grammar clues: 'an' before vowels, verb tenses matching the rest of the sentence.",
        ],
        sampleQuestion: {
          question: "The children were _____ to hear that the trip had been cancelled. (delighted / dismayed / amused / fascinated)",
          answer: "dismayed",
          explanation: "A cancelled trip is bad news, so 'dismayed' (upset/disappointed) fits. The other options express positive feelings.",
        },
      },
      {
        slug: "logic-vr",
        label: "Logic & Deduction",
        description: "11+ logic practice — drawing conclusions from statements and solving verbal logic puzzles.",
        longDescription: "Logic and deduction questions give you two or three statements and ask you to draw a conclusion. They test the ability to reason logically and identify what must be true, might be true, or cannot be true.",
        keySkills: [
          "Identifying what must be true from given statements",
          "Spotting what cannot be true (contradictions)",
          "Ordering items based on given clues",
          "If-then reasoning",
          "Distinguishing 'must be true' from 'might be true'",
        ],
        examTips: [
          "Read each statement carefully — don't assume anything that isn't stated.",
          "Draw diagrams or use a table to organise the information.",
          "'All A are B' does NOT mean 'All B are A'.",
        ],
        sampleQuestion: {
          question: "All roses are flowers. Some flowers are red. Which must be true? A) All roses are red B) Some roses are red C) Some flowers are roses",
          answer: "C) Some flowers are roses",
          explanation: "If all roses are flowers, then at least some flowers must be roses. We can't conclude anything about the colour of roses from these statements.",
        },
      },
      {
        slug: "letter-sequences",
        label: "Letter Sequences",
        description: "11+ letter sequence practice — find the next letters in alphabet-based patterns.",
        longDescription: "Letter sequence questions present a pattern of letters and ask you to find the next one or two letters. Patterns may involve skipping letters, alternating directions, or combining two interleaved sequences.",
        keySkills: [
          "Counting forward and backward through the alphabet",
          "Identifying skip patterns (every 2nd letter, every 3rd, etc.)",
          "Spotting interleaved (alternating) sequences",
          "Converting letters to numbers to find the pattern",
          "Recognising reversed or mirrored sequences",
        ],
        examTips: [
          "Write out the alphabet and number each letter 1–26.",
          "Calculate the gap between consecutive letters — is it constant or changing?",
          "Check if odd-positioned and even-positioned letters form separate patterns.",
        ],
        sampleQuestion: {
          question: "What comes next? A, C, E, G, ___",
          answer: "I",
          explanation: "The letters skip one each time: A(1), C(3), E(5), G(7), I(9). Each increases by 2.",
        },
      },
      {
        slug: "compound-words",
        label: "Compound Words",
        description: "11+ compound word practice — combine two words to make a new word.",
        longDescription: "Compound word questions ask you to find a word that can join with two given words to make two new compound words. For example: 'sun' can follow 'down' (sundown) and precede 'light' (sunlight).",
        keySkills: [
          "Recognising common compound words",
          "Finding a word that links two given words",
          "Testing words as prefixes and suffixes",
          "Building vocabulary of compound words",
          "Thinking flexibly about word combinations",
        ],
        examTips: [
          "Try the word at the end of the first word and the start of the second.",
          "Say each combination aloud — does it sound like a real word?",
          "Common linking words: light, fire, water, book, man, back, out, up, down.",
        ],
        sampleQuestion: {
          question: "Find a word that completes both: fire ___ man",
          answer: "work",
          explanation: "firework and workman are both real compound words. The linking word is 'work'.",
        },
      },
    ],
  },
  "non-verbal-reasoning": {
    label: "Non-Verbal Reasoning",
    slug: "non-verbal-reasoning",
    description: "11+ Non-Verbal Reasoning practice — shape sequences, pattern recognition and spatial puzzles.",
    longDescription: "Non-Verbal Reasoning (NVR) tests pattern recognition and spatial awareness using shapes and diagrams. Our practice covers shape sequences, odd-one-out, codes, reflection, rotation, and paper folding — key question types in GL and CEM 11+ exams.",
    topics: [
      {
        slug: "sequences",
        label: "Sequences & Patterns",
        description: "11+ shape sequence practice — find the next shape, spot the pattern and identify transformations.",
        longDescription: "Shape sequence questions ask you to identify the pattern in a series of shapes and find the next one. Patterns may involve rotation, reflection, size changes, shading, number of sides, or position changes. This is the most common NVR question type.",
        keySkills: [
          "Identifying rotation patterns (quarter turns, half turns)",
          "Spotting reflection (horizontal and vertical)",
          "Tracking size changes (growing, shrinking)",
          "Shading patterns (black, white, grey, striped)",
          "Position changes (moving clockwise, alternating)",
        ],
        examTips: [
          "Look at each element separately — track what happens to each shape, line or shading from step to step.",
          "Common patterns: rotate 90°, alternate between two states, add one more side each time.",
          "If stuck, compare the first and third shapes — the pattern often repeats every two steps.",
        ],
        sampleQuestion: {
          question: "A triangle points up, then right, then down. Where does it point next?",
          answer: "Left",
          explanation: "The triangle rotates 90° clockwise each time: up → right → down → left.",
        },
      },
      {
        slug: "odd-one-out-nvr",
        label: "Odd One Out",
        description: "11+ NVR odd one out practice — find the shape that doesn't fit the group.",
        longDescription: "Odd-one-out questions show five shapes and ask you to identify which one is different. The difference might be in the number of sides, shading, rotation, symmetry, or a combination of features.",
        keySkills: [
          "Comparing shapes systematically (sides, angles, shading)",
          "Spotting differences in rotation or orientation",
          "Identifying symmetry differences",
          "Checking enclosed vs open shapes",
          "Noticing the number and position of internal elements",
        ],
        examTips: [
          "Check each feature one at a time: number of sides, shading, size, orientation, internal lines.",
          "Four shapes will share a common rule — the odd one breaks it.",
          "If nothing jumps out, try grouping the shapes into pairs to see which one is left over.",
        ],
        sampleQuestion: {
          question: "Four shapes are pentagons. One is a hexagon. Which is the odd one out?",
          answer: "The hexagon",
          explanation: "A pentagon has 5 sides, a hexagon has 6. The hexagon doesn't share the same number of sides.",
        },
      },
      {
        slug: "analogies-nvr",
        label: "Shape Analogies",
        description: "11+ NVR shape analogies practice — apply a rule from one pair of shapes to another.",
        longDescription: "Shape analogy questions show you a pair of shapes with a transformation (e.g. the shape gets bigger and turns black), then ask you to apply the same transformation to a new shape and choose the result from five options.",
        keySkills: [
          "Identifying the transformation between shape pairs",
          "Applying size changes, shading changes, and rotations",
          "Tracking multiple changes at once",
          "Spotting additions or removals of elements",
          "Checking the answer matches ALL changes, not just one",
        ],
        examTips: [
          "List every difference between the first pair: size, colour, rotation, added lines, etc.",
          "Apply ALL changes to the new shape — most wrong answers only apply some.",
          "If two options look right, go back and check for a subtle change you missed.",
        ],
        sampleQuestion: {
          question: "A white circle becomes a black circle. A white square becomes…?",
          answer: "A black square",
          explanation: "The rule is: the shape stays the same but changes from white to black. Apply this to the square.",
        },
      },
      {
        slug: "codes-nvr",
        label: "Shape Codes",
        description: "11+ NVR shape codes practice — crack codes based on shape features like size, shading and sides.",
        longDescription: "Shape code questions assign letter or number codes to shapes based on their features (e.g. A = big, B = small; X = black, Y = white). You must work out the code system and apply it to a new shape.",
        keySkills: [
          "Identifying which features each code letter represents",
          "Comparing coded shapes to find the rule",
          "Applying codes to new shapes",
          "Working with 2- and 3-letter codes",
          "Checking all features match the assigned code",
        ],
        examTips: [
          "Compare shapes that share one code letter — the feature they share is what that letter means.",
          "Common coded features: shape type, size, shading, number of sides, rotation.",
          "Write down what each letter means as you work it out.",
        ],
        sampleQuestion: {
          question: "A large black triangle is coded AX. A small black triangle is coded BX. What does A mean?",
          answer: "Large",
          explanation: "Both shapes are black triangles, but one is large (AX) and one is small (BX). The first letter codes size: A = large, B = small.",
        },
      },
      {
        slug: "reflection-rotation",
        label: "Reflection & Rotation",
        description: "11+ NVR reflection and rotation practice — mirror images and rotated shapes.",
        longDescription: "Reflection questions ask you to identify the mirror image of a shape along a horizontal or vertical line. Rotation questions ask which option shows a shape turned by 90°, 180°, or 270°. These test spatial visualisation skills.",
        keySkills: [
          "Identifying horizontal and vertical reflections",
          "Spotting 90°, 180° and 270° rotations",
          "Distinguishing reflection from rotation",
          "Tracking asymmetric details (e.g. a notch, a dot) through transformations",
          "Using tracing or mental imagery to check answers",
        ],
        examTips: [
          "In a reflection, the shape flips — left becomes right (or top becomes bottom).",
          "In a rotation, the shape turns — everything moves together, nothing flips.",
          "Focus on one asymmetric detail (like a small dot) to eliminate wrong answers quickly.",
        ],
        sampleQuestion: {
          question: "A letter 'b' is reflected in a vertical mirror. What does it look like?",
          answer: "d",
          explanation: "Reflecting 'b' in a vertical line swaps left and right, turning it into 'd'.",
        },
      },
      {
        slug: "paper-folding",
        label: "Paper Folding",
        description: "11+ NVR paper folding practice — predict what a folded and punched paper looks like unfolded.",
        longDescription: "Paper folding questions show a piece of paper being folded one or more times, then a hole is punched. You must work out what the paper looks like when fully unfolded. This tests spatial reasoning and symmetry understanding.",
        keySkills: [
          "Tracking fold lines and directions",
          "Predicting hole positions after unfolding",
          "Understanding that holes duplicate across fold lines",
          "Working backwards from the final fold to the first",
          "Recognising symmetry created by folds",
        ],
        examTips: [
          "Unfold one step at a time — don't try to do it all at once.",
          "Each fold doubles the number of holes when you unfold.",
          "The holes will be symmetric around the fold line.",
        ],
        sampleQuestion: {
          question: "A square piece of paper is folded in half, then a hole is punched in the centre. How many holes appear when unfolded?",
          answer: "2",
          explanation: "The fold creates two layers. The punch goes through both layers, so when unfolded there are 2 holes, symmetric around the fold line.",
        },
      },
      {
        slug: "cube-nets",
        label: "Cube Nets",
        description: "11+ NVR cube nets practice — match 2D nets to 3D cubes and identify impossible nets.",
        longDescription: "Cube net questions show a flat net (a cross-shaped arrangement of 6 squares with patterns) and ask which 3D cube it would form when folded up. You need to track which faces are adjacent and how patterns rotate when folded.",
        keySkills: [
          "Recognising the 11 valid cube net shapes",
          "Tracking which faces are opposite each other",
          "Predicting how patterns rotate when a net folds",
          "Identifying which faces are adjacent",
          "Eliminating impossible cubes based on opposite faces",
        ],
        examTips: [
          "Opposite faces on a net are never next to each other on the cube — if two faces are separated by exactly one square in a line, they're opposite.",
          "Focus on one or two distinctive faces and check their position relative to each other.",
          "Practise folding nets mentally — it gets much easier with practice.",
        ],
        sampleQuestion: {
          question: "A cube net has a star on one face and a circle on the opposite face. Can the star and circle be seen at the same time on the 3D cube?",
          answer: "No",
          explanation: "Opposite faces of a cube can never be seen at the same time — you can see at most 3 faces at once, and opposite faces are always hidden behind each other.",
        },
      },
      {
        slug: "matrices-nvr",
        label: "Matrices",
        description: "11+ NVR matrices practice — complete the grid by finding the missing shape.",
        longDescription: "Matrix questions show a 3×3 (or 2×2) grid of shapes with one missing. Each row and column follows a rule. You must identify the rules for both rows and columns to find the missing shape from the options.",
        keySkills: [
          "Identifying patterns across rows",
          "Identifying patterns down columns",
          "Checking that the answer satisfies BOTH row and column rules",
          "Spotting overlapping, combining, or subtracting patterns",
          "Tracking multiple features (shape, size, shading, position) independently",
        ],
        examTips: [
          "Check rows first, then columns — the answer must fit both.",
          "Common matrix rules: each row contains all three shapes/shadings, elements rotate position, elements combine or cancel out.",
          "If stuck, use elimination — test each option against the row AND column rule.",
        ],
        sampleQuestion: {
          question: "In a 3×3 grid, each row has a circle, square, and triangle. The bottom-right cell is empty. The bottom row has a circle and square. What goes in the empty cell?",
          answer: "Triangle",
          explanation: "Each row must contain all three shapes. The bottom row already has a circle and square, so the missing shape is a triangle.",
        },
      },
    ],
  },
};

export function getSubjectSeo(slug: string) {
  return SUBJECT_SEO[slug] || null;
}

export function getTopicSeo(subjectSlug: string, topicSlug: string) {
  const subject = SUBJECT_SEO[subjectSlug];
  if (!subject) return null;
  const topic = subject.topics.find(t => t.slug === topicSlug);
  if (!topic) return null;
  return { subject, topic };
}

export function getAllSubjectSlugs() {
  return Object.keys(SUBJECT_SEO);
}

export function getAllTopicPaths() {
  const paths: { subject: string; topic: string }[] = [];
  for (const [subjectSlug, subject] of Object.entries(SUBJECT_SEO)) {
    for (const topic of subject.topics) {
      paths.push({ subject: subjectSlug, topic: topic.slug });
    }
  }
  return paths;
}
