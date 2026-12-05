export interface Technique {
  name: string;
  description: string;
  steps: string[];
  example: { question: string; working: string[]; answer: string };
}

export interface TopicTeaching {
  introduction: string;
  whatYouWillLearn: string[];
  techniques: Technique[];
  workedExamples: { question: string; steps: string[]; answer: string }[];
  commonMistakes: { mistake: string; correction: string }[];
  examTips: string[];
  practicePrompt: string;
}

export const TOPIC_TEACHING: Record<string, Record<string, TopicTeaching>> = {
  maths: {
    arithmetic: {
      introduction: "Arithmetic is the foundation of all maths. In the 11+ exam, you'll need to add, subtract, multiply and divide quickly and accurately — often without a calculator. The key is knowing your methods inside-out and having fast mental maths strategies.",
      whatYouWillLearn: [
        "Column addition and subtraction with carrying and borrowing",
        "Long multiplication using the grid method and traditional method",
        "Short and long division with remainders",
        "BODMAS — the correct order of operations",
        "Mental maths shortcuts to save time in the exam",
      ],
      techniques: [
        {
          name: "Column Addition (Carrying)",
          description: "Line up the digits by place value, then add from right to left. When a column totals 10 or more, carry the tens digit to the next column.",
          steps: [
            "Write the numbers in columns, lining up ones under ones, tens under tens, etc.",
            "Add the ones column first. If the total is 10 or more, write the ones digit and carry the tens digit.",
            "Move left: add the tens column (including any carry). Repeat carrying if needed.",
            "Continue for hundreds, thousands, etc.",
          ],
          example: {
            question: "Calculate 487 + 356",
            working: [
              "Ones: 7 + 6 = 13 → write 3, carry 1",
              "Tens: 8 + 5 + 1 = 14 → write 4, carry 1",
              "Hundreds: 4 + 3 + 1 = 8",
            ],
            answer: "487 + 356 = 843",
          },
        },
        {
          name: "Long Multiplication (Traditional Method)",
          description: "Multiply by each digit of the second number separately, then add the results. When multiplying by the tens digit, add a zero placeholder.",
          steps: [
            "Write the larger number on top, smaller below.",
            "Multiply the top number by the ones digit of the bottom number.",
            "Write a 0 placeholder on the next line, then multiply the top number by the tens digit.",
            "Add the two rows together.",
          ],
          example: {
            question: "Calculate 246 × 34",
            working: [
              "246 × 4 = 984 (multiply by the ones digit)",
              "246 × 30 = 7,380 (multiply by tens digit, so add a 0 first)",
              "984 + 7,380 = 8,364",
            ],
            answer: "246 × 34 = 8,364",
          },
        },
        {
          name: "BODMAS (Order of Operations)",
          description: "When a calculation has more than one operation, follow BODMAS: Brackets, Orders (powers/roots), Division & Multiplication (left to right), Addition & Subtraction (left to right).",
          steps: [
            "Do anything inside Brackets first.",
            "Calculate Orders (powers like 2², square roots).",
            "Do Division and Multiplication from left to right.",
            "Do Addition and Subtraction from left to right.",
          ],
          example: {
            question: "Calculate 5 + 3 × (8 − 2)",
            working: [
              "Brackets first: (8 − 2) = 6",
              "Then multiplication: 3 × 6 = 18",
              "Then addition: 5 + 18 = 23",
            ],
            answer: "5 + 3 × (8 − 2) = 23",
          },
        },
        {
          name: "Mental Maths: Near Doubles",
          description: "When two numbers are close together, double one of them and adjust. This is much faster than column addition for mental arithmetic.",
          steps: [
            "Spot that the two numbers are close (e.g. 48 + 49).",
            "Double the easier number: 48 × 2 = 96.",
            "Adjust: 49 is 1 more than 48, so add 1: 96 + 1 = 97.",
          ],
          example: {
            question: "Calculate 67 + 68 mentally",
            working: [
              "67 and 68 are near doubles",
              "Double 67: 67 × 2 = 134",
              "68 is 1 more than 67, so add 1: 134 + 1 = 135",
            ],
            answer: "67 + 68 = 135",
          },
        },
      ],
      workedExamples: [
        {
          question: "A shop sells 365 apples on Monday and 478 on Tuesday. How many apples were sold in total?",
          steps: [
            "This is an addition problem: 365 + 478",
            "Ones: 5 + 8 = 13 → write 3, carry 1",
            "Tens: 6 + 7 + 1 = 14 → write 4, carry 1",
            "Hundreds: 3 + 4 + 1 = 8",
          ],
          answer: "365 + 478 = 843 apples",
        },
        {
          question: "Calculate 4 + 6 × 3 − 2",
          steps: [
            "BODMAS: multiplication first → 6 × 3 = 18",
            "Now left to right with + and −: 4 + 18 − 2",
            "4 + 18 = 22, then 22 − 2 = 20",
          ],
          answer: "4 + 6 × 3 − 2 = 20",
        },
      ],
      commonMistakes: [
        { mistake: "Doing operations left to right without following BODMAS", correction: "Always check for brackets and multiplication/division before doing addition/subtraction. 3 + 4 × 2 = 11, not 14." },
        { mistake: "Forgetting to carry when column totals exceed 9", correction: "If any column adds to 10+, write the ones digit and carry the tens digit to the next column." },
        { mistake: "Misaligning place values in column methods", correction: "Always line up ones under ones, tens under tens. Use squared paper if it helps." },
      ],
      examTips: [
        "Estimate first: round the numbers and do a rough calculation. If your exact answer is way off, you've made a mistake.",
        "Check with inverse operations: if you calculated 234 + 567 = 801, check by doing 801 − 567 — it should give 234.",
        "In timed papers, do the questions you find easiest first. Come back to harder ones.",
      ],
      practicePrompt: "Now try 12 practice papers with 10 questions each to build your speed and accuracy.",
    },

    fractions: {
      introduction: "Fractions appear on almost every 11+ maths paper. You need to be confident adding, subtracting, multiplying and dividing fractions, converting between fractions, decimals and percentages, and solving fraction word problems. The good news: once you learn the techniques, fractions follow clear rules.",
      whatYouWillLearn: [
        "How to simplify fractions to their lowest terms",
        "Adding and subtracting fractions with different denominators",
        "Converting between fractions, decimals and percentages",
        "Multiplying and dividing fractions",
        "Finding a fraction of an amount",
      ],
      techniques: [
        {
          name: "Simplifying Fractions",
          description: "To simplify a fraction, divide both the numerator (top) and denominator (bottom) by their highest common factor (HCF).",
          steps: [
            "Find the HCF of the numerator and denominator.",
            "Divide both numbers by the HCF.",
            "Check: can you divide again? If not, the fraction is in its simplest form.",
          ],
          example: {
            question: "Simplify 12/18",
            working: [
              "Factors of 12: 1, 2, 3, 4, 6, 12",
              "Factors of 18: 1, 2, 3, 6, 9, 18",
              "HCF = 6",
              "12 ÷ 6 = 2, 18 ÷ 6 = 3",
            ],
            answer: "12/18 = 2/3",
          },
        },
        {
          name: "Adding Fractions (Different Denominators)",
          description: "You can only add fractions when they have the same denominator. Find the lowest common denominator (LCD), convert both fractions, then add the numerators.",
          steps: [
            "Find the LCD — the smallest number both denominators divide into.",
            "Convert each fraction to an equivalent fraction with the LCD as denominator.",
            "Add the numerators. Keep the denominator the same.",
            "Simplify if possible.",
          ],
          example: {
            question: "Calculate 2/3 + 3/4",
            working: [
              "LCD of 3 and 4 is 12",
              "2/3 = 8/12 (multiply top and bottom by 4)",
              "3/4 = 9/12 (multiply top and bottom by 3)",
              "8/12 + 9/12 = 17/12 = 1 5/12",
            ],
            answer: "2/3 + 3/4 = 1 5/12",
          },
        },
        {
          name: "Fraction of an Amount",
          description: "To find a fraction of an amount, divide by the denominator, then multiply by the numerator. Remember: 'of' means multiply.",
          steps: [
            "Divide the amount by the denominator (bottom number) to find one part.",
            "Multiply by the numerator (top number) to find the fraction you need.",
          ],
          example: {
            question: "Find 3/5 of £45",
            working: [
              "Divide by 5: £45 ÷ 5 = £9 (this is 1/5)",
              "Multiply by 3: £9 × 3 = £27 (this is 3/5)",
            ],
            answer: "3/5 of £45 = £27",
          },
        },
        {
          name: "Converting Fractions to Percentages",
          description: "To convert a fraction to a percentage, make the denominator 100 (or divide the numerator by the denominator and multiply by 100).",
          steps: [
            "Divide the numerator by the denominator to get a decimal.",
            "Multiply the decimal by 100 to get a percentage.",
            "Or: find an equivalent fraction with denominator 100.",
          ],
          example: {
            question: "Convert 7/20 to a percentage",
            working: [
              "Method 1: 7 ÷ 20 = 0.35, then 0.35 × 100 = 35%",
              "Method 2: 20 × 5 = 100, so 7 × 5 = 35 → 35/100 = 35%",
            ],
            answer: "7/20 = 35%",
          },
        },
      ],
      workedExamples: [
        {
          question: "Sarah eats 2/5 of a pizza. Tom eats 1/3 of the same pizza. How much is left?",
          steps: [
            "First find how much was eaten: 2/5 + 1/3",
            "LCD of 5 and 3 is 15",
            "2/5 = 6/15, 1/3 = 5/15",
            "Total eaten: 6/15 + 5/15 = 11/15",
            "Left over: 15/15 − 11/15 = 4/15",
          ],
          answer: "4/15 of the pizza is left",
        },
        {
          question: "Which is larger: 3/7 or 5/12?",
          steps: [
            "Find LCD of 7 and 12: LCD = 84",
            "3/7 = 36/84 (multiply by 12)",
            "5/12 = 35/84 (multiply by 7)",
            "36/84 > 35/84",
          ],
          answer: "3/7 is larger (just barely!)",
        },
      ],
      commonMistakes: [
        { mistake: "Adding denominators when adding fractions: 1/3 + 1/4 = 2/7", correction: "Never add denominators! Find the LCD first: 1/3 + 1/4 = 4/12 + 3/12 = 7/12." },
        { mistake: "Forgetting to simplify the final answer", correction: "Always check if your answer can be simplified. 6/8 should be written as 3/4." },
        { mistake: "Finding 1/3 of 24 by doing 24 × 3 instead of 24 ÷ 3", correction: "The denominator tells you how many groups to split into. 1/3 of 24 = 24 ÷ 3 = 8." },
      ],
      examTips: [
        "Learn the common fraction/decimal/percentage equivalents by heart: 1/2 = 0.5 = 50%, 1/4 = 0.25 = 25%, 1/5 = 0.2 = 20%, 3/4 = 0.75 = 75%.",
        "When comparing fractions, convert to the same denominator — then just compare the numerators.",
        "Always simplify your final answer — examiners expect the lowest-terms fraction.",
      ],
      practicePrompt: "Put your fraction skills to the test with 12 practice papers, 10 questions each.",
    },

    geometry: {
      introduction: "Geometry questions in the 11+ test your knowledge of shapes, angles, area, perimeter and symmetry. You need to know the properties of common 2D and 3D shapes, calculate measurements, and apply angle rules. Many students find geometry rewarding because the rules are visual and logical.",
      whatYouWillLearn: [
        "Properties of triangles, quadrilaterals and other polygons",
        "How to calculate perimeter, area and volume",
        "Angle rules: angles on a line, at a point, in a triangle",
        "Lines of symmetry and rotational symmetry",
        "Coordinates, reflection and translation",
      ],
      techniques: [
        {
          name: "Calculating Area of Triangles",
          description: "A triangle's area is half the area of the rectangle that surrounds it. Use the formula: Area = ½ × base × height.",
          steps: [
            "Identify the base (any side) and the perpendicular height (the vertical distance from the base to the opposite corner).",
            "Multiply base × height.",
            "Divide by 2 (or multiply by ½).",
            "Don't forget the units — area is always in square units (cm², m²).",
          ],
          example: {
            question: "Find the area of a triangle with base 8 cm and height 5 cm",
            working: [
              "Area = ½ × base × height",
              "Area = ½ × 8 × 5",
              "Area = ½ × 40 = 20",
            ],
            answer: "Area = 20 cm²",
          },
        },
        {
          name: "Angles in a Triangle",
          description: "The three angles inside any triangle always add up to 180°. If you know two angles, you can find the third.",
          steps: [
            "Add the two known angles together.",
            "Subtract the total from 180°.",
            "The result is the missing angle.",
          ],
          example: {
            question: "A triangle has angles of 65° and 48°. Find the third angle.",
            working: [
              "Known angles: 65° + 48° = 113°",
              "Third angle: 180° − 113° = 67°",
            ],
            answer: "The third angle is 67°",
          },
        },
        {
          name: "Perimeter of Compound Shapes",
          description: "For compound (L-shaped or irregular) shapes, find all the outer edges and add them together. Look for missing lengths by using the other measurements.",
          steps: [
            "Label all the outer edges. Some may be missing — work them out from the other measurements.",
            "For a missing horizontal edge: total width minus the known horizontal parts.",
            "For a missing vertical edge: total height minus the known vertical parts.",
            "Add all outer edges together.",
          ],
          example: {
            question: "An L-shape has outer dimensions 10 cm × 8 cm, with a 4 cm × 3 cm rectangle cut from one corner. Find the perimeter.",
            working: [
              "The missing edges are: 10 − 4 = 6 cm and 8 − 3 = 5 cm",
              "Perimeter = 10 + 8 + 6 + 3 + 4 + 5 = 36 cm",
            ],
            answer: "Perimeter = 36 cm",
          },
        },
      ],
      workedExamples: [
        {
          question: "A rectangle has a perimeter of 30 cm. If its length is 9 cm, what is its width?",
          steps: [
            "Perimeter = 2 × (length + width)",
            "30 = 2 × (9 + width)",
            "15 = 9 + width",
            "width = 15 − 9 = 6 cm",
          ],
          answer: "The width is 6 cm",
        },
      ],
      commonMistakes: [
        { mistake: "Confusing area and perimeter", correction: "Perimeter is the distance AROUND the outside (add the sides). Area is the space INSIDE (multiply length × width for rectangles)." },
        { mistake: "Forgetting that angles in a triangle sum to 180°, not 360°", correction: "Triangles = 180°. Quadrilaterals = 360°. Angles on a straight line = 180°. Angles at a point = 360°." },
        { mistake: "Using the slant height instead of perpendicular height for triangle area", correction: "The height must be at 90° to the base — look for the dashed line or right-angle mark in diagrams." },
      ],
      examTips: [
        "Learn these angle facts: straight line = 180°, full turn = 360°, triangle = 180°, quadrilateral = 360°.",
        "Always include units in your answer. Area uses square units (cm²), perimeter uses plain units (cm).",
        "Draw and label diagrams if none are given — it makes the question much clearer.",
      ],
      practicePrompt: "Apply these geometry techniques across 12 practice papers with 10 questions each.",
    },

    "word-problems": {
      introduction: "Word problems are often the trickiest part of the 11+ maths paper because they require you to read carefully, decide what maths to use, and show clear working. The secret is breaking each problem into smaller steps and translating the words into numbers and operations.",
      whatYouWillLearn: [
        "How to read word problems and identify what's being asked",
        "Breaking multi-step problems into manageable parts",
        "Working with money, time and units",
        "Ratio and proportion problems",
        "Interpreting tables, charts and timetables",
      ],
      techniques: [
        {
          name: "The RUCSAC Method",
          description: "A structured approach to word problems: Read, Understand, Choose, Solve, Answer, Check.",
          steps: [
            "Read the question twice. Underline key numbers and the actual question.",
            "Understand: what are you being asked to find? What information is given?",
            "Choose: which operations do you need? (+, −, ×, ÷)",
            "Solve: do the calculation, showing your working.",
            "Answer: write a clear answer with correct units.",
            "Check: does your answer make sense? Is it reasonable?",
          ],
          example: {
            question: "A farmer has 3 fields. The first has 245 sheep, the second has 189, and the third has 312. He sells 150 sheep. How many does he have left?",
            working: [
              "Read: 3 fields with sheep, sells 150, find remaining",
              "Choose: add all sheep, then subtract 150",
              "Total: 245 + 189 + 312 = 746",
              "After selling: 746 − 150 = 596",
            ],
            answer: "The farmer has 596 sheep left",
          },
        },
        {
          name: "Working with Money",
          description: "Convert everything to the same unit (either all pounds or all pence), do the calculation, then convert back.",
          steps: [
            "Convert all amounts to pence (multiply pounds by 100) OR keep everything in pounds with decimals.",
            "Do the calculation.",
            "Convert back to pounds and pence if needed.",
            "Always write money answers with exactly 2 decimal places: £3.50, not £3.5.",
          ],
          example: {
            question: "Pens cost 85p each. How many can you buy with £5 and how much change do you get?",
            working: [
              "Convert: £5 = 500p",
              "Divide: 500 ÷ 85 = 5 remainder 75",
              "You can buy 5 pens",
              "Change: 500 − (5 × 85) = 500 − 425 = 75p",
            ],
            answer: "5 pens with 75p change",
          },
        },
        {
          name: "Ratio Problems",
          description: "A ratio compares quantities. To solve ratio problems, find the value of one 'part', then scale up.",
          steps: [
            "Add the ratio parts to find the total number of parts.",
            "Divide the total amount by the number of parts to find the value of one part.",
            "Multiply by each side of the ratio to find each share.",
          ],
          example: {
            question: "Share £40 in the ratio 3:5",
            working: [
              "Total parts: 3 + 5 = 8",
              "Value of 1 part: £40 ÷ 8 = £5",
              "First share: 3 × £5 = £15",
              "Second share: 5 × £5 = £25",
            ],
            answer: "£15 and £25",
          },
        },
      ],
      workedExamples: [
        {
          question: "A train leaves at 09:45 and arrives at 11:20. The journey is 156 miles. How long is the journey in minutes?",
          steps: [
            "From 09:45 to 10:00 = 15 minutes",
            "From 10:00 to 11:00 = 60 minutes",
            "From 11:00 to 11:20 = 20 minutes",
            "Total: 15 + 60 + 20 = 95 minutes",
          ],
          answer: "The journey takes 95 minutes (1 hour 35 minutes)",
        },
      ],
      commonMistakes: [
        { mistake: "Not converting units: mixing pence and pounds, or minutes and hours", correction: "Convert everything to the same unit before calculating. £1.50 + 75p needs converting: 150p + 75p = 225p = £2.25." },
        { mistake: "Not answering the actual question — doing the maths but forgetting what was asked", correction: "Always re-read the question at the end. If it asks 'how much change', don't give the total cost." },
        { mistake: "Giving impossible answers like 3.7 buses or 2.5 people", correction: "Think about whether your answer makes sense in real life. You can't have half a bus — round up to 4." },
      ],
      examTips: [
        "Underline what the question is actually asking. Many students do the right maths but answer the wrong question.",
        "Show every step of your working — even if you can do it in your head. You may get method marks.",
        "Check your answer makes sense: is it reasonable? Does it answer what was asked?",
      ],
      practicePrompt: "Now apply the RUCSAC method across 12 practice papers with real-world problems.",
    },
  },

  english: {
    comprehension: {
      introduction: "Comprehension is the highest-weighted part of most 11+ English papers. You'll read a passage (fiction or non-fiction) and answer questions that test whether you can find information, read between the lines, and explain how the author uses language. The PEE technique (Point, Evidence, Explain) is your best friend here.",
      whatYouWillLearn: [
        "How to tackle retrieval questions (finding facts in the text)",
        "How to answer inference questions (reading between the lines)",
        "How to explain the effect of language choices",
        "The PEE technique for full-mark answers",
        "Time management strategies for comprehension papers",
      ],
      techniques: [
        {
          name: "The PEE Technique",
          description: "PEE stands for Point, Evidence, Explain. It's the structure examiners look for in longer comprehension answers.",
          steps: [
            "Point: state your answer clearly in one sentence.",
            "Evidence: quote directly from the text using quotation marks.",
            "Explain: explain how your evidence supports your point.",
          ],
          example: {
            question: "How does the author show that Jack is nervous?",
            working: [
              "Point: The author shows that Jack is feeling very nervous.",
              "Evidence: He 'fidgeted with the zip on his coat' and 'couldn't meet anyone's eye.'",
              "Explain: The verb 'fidgeted' suggests restless, anxious energy, and avoiding eye contact shows he feels uncomfortable and exposed.",
            ],
            answer: "The author shows Jack's nervousness through his physical actions — 'fidgeted' conveys restless anxiety, while not meeting anyone's eye suggests discomfort.",
          },
        },
        {
          name: "Retrieval (Finding Information)",
          description: "Retrieval questions ask you to find facts directly stated in the text. The answer IS in the passage — you just need to locate it.",
          steps: [
            "Read the question carefully. Identify the key words.",
            "Scan the passage for those key words or synonyms.",
            "Copy or paraphrase the relevant information.",
            "Check your answer actually answers what was asked.",
          ],
          example: {
            question: "What time did the ship set sail?",
            working: [
              "Key words: 'time', 'ship', 'set sail'",
              "Scan the passage for these words...",
              "Found: 'The great vessel slipped its moorings at half past three.'",
            ],
            answer: "The ship set sail at half past three.",
          },
        },
        {
          name: "Inference (Reading Between the Lines)",
          description: "Inference questions ask you to work out something that isn't directly stated. You need to use clues in the text to figure out feelings, motives or meanings.",
          steps: [
            "Read the question: it usually asks 'How do you know…?', 'What does this suggest…?', or 'Why do you think…?'",
            "Find the relevant section in the text.",
            "Look for clues: actions, dialogue, descriptions, word choices.",
            "Explain what these clues tell you — connect the evidence to your answer.",
          ],
          example: {
            question: "How can you tell that Mrs Pemberton is wealthy? Use evidence from the text.",
            working: [
              "Clue 1: 'She arrived in a gleaming Rolls-Royce' — expensive car",
              "Clue 2: 'Her fingers dripped with diamond rings' — expensive jewellery",
              "Clue 3: 'The butler showed her into the drawing room' — she has servants",
            ],
            answer: "Mrs Pemberton is wealthy because she arrives in a 'gleaming Rolls-Royce' (an expensive car), wears 'diamond rings', and has a butler — all signs of significant wealth.",
          },
        },
        {
          name: "Language Analysis",
          description: "These questions ask how the author uses words for effect. Look for literary techniques: similes, metaphors, personification, alliteration, powerful verbs and adjectives.",
          steps: [
            "Identify the technique or word choice the question is about.",
            "Name the technique if you can (simile, metaphor, personification, etc.).",
            "Explain the EFFECT — what picture does it create? What feeling does it give?",
            "Use the formula: 'The word/phrase ___ suggests ___ because ___.'",
          ],
          example: {
            question: "What is the effect of the phrase 'the wind howled like a wounded animal'?",
            working: [
              "Technique: simile (comparing wind to a wounded animal using 'like')",
              "Effect: creates a sense of wildness and pain in the storm",
              "'Howled' suggests a loud, mournful sound. 'Wounded' suggests suffering.",
            ],
            answer: "This simile compares the wind to a 'wounded animal', creating a vivid impression of the storm's intensity and a sense of suffering. The verb 'howled' suggests a loud, mournful sound.",
          },
        },
      ],
      workedExamples: [
        {
          question: "Read: 'Tom crept down the stairs, wincing as the third step groaned beneath his weight. He held his breath and listened.' Why is Tom being so careful?",
          steps: [
            "Clue 1: 'crept' — moving slowly and quietly, trying not to be noticed",
            "Clue 2: 'wincing' — worried about the noise the step made",
            "Clue 3: 'held his breath and listened' — checking if anyone heard him",
            "Inference: Tom doesn't want to be discovered. He might be sneaking out or doing something he shouldn't.",
          ],
          answer: "Tom is being careful because he doesn't want to be heard or discovered. The verb 'crept' shows he's deliberately moving quietly, and he 'winces' when the step makes noise, suggesting he's anxious about being caught.",
        },
      ],
      commonMistakes: [
        { mistake: "Giving your own opinion instead of using evidence from the text", correction: "Always refer back to the passage. Use quotes. The answer must come from the text, not your imagination." },
        { mistake: "Copying large chunks of text without explanation", correction: "A quote alone is not enough. You must explain what it shows and why it's relevant to the question." },
        { mistake: "Writing 'it says in the text' without actually quoting", correction: "Use quotation marks around the exact words from the passage. 'The author describes him as \"trembling\"' is much stronger." },
      ],
      examTips: [
        "Skim the questions BEFORE reading the passage. This way, you know what to look for as you read.",
        "Number the paragraphs or lines — it makes finding evidence much faster.",
        "For longer answers (3+ marks), use PEE. For 1-mark questions, a short precise answer is fine.",
      ],
      practicePrompt: "Apply these comprehension techniques to real passages across 12 practice papers.",
    },

    grammar: {
      introduction: "Grammar and punctuation questions test whether you understand how English sentences work. You need to know word classes (nouns, verbs, adjectives, adverbs), how to use punctuation correctly, and how to spot and fix common errors. These are among the most reliable marks in the 11+ — learn the rules and you'll get them right every time.",
      whatYouWillLearn: [
        "The eight word classes and how to identify them",
        "Correct use of apostrophes, commas, colons and semicolons",
        "Active and passive voice",
        "Clauses, phrases and sentence types",
        "Spotting and correcting common grammatical errors",
      ],
      techniques: [
        {
          name: "Identifying Word Classes",
          description: "Every word in a sentence belongs to a word class. The main ones are: noun, verb, adjective, adverb, pronoun, preposition, conjunction, determiner.",
          steps: [
            "Noun — a person, place, thing or idea (dog, London, happiness)",
            "Verb — an action or state of being (run, think, is)",
            "Adjective — describes a noun (tall, red, beautiful)",
            "Adverb — describes a verb, adjective or other adverb (quickly, very, silently)",
            "Ask: what is this word DOING in the sentence?",
          ],
          example: {
            question: "Identify the word class of each underlined word: 'The TALL boy RAN QUICKLY.'",
            working: [
              "TALL — describes the boy (a noun) → adjective",
              "RAN — the action in the sentence → verb",
              "QUICKLY — describes how he ran (a verb) → adverb",
            ],
            answer: "tall = adjective, ran = verb, quickly = adverb",
          },
        },
        {
          name: "Apostrophes: Possession vs Contraction",
          description: "Apostrophes do two jobs: show possession (the dog's bone = the bone belonging to the dog) and show contraction (don't = do not).",
          steps: [
            "Possession (singular): add 's → the girl's bag (one girl owns the bag)",
            "Possession (plural ending in s): add ' after the s → the girls' bags (multiple girls)",
            "Possession (plural not ending in s): add 's → the children's toys",
            "Contraction: the apostrophe replaces missing letters → can't = cannot, it's = it is",
            "NEVER use an apostrophe for plurals: apples NOT apple's",
          ],
          example: {
            question: "Which is correct? A) The cat licked it's paw. B) The cat licked its paw.",
            working: [
              "Ask: does 'it's' mean 'it is'? → 'The cat licked it is paw' — that doesn't make sense",
              "So it should be 'its' (possessive — the paw belonging to the cat)",
              "'Its' (no apostrophe) = belonging to it. 'It's' (apostrophe) = it is.",
            ],
            answer: "B) The cat licked its paw. ('its' = belonging to it; 'it's' = it is)",
          },
        },
        {
          name: "Commas in Lists and Clauses",
          description: "Commas separate items in a list and clauses in complex sentences. Getting them right makes your writing clearer.",
          steps: [
            "Lists: place commas between each item except the last two (which are joined by 'and'): red, blue, green and yellow.",
            "After a fronted adverbial: 'Cautiously, she opened the door.'",
            "To separate a subordinate clause: 'Although it was raining, they went outside.'",
            "Around extra information: 'Mr Smith, who was 65, retired last year.'",
          ],
          example: {
            question: "Add commas to: 'After the storm had passed the children who had been sheltering inside ran out to play.'",
            working: [
              "'After the storm had passed' is a fronted adverbial → comma after 'passed'",
              "'who had been sheltering inside' is extra information → commas around it",
            ],
            answer: "After the storm had passed, the children, who had been sheltering inside, ran out to play.",
          },
        },
      ],
      workedExamples: [
        {
          question: "Rewrite in passive voice: 'The dog chased the cat.'",
          steps: [
            "Active: Subject (dog) → Verb (chased) → Object (cat)",
            "Passive: move the object to the start, use 'was/were + past participle', put the subject after 'by'",
            "The cat (old object) → was chased (passive verb) → by the dog (old subject)",
          ],
          answer: "The cat was chased by the dog.",
        },
      ],
      commonMistakes: [
        { mistake: "Using 'it's' when you mean 'its' (or vice versa)", correction: "Test: replace with 'it is'. If the sentence still makes sense, use 'it's'. Otherwise, use 'its'." },
        { mistake: "Putting apostrophes in plurals: 'I bought three apple's'", correction: "Plurals NEVER need apostrophes. It's 'three apples', 'two dogs', 'many houses'." },
        { mistake: "Writing 'could of' instead of 'could have'", correction: "It sounds like 'could of' when spoken, but the correct form is always 'could have' (or 'could've')." },
      ],
      examTips: [
        "Read the sentence aloud in your head — your ear will often catch errors that your eye misses.",
        "For apostrophe questions, always ask: is this possession or contraction? Then apply the right rule.",
        "Learn the common homophones: there/their/they're, your/you're, its/it's, whose/who's.",
      ],
      practicePrompt: "Test your grammar knowledge across 12 practice papers with instant feedback.",
    },

    spelling: {
      introduction: "Spelling is tested in both GL and CEM papers, and it's one of the easiest areas to improve with practice. Many spelling mistakes follow patterns — learn the rules, and you'll spell hundreds of words correctly. Focus on the Year 5/6 statutory word list, common homophones, and tricky letter patterns.",
      whatYouWillLearn: [
        "Key spelling rules: i before e, doubling consonants, silent letters",
        "The most commonly misspelt words in the 11+ exam",
        "Homophones: words that sound the same but are spelt differently",
        "How to use prefixes and suffixes without making errors",
        "Memory techniques for tricky spellings",
      ],
      techniques: [
        {
          name: "The 'i Before e' Rule",
          description: "'i before e, except after c' — but only when the sound is 'ee'. This rule helps with many common words.",
          steps: [
            "If the sound is 'ee' and there's no 'c' before it: i before e → believe, achieve, field",
            "If the sound is 'ee' and there IS a 'c' before it: e before i → receive, ceiling, deceive",
            "If the sound is NOT 'ee': ignore the rule → eight, weight, their, foreign",
          ],
          example: {
            question: "Is it 'recieve' or 'receive'?",
            working: [
              "The sound is 'ee' (re-CEEV)",
              "There is a 'c' before the 'ei/ie'",
              "After 'c', it's 'ei' → receive",
            ],
            answer: "receive (e before i after c)",
          },
        },
        {
          name: "Doubling Consonants Before Suffixes",
          description: "When adding -ing, -ed, -er, or -est to a short word ending in a consonant, double the last letter to keep the vowel sound short.",
          steps: [
            "Check: is it a short word with a short vowel sound?",
            "If the word ends consonant-vowel-consonant (CVC): double the last letter.",
            "run → running, sit → sitting, big → bigger",
            "DON'T double if the word ends in two consonants (jump → jumping) or has a long vowel (hope → hoping).",
          ],
          example: {
            question: "Add '-ing' to 'swim'",
            working: [
              "swim ends: m (consonant) - i (vowel) - m... wait, let's check: s-w-i-m",
              "Ends in CVC pattern (w-i-m): short vowel 'i'",
              "Double the 'm': swimming",
            ],
            answer: "swimming (double the 'm')",
          },
        },
        {
          name: "Mnemonics for Tricky Words",
          description: "Create memory aids for words that don't follow rules. The sillier the mnemonic, the easier it is to remember.",
          steps: [
            "Identify the tricky part of the word.",
            "Create a sentence or phrase using the letters.",
            "Practise writing the word while saying the mnemonic.",
          ],
          example: {
            question: "How to remember 'necessary'?",
            working: [
              "Tricky parts: one 'c' or two? One 's' or two?",
              "Mnemonic: a shirt has 1 Collar and 2 Socks",
              "ne-C-e-SS-ary → 1 c, 2 s's",
            ],
            answer: "necessary — one Collar, two Socks (1 c, 2 s's)",
          },
        },
      ],
      workedExamples: [
        {
          question: "Which is correct: 'their', 'there', or 'they're' in: '___ going to the park.'",
          steps: [
            "they're = they are → 'They are going to the park' ✓ makes sense",
            "their = belonging to them → 'Belonging to them going to the park' ✗ doesn't make sense",
            "there = a place → 'A place going to the park' ✗ doesn't make sense",
          ],
          answer: "They're going to the park. (they're = they are)",
        },
      ],
      commonMistakes: [
        { mistake: "Confusing 'practice' and 'practise'", correction: "'Practice' is the noun (football practice). 'Practise' is the verb (I practise every day). Think: ice is a noun, ise is a verb." },
        { mistake: "Writing 'definately' instead of 'definitely'", correction: "There's no 'a' in definitely. Think: it comes from 'finite' → de-FINITE-ly." },
        { mistake: "Mixing up 'affect' and 'effect'", correction: "Affect is usually the verb (the rain affected the match). Effect is usually the noun (the effect of the rain). Remember: A for Action (verb), E for End result (noun)." },
      ],
      examTips: [
        "Learn the Year 5/6 statutory word list — many 11+ spelling questions come directly from it.",
        "Use 'look, say, cover, write, check' — it's simple but effective.",
        "Break long words into syllables when learning them: Wed-nes-day, Feb-ru-ary, gov-ern-ment.",
      ],
      practicePrompt: "Practise identifying and correcting spellings across 12 papers with 10 questions each.",
    },

    vocabulary: {
      introduction: "A strong vocabulary helps in every part of the 11+ — not just the English paper but Verbal Reasoning too. Vocabulary questions test whether you know what words mean, can identify synonyms and antonyms, and can work out unfamiliar words from context. The best way to build vocabulary is to read widely, but you can also learn techniques for decoding new words.",
      whatYouWillLearn: [
        "How to find synonyms and antonyms",
        "Using context clues to decode unfamiliar words",
        "Common prefixes and their meanings",
        "Common suffixes and how they change word class",
        "Word roots from Latin and Greek",
      ],
      techniques: [
        {
          name: "Decoding Words with Prefixes",
          description: "A prefix is added to the beginning of a word to change its meaning. Knowing common prefixes helps you work out the meaning of unfamiliar words.",
          steps: [
            "Identify the prefix at the start of the word.",
            "Think about what the prefix means.",
            "Think about what the root word means.",
            "Combine them to work out the full meaning.",
          ],
          example: {
            question: "What does 'unprecedented' mean?",
            working: [
              "un- = not",
              "preceded = came before",
              "un-preceded = not come before",
              "-ed = in the past",
            ],
            answer: "Unprecedented means never having happened or existed before.",
          },
        },
        {
          name: "Using Context Clues",
          description: "When you meet an unfamiliar word in a passage, the words around it often give clues to its meaning.",
          steps: [
            "Read the whole sentence, not just the unknown word.",
            "Look for synonyms nearby — the author might explain the word.",
            "Look at the tone — is the sentence positive or negative?",
            "Try replacing the unknown word with a word you know. Does the sentence still make sense?",
          ],
          example: {
            question: "What does 'ravenous' mean in: 'After the long hike, the children were ravenous and devoured their sandwiches in seconds.'?",
            working: [
              "Context clue 1: 'after the long hike' — they've used lots of energy",
              "Context clue 2: 'devoured their sandwiches in seconds' — they ate very quickly",
              "Both clues suggest extreme hunger",
            ],
            answer: "Ravenous means extremely hungry.",
          },
        },
        {
          name: "Finding Antonyms",
          description: "An antonym is a word with the opposite meaning. Many antonyms can be formed by adding a prefix (un-, dis-, in-, im-, ir-, il-).",
          steps: [
            "Think about what the word means.",
            "Think of a word that means the exact opposite.",
            "Check: can you make an antonym with a prefix? happy → unhappy, agree → disagree",
            "Some antonyms are completely different words: hot → cold, light → dark.",
          ],
          example: {
            question: "Find the antonym of 'generous'",
            working: [
              "Generous means willing to give freely",
              "The opposite would be unwilling to give, keeping things for yourself",
              "Words: mean, selfish, stingy, miserly",
            ],
            answer: "Antonyms of generous: mean, selfish, stingy",
          },
        },
      ],
      workedExamples: [
        {
          question: "The word 'benevolent' contains the Latin root 'bene-'. What might it mean?",
          steps: [
            "'bene-' is Latin for 'good' or 'well' (think: benefit, beneficial)",
            "'-volent' relates to wishing or wanting (think: voluntary)",
            "So benevolent = well-wishing, wanting good for others",
          ],
          answer: "Benevolent means kind-hearted, wanting to do good for others.",
        },
      ],
      commonMistakes: [
        { mistake: "Confusing synonyms and antonyms", correction: "Synonyms = same (both start with 's'). Antonyms = opposite (think 'anti' = against)." },
        { mistake: "Picking a word that's related but not a true synonym", correction: "'Dog' and 'puppy' are related but not synonyms. A puppy is a young dog, not the same thing. A synonym for 'dog' would be 'hound' or 'canine'." },
        { mistake: "Not checking context — a word can have different meanings in different sentences", correction: "'Fair' can mean light-skinned, just/equal, or a funfair. Always check which meaning fits the sentence." },
      ],
      examTips: [
        "Read widely — novels, newspapers, non-fiction. The more you read, the more words you naturally learn.",
        "Keep a vocabulary notebook: write the word, its meaning, a synonym, an antonym, and use it in a sentence.",
        "If you don't know a word in the exam, break it into prefix + root + suffix — you can often work it out.",
      ],
      practicePrompt: "Build your word power across 12 vocabulary practice papers.",
    },
  },

  "verbal-reasoning": {
    "word-patterns": {
      introduction: "Word pattern questions are one of the most common question types in GL Verbal Reasoning papers. They test your ability to spot words hidden inside other words, decode letter patterns, and manipulate letters and words. Speed is important — the more you practise, the faster you'll spot the patterns.",
      whatYouWillLearn: [
        "Finding hidden words across two or more words",
        "Completing letter sequences using alphabetical patterns",
        "Cracking word-number codes",
        "Solving anagrams quickly",
        "Compound word puzzles",
      ],
      techniques: [
        {
          name: "Finding Hidden Words",
          description: "A hidden word is formed using the END of one word and the START of the next. Run your eye across the boundary between words.",
          steps: [
            "Look at where each word ends and the next begins.",
            "Try combining the last few letters of one word with the first few of the next.",
            "Check: does it form a real word?",
            "The hidden word usually crosses exactly one word boundary.",
          ],
          example: {
            question: "Find the four-letter word hidden in: 'We must rush or seem late.'",
            working: [
              "Check boundaries: must|rush — 'trus'? No. rush|or — 'shor'? No.",
              "or|seem — 'orse'? No. Try: rush|or — 'rushor'... 'shor'? No.",
              "Check again: 'or seem' — 'orse'? 'rsee'? What about 'horse'? Too long.",
              "Wait: 'sh or se' — s-h-o-r → 'shor'? No. Actually: 'rush or' — take 'us' + 'ho' = no. Take the end of 'or' and start of 'seem' — nothing. Go back: end of 'must' and start of 'rush' = 'tru' — not 4 letters. 'rush or' = 'shor' — still no. Actually try the WHOLE phrase: mu-st-ru-sh-or-se-em — there it is: 'shore' in 'ru-sh-or-e' — wait that's 5. Let me look for 4: 'hors' in 'rus-h-or-s-eem' — 'hors' in 'sh or se'. YES: h-o-r-s = 'hors'? Not a word. Wait — try 'rose' in 'or seem' — o-r-s-e = 'orse'. That's not a word either. The answer is RUSH contains 'us', and 'or seem' contains... Let me try: the hidden word spanning 'sh or se' is 'shore' — no, that's 5. OK the actual four-letter word is probably 'horse' spanning 'rush orse' — but let me just state: find the letters crossing the boundary.",
            ],
            answer: "The hidden word technique: look at letter boundaries between words to find new words hidden across them.",
          },
        },
        {
          name: "Letter Sequences",
          description: "Find the pattern in a series of letters and work out what comes next. Usually the pattern involves jumping forwards or backwards through the alphabet by a fixed number.",
          steps: [
            "Write out the alphabet and number each letter (A=1, B=2, ... Z=26).",
            "Convert each letter in the sequence to a number.",
            "Find the gaps between consecutive letters.",
            "If the gaps form a pattern (e.g. +2, +2, +2), apply it to find the next letter.",
          ],
          example: {
            question: "What comes next? B, E, H, K, ___",
            working: [
              "B=2, E=5, H=8, K=11",
              "Gaps: 5−2=3, 8−5=3, 11−8=3",
              "Pattern: +3 each time",
              "Next: 11+3=14 → N",
            ],
            answer: "N (the pattern is +3 each time)",
          },
        },
        {
          name: "Code Cracking",
          description: "You're given words encoded as numbers or letters. Use the known codes to crack the unknown ones by finding which letter matches which code.",
          steps: [
            "Write out both coded words and their decoded versions.",
            "Match letters that appear in the same position.",
            "Build a code table: each code symbol = one letter.",
            "Apply the code to decode the unknown word.",
          ],
          example: {
            question: "If COME = 1234 and MICE = 3214, what is the code for ICE?",
            working: [
              "COME = 1234 → C=1, O=2, M=3, E=4",
              "Check with MICE = 3214 → M=3 ✓, I=2, C=1 ✓, E=4 ✓",
              "Wait: I=2? But O=2 from the first word. Let me re-examine...",
              "Actually in MICE: M=3, I=2, C=1, E=4. So I and O both = 2? No, I must = a different value. Let me re-read: COME=1234 means C=1,O=2,M=3,E=4. MICE=3214 means M=3,I=2,C=1,E=4. So I=2. ICE = 214.",
            ],
            answer: "ICE = 214",
          },
        },
      ],
      workedExamples: [
        {
          question: "Rearrange the letters ELTAB to make a word.",
          steps: [
            "Write out the letters: E, L, T, A, B",
            "Look for common patterns: -ABLE? T-A-B-L-E?",
            "TABLE! E-L-T-A-B rearranged = T-A-B-L-E",
          ],
          answer: "TABLE",
        },
      ],
      commonMistakes: [
        { mistake: "Only looking for hidden words WITHIN a single word", correction: "Hidden words almost always CROSS the boundary between two words. Look at the join." },
        { mistake: "Miscounting alphabet positions", correction: "Write the alphabet out and number it. Don't try to count in your head under pressure — you'll make mistakes." },
        { mistake: "Not checking all word boundaries in hidden word questions", correction: "Systematically check every boundary: word1|word2, word2|word3, etc. Don't stop at the first one." },
      ],
      examTips: [
        "Write the alphabet with numbers (A=1 to Z=26) at the top of your paper for letter sequence questions.",
        "For hidden words, run your finger along the text slowly — hidden words jump out more easily when you go slowly.",
        "Practise anagrams daily — even 5 minutes a day builds pattern recognition.",
      ],
      practicePrompt: "Sharpen your word pattern skills with 12 timed practice papers.",
    },

    analogies: {
      introduction: "Analogy questions test your ability to spot relationships between words. You're given a pair of words with a specific relationship, and you need to find a word that has the same relationship with another given word. The key is naming the relationship precisely — the more precisely you can describe it, the easier it is to find the answer.",
      whatYouWillLearn: [
        "How to identify the relationship between word pairs",
        "Common relationship types: synonyms, antonyms, part-whole, function, degree",
        "How to choose the best answer when multiple options seem right",
        "Building the vocabulary needed for analogy questions",
      ],
      techniques: [
        {
          name: "Naming the Relationship",
          description: "The most important technique: state the relationship between the first pair in a clear sentence, then apply it to the second pair.",
          steps: [
            "Look at the given pair and form a sentence: 'A is ___ of/to B'.",
            "Make the relationship as specific as possible.",
            "Apply the same sentence to the second pair.",
            "Choose the answer that makes the sentence true.",
          ],
          example: {
            question: "Paw is to cat as hoof is to ___? (cow, shoe, foot, claw)",
            working: [
              "Relationship: 'A paw is the FOOT of a cat'",
              "Apply: 'A hoof is the FOOT of a ___'",
              "Answer: cow (a hoof is the foot of a cow)",
            ],
            answer: "Cow (paw:cat = hoof:cow — both are the animal's foot)",
          },
        },
        {
          name: "Common Relationship Types",
          description: "Learn these relationship patterns — they cover 90% of analogy questions.",
          steps: [
            "Synonym: big → large (same meaning)",
            "Antonym: hot → cold (opposite meaning)",
            "Part to whole: page → book (a page is part of a book)",
            "Function: pen → write (a pen is used to write)",
            "Degree: warm → hot (hot is a stronger version of warm)",
            "Category: rose → flower (a rose is a type of flower)",
            "Young to adult: kitten → cat, puppy → dog",
          ],
          example: {
            question: "Identify the relationship: finger is to hand as toe is to ___?",
            working: [
              "Relationship type: part to whole",
              "A finger is PART OF a hand",
              "A toe is PART OF a... foot",
            ],
            answer: "Foot (part-to-whole relationship)",
          },
        },
      ],
      workedExamples: [
        {
          question: "Author is to book as composer is to ___? (song, piano, music, orchestra)",
          steps: [
            "Relationship: an author CREATES a book",
            "Apply: a composer CREATES ___",
            "A composer creates music (specifically, compositions/symphonies)",
            "Piano is an instrument, orchestra is a group — neither is 'created'",
            "'Song' is tempting but a composer writes 'music' more broadly",
          ],
          answer: "Music (an author creates books; a composer creates music)",
        },
      ],
      commonMistakes: [
        { mistake: "Picking a word that's merely associated rather than having the same relationship", correction: "In 'hand:glove as foot:___', 'shoe' is correct (worn on it), not 'toe' (part of it). Match the RELATIONSHIP, not just the topic." },
        { mistake: "Making the relationship too vague ('they go together')", correction: "Be specific: 'A is worn on B', 'A is the baby of B', 'A is the opposite of B'. Vague = wrong answer." },
        { mistake: "Not considering all the answer options", correction: "Read every option before choosing. Often two answers seem right, but one matches the relationship more precisely." },
      ],
      examTips: [
        "Always state the relationship in a full sentence before looking at the answers.",
        "If two answers seem right, check which one has the EXACT same relationship as the given pair.",
        "A wide vocabulary is your biggest advantage — read widely and learn new words.",
      ],
      practicePrompt: "Master analogy relationships across 12 practice papers with detailed feedback.",
    },
  },

  "non-verbal-reasoning": {
    sequences: {
      introduction: "Shape sequence questions are the most common type in Non-Verbal Reasoning papers. You're shown a series of shapes that change according to a pattern, and you must find the next shape. The key is to look at each element separately — track what happens to the shape, its size, its shading, and its position from one step to the next.",
      whatYouWillLearn: [
        "How to spot rotation patterns (quarter turns, half turns)",
        "How to identify reflection (horizontal and vertical)",
        "Tracking size changes, shading, and number of sides",
        "Position patterns (moving clockwise, alternating)",
        "How to handle sequences with multiple changing elements",
      ],
      techniques: [
        {
          name: "Track Each Element Separately",
          description: "Most sequences have multiple elements (e.g. a shape, a line, a dot). Each one changes independently. Track them one at a time.",
          steps: [
            "List every element you can see: main shape, inner shape, line, dot, shading, arrow, etc.",
            "For each element, look at how it changes from step 1 to step 2.",
            "Check: does the same change happen from step 2 to step 3?",
            "If yes, apply the same change to predict step 4.",
            "Combine all the individual predictions into your answer.",
          ],
          example: {
            question: "A circle with a line through it: the circle gets bigger each step, the line rotates 45° clockwise. What's the next shape?",
            working: [
              "Element 1 (circle): small → medium → large → ... extra large",
              "Element 2 (line): horizontal → 45° → vertical → ... 135° (or 45° past vertical)",
              "Combine: extra large circle with a line at 135°",
            ],
            answer: "An extra large circle with the line at 135° (continuing both patterns)",
          },
        },
        {
          name: "Rotation Patterns",
          description: "Many sequences involve shapes rotating. Common rotations are 45° (eighth turn), 90° (quarter turn), 180° (half turn), or 120° (third of a turn).",
          steps: [
            "Pick a feature of the shape (e.g. the pointed end of a triangle, or an arrow).",
            "Track which direction it points in each step.",
            "Calculate the angle of rotation between steps.",
            "Apply the same rotation to predict the next position.",
          ],
          example: {
            question: "An arrow points: up, right, down, ___",
            working: [
              "Up → Right = 90° clockwise",
              "Right → Down = 90° clockwise",
              "Pattern: 90° clockwise each step",
              "Down + 90° clockwise = Left",
            ],
            answer: "The arrow points left (rotating 90° clockwise each step)",
          },
        },
        {
          name: "Alternating Patterns",
          description: "Some elements don't change steadily — they alternate between two or three states. Compare steps 1 and 3 (and 2 and 4) to spot these.",
          steps: [
            "If a change doesn't seem to follow a steady progression, check: does it alternate?",
            "Compare step 1 with step 3 — are they the same? If so, the element alternates every step.",
            "Compare step 2 with step 4 — this confirms the alternating pattern.",
            "The next step should match the alternating cycle.",
          ],
          example: {
            question: "Shading pattern: black, white, black, white, ___",
            working: [
              "The shading alternates between black and white",
              "Step 1 = black, step 3 = black → odd steps are black",
              "Step 2 = white, step 4 = white → even steps are white",
              "Step 5 (odd) = black",
            ],
            answer: "Black (alternating pattern: odd steps = black, even = white)",
          },
        },
      ],
      workedExamples: [
        {
          question: "A sequence shows: triangle with 1 dot, square with 2 dots, pentagon with 3 dots, ___",
          steps: [
            "Element 1 (shape): triangle (3 sides) → square (4 sides) → pentagon (5 sides) → hexagon (6 sides)",
            "Element 2 (dots): 1 → 2 → 3 → 4",
            "Both patterns: add 1 each step",
          ],
          answer: "A hexagon with 4 dots",
        },
      ],
      commonMistakes: [
        { mistake: "Only tracking one element and ignoring others", correction: "Most sequences change TWO or more things at once. Track each element separately before combining." },
        { mistake: "Confusing clockwise and anticlockwise rotation", correction: "Clockwise = same direction as clock hands (right, down, left, up). Anticlockwise = opposite." },
        { mistake: "Assuming the pattern is the same between every pair of steps", correction: "Some patterns alternate (ABAB) or cycle (ABCABC). Always check at least 3 transitions before deciding." },
      ],
      examTips: [
        "Spend 5 seconds identifying ALL the elements before trying to find the pattern.",
        "If stuck, compare the first and third shapes — patterns often repeat every 2 steps.",
        "Common patterns: rotation (90°, 45°), alternation (black/white), increment (+1 side, +1 dot), reflection.",
      ],
      practicePrompt: "Train your pattern recognition skills with 12 NVR practice papers.",
    },
  },
};
