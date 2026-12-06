export type AnswerLetter = "A" | "B" | "C" | "D";

export interface SuppliedQuestion {
  id: string;
  number: number;
  questionText: string;
  options: string[];
  correctAnswer: AnswerLetter;
  answerText: string;
  explanation: string;
}

export interface SuppliedQuestionSet {
  id: string;
  title: string;
  description: string;
  subject: "MATHS";
  topicSlug: string;
  difficulty: "MEDIUM" | "HARD";
  timeLimitMinutes: number;
  source: string;
  questions: SuppliedQuestion[];
}

export const SUPPLIED_QUESTION_SETS: SuppliedQuestionSet[] = [
  {
    "id": "supplied-number-operations",
    "title": "Numbers, Four Operations and Place Value",
    "description": "30 multiple-choice questions on place value, arithmetic, decimals and percentages.",
    "subject": "MATHS",
    "topicSlug": "number-operations",
    "difficulty": "MEDIUM",
    "timeLimitMinutes": 30,
    "source": "Download the PDF test.pdf",
    "questions": [
      {
        "id": "supplied-number-operations-001",
        "number": 1,
        "questionText": "What is the value of the digit 7 in 5,807,314?",
        "options": [
          "700,000",
          "70,000",
          "7,000",
          "700"
        ],
        "correctAnswer": "C",
        "answerText": "7,000",
        "explanation": "The 7 is in the thousands place, so its value is 7,000."
      },
      {
        "id": "supplied-number-operations-002",
        "number": 2,
        "questionText": "Calculate: 48,975 + 67,889 - 29,764",
        "options": [
          "87,100",
          "87,090",
          "87,110",
          "86,990"
        ],
        "correctAnswer": "A",
        "answerText": "87,100",
        "explanation": "48,975 + 67,889 = 116,864; subtracting 29,764 gives 87,100."
      },
      {
        "id": "supplied-number-operations-003",
        "number": 3,
        "questionText": "What is 9,999 × 9?",
        "options": [
          "89,991",
          "89,999",
          "90,001",
          "88,991"
        ],
        "correctAnswer": "A",
        "answerText": "89,991",
        "explanation": "9,999 × 9 = (10,000 × 9) − 9 = 89,991."
      },
      {
        "id": "supplied-number-operations-004",
        "number": 4,
        "questionText": "Round 8,765,432 to the nearest 100,000.",
        "options": [
          "8,700,000",
          "8,800,000",
          "8,760,000",
          "8,900,000"
        ],
        "correctAnswer": "B",
        "answerText": "8,800,000",
        "explanation": "The ten-thousands digit is 6, so 8,765,432 rounds up to 8,800,000."
      },
      {
        "id": "supplied-number-operations-005",
        "number": 5,
        "questionText": "What is 1,000,000 - 498,765?",
        "options": [
          "501,235",
          "501,245",
          "502,235",
          "500,235"
        ],
        "correctAnswer": "A",
        "answerText": "501,235",
        "explanation": "1,000,000 − 498,765 = 501,235."
      },
      {
        "id": "supplied-number-operations-006",
        "number": 6,
        "questionText": "Evaluate: 72 × 125.",
        "options": [
          "8,000",
          "9,000",
          "9,250",
          "8,250"
        ],
        "correctAnswer": "B",
        "answerText": "9,000",
        "explanation": "72 × 125 = 9 × (8 × 125) = 9 × 1,000 = 9,000."
      },
      {
        "id": "supplied-number-operations-007",
        "number": 7,
        "questionText": "Which number has the greatest value?",
        "options": [
          "906,099",
          "906,909",
          "906,990",
          "906,900"
        ],
        "correctAnswer": "C",
        "answerText": "906,990",
        "explanation": "All choices begin 906; 990 is the greatest final three-digit group."
      },
      {
        "id": "supplied-number-operations-008",
        "number": 8,
        "questionText": "Calculate: 84,000 ÷ 35.",
        "options": [
          "2,400",
          "2,500",
          "2,300",
          "2,200"
        ],
        "correctAnswer": "A",
        "answerText": "2,400",
        "explanation": "35 × 2,400 = 84,000, so the quotient is 2,400."
      },
      {
        "id": "supplied-number-operations-009",
        "number": 9,
        "questionText": "What is the value of 4×10^5?",
        "options": [
          "40,000",
          "400,000",
          "4,000,000",
          "400"
        ],
        "correctAnswer": "B",
        "answerText": "400,000",
        "explanation": "10⁵ is 100,000; 4 × 100,000 = 400,000."
      },
      {
        "id": "supplied-number-operations-010",
        "number": 10,
        "questionText": "Find: 3,456 + 7,891 + 12,109",
        "options": [
          "23,456",
          "23,446",
          "23,466",
          "23,556"
        ],
        "correctAnswer": "A",
        "answerText": "23,456",
        "explanation": "3,456 + 7,891 = 11,347; adding 12,109 gives 23,456."
      },
      {
        "id": "supplied-number-operations-011",
        "number": 11,
        "questionText": "Calculate: 999 × 999",
        "options": [
          "998,001",
          "999,001",
          "997,001",
          "998,101"
        ],
        "correctAnswer": "A",
        "answerText": "998,001",
        "explanation": "999² = (1,000 − 1)² = 1,000,000 − 2,000 + 1 = 998,001."
      },
      {
        "id": "supplied-number-operations-012",
        "number": 12,
        "questionText": "Which is smallest?",
        "options": [
          "0.405",
          "0.450",
          "0.504",
          "0.540"
        ],
        "correctAnswer": "A",
        "answerText": "0.405",
        "explanation": "Writing each number to thousandths gives 0.405, 0.450, 0.504, and 0.540; 0.405 is smallest."
      },
      {
        "id": "supplied-number-operations-013",
        "number": 13,
        "questionText": "What is 7,500,000 written in millions?",
        "options": [
          "0.75 million",
          "7.5 million",
          "75 million",
          "7.05 million"
        ],
        "correctAnswer": "B",
        "answerText": "7.5 million",
        "explanation": "7,500,000 ÷ 1,000,000 = 7.5 million."
      },
      {
        "id": "supplied-number-operations-014",
        "number": 14,
        "questionText": "Calculate: 2,304 ÷ 48",
        "options": [
          "48",
          "46",
          "44",
          "52"
        ],
        "correctAnswer": "A",
        "answerText": "48",
        "explanation": "48 × 48 = 2,304, so 2,304 ÷ 48 = 48."
      },
      {
        "id": "supplied-number-operations-015",
        "number": 15,
        "questionText": "What is the value of the 3 in 6.734?",
        "options": [
          "3",
          "0.3",
          "0.03",
          "0.003"
        ],
        "correctAnswer": "C",
        "answerText": "0.03",
        "explanation": "The 3 is in the hundredths place, so it is worth 0.03."
      },
      {
        "id": "supplied-number-operations-016",
        "number": 16,
        "questionText": "Evaluate: (450 × 8) - 1,275",
        "options": [
          "2,225",
          "2,325",
          "2,425",
          "2,125"
        ],
        "correctAnswer": "B",
        "answerText": "2,325",
        "explanation": "450 × 8 = 3,600; 3,600 − 1,275 = 2,325."
      },
      {
        "id": "supplied-number-operations-017",
        "number": 17,
        "questionText": "Which number is closest to 500,000?",
        "options": [
          "499,499",
          "500,502",
          "498,999",
          "501,100"
        ],
        "correctAnswer": "A",
        "answerText": "499,499",
        "explanation": "499,499 is 501 away from 500,000; 500,502 is 502 away, so 499,499 is closer."
      },
      {
        "id": "supplied-number-operations-018",
        "number": 18,
        "questionText": "Calculate: 16,384 ÷ 128",
        "options": [
          "124",
          "126",
          "128",
          "132"
        ],
        "correctAnswer": "C",
        "answerText": "128",
        "explanation": "128 × 128 = 16,384, so the quotient is 128."
      },
      {
        "id": "supplied-number-operations-019",
        "number": 19,
        "questionText": "What is 25% of 84,000?",
        "options": [
          "20,000",
          "21,000",
          "22,000",
          "24,000"
        ],
        "correctAnswer": "B",
        "answerText": "21,000",
        "explanation": "25% is one quarter; 84,000 ÷ 4 = 21,000."
      },
      {
        "id": "supplied-number-operations-020",
        "number": 20,
        "questionText": "Arrange in ascending order: 3.09, 3.9, 3.099",
        "options": [
          "3.09, 3.099, 3.9",
          "3.099, 3.09, 3.9",
          "3.9, 3.099, 3.09",
          "3.09, 3.9, 3.099"
        ],
        "correctAnswer": "A",
        "answerText": "3.09, 3.099, 3.9",
        "explanation": "Write 3.09 as 3.090. Then 3.090 < 3.099 < 3.900."
      },
      {
        "id": "supplied-number-operations-021",
        "number": 21,
        "questionText": "Calculate: 7,654 - 2,987",
        "options": [
          "4,667",
          "4,677",
          "4,687",
          "4,657"
        ],
        "correctAnswer": "A",
        "answerText": "4,667",
        "explanation": "7,654 − 2,987 = 4,667."
      },
      {
        "id": "supplied-number-operations-022",
        "number": 22,
        "questionText": "What is the missing number? 45 × ? = 8,100",
        "options": [
          "170",
          "180",
          "190",
          "200"
        ],
        "correctAnswer": "B",
        "answerText": "180",
        "explanation": "8,100 ÷ 45 = 180, so the missing number is 180."
      },
      {
        "id": "supplied-number-operations-023",
        "number": 23,
        "questionText": "Which digit is in the ten-thousands place in 4,583,217?",
        "options": [
          "8",
          "5",
          "3",
          "4"
        ],
        "correctAnswer": "A",
        "answerText": "8",
        "explanation": "In 4,583,217, the ten-thousands digit is 8."
      },
      {
        "id": "supplied-number-operations-024",
        "number": 24,
        "questionText": "Calculate: 1,250 × 64",
        "options": [
          "80,000",
          "82,000",
          "78,000",
          "84,000"
        ],
        "correctAnswer": "A",
        "answerText": "80,000",
        "explanation": "1,250 × 64 = 1,250 × 8 × 8 = 10,000 × 8 = 80,000."
      },
      {
        "id": "supplied-number-operations-025",
        "number": 25,
        "questionText": "What is the remainder when 9,876 is divided by 11?",
        "options": [
          "8",
          "9",
          "10",
          "7"
        ],
        "correctAnswer": "B",
        "answerText": "9",
        "explanation": "11 × 897 = 9,867; 9,876 − 9,867 leaves remainder 9."
      },
      {
        "id": "supplied-number-operations-026",
        "number": 26,
        "questionText": "Evaluate: 345 + 678 × 5",
        "options": [
          "5,115",
          "3,735",
          "5,460",
          "4,065"
        ],
        "correctAnswer": "B",
        "answerText": "3,735",
        "explanation": "Use multiplication before addition: 678 × 5 = 3,390, then add 345 to get 3,735."
      },
      {
        "id": "supplied-number-operations-027",
        "number": 27,
        "questionText": "Which number is exactly halfway between 24,000 and 26,000?",
        "options": [
          "24,500",
          "25,000",
          "25,500",
          "24,900"
        ],
        "correctAnswer": "B",
        "answerText": "25,000",
        "explanation": "The midpoint is (24,000 + 26,000) ÷ 2 = 25,000."
      },
      {
        "id": "supplied-number-operations-028",
        "number": 28,
        "questionText": "Calculate: 123,456 - 78,987",
        "options": [
          "44,469",
          "44,479",
          "45,469",
          "43,469"
        ],
        "correctAnswer": "A",
        "answerText": "44,469",
        "explanation": "123,456 − 78,987 = 44,469."
      },
      {
        "id": "supplied-number-operations-029",
        "number": 29,
        "questionText": "What is 12.5% of 960?",
        "options": [
          "100",
          "120",
          "140",
          "160"
        ],
        "correctAnswer": "B",
        "answerText": "120",
        "explanation": "12.5% is one eighth; 960 ÷ 8 = 120."
      },
      {
        "id": "supplied-number-operations-030",
        "number": 30,
        "questionText": "How many thousands are there in 8,407,219?",
        "options": [
          "8,407",
          "8,408",
          "840",
          "84,072"
        ],
        "correctAnswer": "A",
        "answerText": "8,407",
        "explanation": "There are 8,407 complete groups of 1,000 in 8,407,219."
      }
    ]
  },
  {
    "id": "supplied-number-sequences",
    "title": "Hard Number Sequences: Mind Traps",
    "description": "20 challenging sequences. Look for the rule between the terms.",
    "subject": "MATHS",
    "topicSlug": "number-sequences",
    "difficulty": "HARD",
    "timeLimitMinutes": 20,
    "source": "Hard Number Sequences Mind Traps.pdf",
    "questions": [
      {
        "id": "supplied-number-sequences-001",
        "number": 1,
        "questionText": "2, 6, 12, 20, 30, ?",
        "options": [
          "40",
          "42",
          "44",
          "46"
        ],
        "correctAnswer": "B",
        "answerText": "42",
        "explanation": "The differences are 4, 6, 8, and 10; add the next even difference, 12, to get 42."
      },
      {
        "id": "supplied-number-sequences-002",
        "number": 2,
        "questionText": "81, 27, 9, 3, 1, ?",
        "options": [
          "1/3",
          "0",
          "2/3",
          "1/9"
        ],
        "correctAnswer": "A",
        "answerText": "1/3",
        "explanation": "Each term is divided by 3, so 1 ÷ 3 = 1/3."
      },
      {
        "id": "supplied-number-sequences-003",
        "number": 3,
        "questionText": "1, 2, 6, 24, 120, ?",
        "options": [
          "600",
          "720",
          "840",
          "960"
        ],
        "correctAnswer": "B",
        "answerText": "720",
        "explanation": "The terms are 1!, 2!, 3!, 4!, and 5!; the next is 6! = 720."
      },
      {
        "id": "supplied-number-sequences-004",
        "number": 4,
        "questionText": "5, 11, 23, 47, 95, ?",
        "options": [
          "189",
          "191",
          "193",
          "195"
        ],
        "correctAnswer": "B",
        "answerText": "191",
        "explanation": "Each term is doubled and then 1 is added: 95 × 2 + 1 = 191."
      },
      {
        "id": "supplied-number-sequences-005",
        "number": 5,
        "questionText": "100, 97, 91, 82, 70, ?",
        "options": [
          "55",
          "57",
          "58",
          "60"
        ],
        "correctAnswer": "A",
        "answerText": "55",
        "explanation": "Subtract 3, 6, 9, and 12; next subtract 15, giving 55."
      },
      {
        "id": "supplied-number-sequences-006",
        "number": 6,
        "questionText": "3, 4, 7, 11, 18, 29, ?",
        "options": [
          "45",
          "46",
          "47",
          "48"
        ],
        "correctAnswer": "C",
        "answerText": "47",
        "explanation": "Each term is the sum of the previous two: 18 + 29 = 47."
      },
      {
        "id": "supplied-number-sequences-007",
        "number": 7,
        "questionText": "1, 4, 9, 16, 25, 36, ?",
        "options": [
          "47",
          "48",
          "49",
          "50"
        ],
        "correctAnswer": "C",
        "answerText": "49",
        "explanation": "These are square numbers; the next is 7² = 49."
      },
      {
        "id": "supplied-number-sequences-008",
        "number": 8,
        "questionText": "2, 3, 5, 9, 17, 33, ?",
        "options": [
          "63",
          "64",
          "65",
          "66"
        ],
        "correctAnswer": "C",
        "answerText": "65",
        "explanation": "The differences double: 1, 2, 4, 8, 16, then 32; 33 + 32 = 65."
      },
      {
        "id": "supplied-number-sequences-009",
        "number": 9,
        "questionText": "10, 13, 18, 25, 34, ?",
        "options": [
          "43",
          "45",
          "47",
          "49"
        ],
        "correctAnswer": "B",
        "answerText": "45",
        "explanation": "The differences are 3, 5, 7, and 9; add 11 to get 45."
      },
      {
        "id": "supplied-number-sequences-010",
        "number": 10,
        "questionText": "1, 3, 7, 15, 31, ?",
        "options": [
          "61",
          "62",
          "63",
          "64"
        ],
        "correctAnswer": "C",
        "answerText": "63",
        "explanation": "Each term is doubled and then 1 is added: 31 × 2 + 1 = 63."
      },
      {
        "id": "supplied-number-sequences-011",
        "number": 11,
        "questionText": "8, 16, 15, 30, 29, 58, ?",
        "options": [
          "57",
          "59",
          "60",
          "56"
        ],
        "correctAnswer": "A",
        "answerText": "57",
        "explanation": "The pattern alternates ×2 and −1; after 58, subtract 1 to get 57."
      },
      {
        "id": "supplied-number-sequences-012",
        "number": 12,
        "questionText": "4, 9, 19, 39, 79, ?",
        "options": [
          "159",
          "161",
          "163",
          "165"
        ],
        "correctAnswer": "A",
        "answerText": "159",
        "explanation": "Each term is doubled and then 1 is added: 79 × 2 + 1 = 159."
      },
      {
        "id": "supplied-number-sequences-013",
        "number": 13,
        "questionText": "7, 10, 16, 28, 52, ?",
        "options": [
          "88",
          "94",
          "100",
          "102"
        ],
        "correctAnswer": "C",
        "answerText": "100",
        "explanation": "The differences double: 3, 6, 12, 24, then 48; 52 + 48 = 100."
      },
      {
        "id": "supplied-number-sequences-014",
        "number": 14,
        "questionText": "729, 243, 81, 27, ?, 3",
        "options": [
          "12",
          "15",
          "9",
          "6"
        ],
        "correctAnswer": "C",
        "answerText": "9",
        "explanation": "Each term is divided by 3, so 27 ÷ 3 = 9."
      },
      {
        "id": "supplied-number-sequences-015",
        "number": 15,
        "questionText": "1, 1, 2, 3, 5, 8, 13, ?",
        "options": [
          "18",
          "20",
          "21",
          "22"
        ],
        "correctAnswer": "C",
        "answerText": "21",
        "explanation": "Add the previous two terms: 8 + 13 = 21."
      },
      {
        "id": "supplied-number-sequences-016",
        "number": 16,
        "questionText": "50, 49, 45, 36, 20, ?",
        "options": [
          "-5",
          "0",
          "1",
          "4"
        ],
        "correctAnswer": "A",
        "answerText": "-5",
        "explanation": "Subtract consecutive squares 1², 2², 3², 4², then 5²: 20 − 25 = −5."
      },
      {
        "id": "supplied-number-sequences-017",
        "number": 17,
        "questionText": "2, 12, 36, 80, 150, ?",
        "options": [
          "252",
          "240",
          "260",
          "270"
        ],
        "correctAnswer": "A",
        "answerText": "252",
        "explanation": "The terms follow n²(n + 1): the sixth is 6² × 7 = 252."
      },
      {
        "id": "supplied-number-sequences-018",
        "number": 18,
        "questionText": "11, 22, 44, 88, 176, ?",
        "options": [
          "352",
          "354",
          "360",
          "348"
        ],
        "correctAnswer": "A",
        "answerText": "352",
        "explanation": "Each term doubles; 176 × 2 = 352."
      },
      {
        "id": "supplied-number-sequences-019",
        "number": 19,
        "questionText": "6, 13, 27, 55, 111, ?",
        "options": [
          "221",
          "222",
          "223",
          "224"
        ],
        "correctAnswer": "C",
        "answerText": "223",
        "explanation": "Each term is doubled and then 1 is added: 111 × 2 + 1 = 223."
      },
      {
        "id": "supplied-number-sequences-020",
        "number": 20,
        "questionText": "1, 8, 27, 64, 125, ?",
        "options": [
          "196",
          "216",
          "225",
          "256"
        ],
        "correctAnswer": "B",
        "answerText": "216",
        "explanation": "These are cube numbers; the next is 6³ = 216."
      }
    ]
  },
  {
    "id": "supplied-factors-multiples",
    "title": "Factors and Multiples",
    "description": "30 questions on factors, multiples, primes, HCF and LCM.",
    "subject": "MATHS",
    "topicSlug": "factors-multiples",
    "difficulty": "MEDIUM",
    "timeLimitMinutes": 30,
    "source": "Factors and Multiples Test (30 Questions).pdf",
    "questions": [
      {
        "id": "supplied-factors-multiples-001",
        "number": 1,
        "questionText": "Which of these is a factor of 756?",
        "options": [
          "18",
          "22",
          "26",
          "29"
        ],
        "correctAnswer": "A",
        "answerText": "18",
        "explanation": "756 ÷ 18 = 42, so 18 is a factor. The distractor 28 was changed because it is also a factor."
      },
      {
        "id": "supplied-factors-multiples-002",
        "number": 2,
        "questionText": "Which number is a multiple of both 12 and 15?",
        "options": [
          "90",
          "100",
          "110",
          "120"
        ],
        "correctAnswer": "D",
        "answerText": "120",
        "explanation": "120 ÷ 12 = 10 and 120 ÷ 15 = 8, so 120 is a multiple of both."
      },
      {
        "id": "supplied-factors-multiples-003",
        "number": 3,
        "questionText": "How many factors does 36 have?",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "correctAnswer": "C",
        "answerText": "9",
        "explanation": "36 = 2² × 3², so it has (2 + 1)(2 + 1) = 9 factors."
      },
      {
        "id": "supplied-factors-multiples-004",
        "number": 4,
        "questionText": "What is the highest common factor (HCF) of 84 and 126?",
        "options": [
          "21",
          "28",
          "42",
          "14"
        ],
        "correctAnswer": "C",
        "answerText": "42",
        "explanation": "42 divides both 84 and 126, and no larger number divides both."
      },
      {
        "id": "supplied-factors-multiples-005",
        "number": 5,
        "questionText": "What is the lowest common multiple (LCM) of 18 and 24?",
        "options": [
          "48",
          "72",
          "96",
          "144"
        ],
        "correctAnswer": "B",
        "answerText": "72",
        "explanation": "18 = 2 × 3² and 24 = 2³ × 3, so the LCM is 2³ × 3² = 72."
      },
      {
        "id": "supplied-factors-multiples-006",
        "number": 6,
        "questionText": "Which number is NOT prime?",
        "options": [
          "37",
          "41",
          "51",
          "53"
        ],
        "correctAnswer": "C",
        "answerText": "51",
        "explanation": "51 = 3 × 17, so it is not prime."
      },
      {
        "id": "supplied-factors-multiples-007",
        "number": 7,
        "questionText": "The HCF of 48 and 72 is?",
        "options": [
          "12",
          "18",
          "24",
          "36"
        ],
        "correctAnswer": "C",
        "answerText": "24",
        "explanation": "48 and 72 are both divisible by 24; their HCF is 24."
      },
      {
        "id": "supplied-factors-multiples-008",
        "number": 8,
        "questionText": "Which pair is coprime?",
        "options": [
          "14 and 21",
          "15 and 28",
          "18 and 24",
          "35 and 49"
        ],
        "correctAnswer": "B",
        "answerText": "15 and 28",
        "explanation": "15 = 3 × 5 and 28 = 2² × 7 share no prime factors, so their HCF is 1."
      },
      {
        "id": "supplied-factors-multiples-009",
        "number": 9,
        "questionText": "Which number has exactly 3 factors?",
        "options": [
          "4",
          "6",
          "8",
          "10"
        ],
        "correctAnswer": "A",
        "answerText": "4",
        "explanation": "4 has exactly three positive factors: 1, 2, and 4."
      },
      {
        "id": "supplied-factors-multiples-010",
        "number": 10,
        "questionText": "What is the LCM of 8 and 14?",
        "options": [
          "48",
          "56",
          "64",
          "112"
        ],
        "correctAnswer": "B",
        "answerText": "56",
        "explanation": "8 = 2³ and 14 = 2 × 7, so their LCM is 2³ × 7 = 56."
      },
      {
        "id": "supplied-factors-multiples-011",
        "number": 11,
        "questionText": "How many prime factors does 210 have?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "correctAnswer": "C",
        "answerText": "4",
        "explanation": "210 = 2 × 3 × 5 × 7, which has four prime factors."
      },
      {
        "id": "supplied-factors-multiples-012",
        "number": 12,
        "questionText": "Which number is divisible by 9?",
        "options": [
          "54,321",
          "54,322",
          "54,323",
          "54,324"
        ],
        "correctAnswer": "D",
        "answerText": "54,324",
        "explanation": "The digits of 54,324 sum to 18, a multiple of 9, so 54,324 is divisible by 9."
      },
      {
        "id": "supplied-factors-multiples-013",
        "number": 13,
        "questionText": "What is the greatest factor of 90 less than 30?",
        "options": [
          "15",
          "18",
          "20",
          "25"
        ],
        "correctAnswer": "B",
        "answerText": "18",
        "explanation": "The factors of 90 below 30 include 18 and 15; 18 is greatest."
      },
      {
        "id": "supplied-factors-multiples-014",
        "number": 14,
        "questionText": "Which number is a common multiple of 7 and 9?",
        "options": [
          "56",
          "63",
          "72",
          "81"
        ],
        "correctAnswer": "B",
        "answerText": "63",
        "explanation": "The least common multiple of 7 and 9 is 63, so 63 is a common multiple."
      },
      {
        "id": "supplied-factors-multiples-015",
        "number": 15,
        "questionText": "Find the HCF of 144 and 180.",
        "options": [
          "12",
          "18",
          "24",
          "36"
        ],
        "correctAnswer": "D",
        "answerText": "36",
        "explanation": "144 = 4 × 36 and 180 = 5 × 36, so their HCF is 36."
      },
      {
        "id": "supplied-factors-multiples-016",
        "number": 16,
        "questionText": "Find the LCM of 21 and 6.",
        "options": [
          "42",
          "63",
          "84",
          "126"
        ],
        "correctAnswer": "A",
        "answerText": "42",
        "explanation": "21 = 3 × 7 and 6 = 2 × 3, so their LCM is 2 × 3 × 7 = 42."
      },
      {
        "id": "supplied-factors-multiples-017",
        "number": 17,
        "questionText": "Which number has the most factors?",
        "options": [
          "24",
          "25",
          "27",
          "29"
        ],
        "correctAnswer": "A",
        "answerText": "24",
        "explanation": "24 has eight factors; 25 has three, 27 has four, and 29 has two."
      },
      {
        "id": "supplied-factors-multiples-018",
        "number": 18,
        "questionText": "A number has prime factors 2×2×3×5. What is it?",
        "options": [
          "30",
          "45",
          "60",
          "90"
        ],
        "correctAnswer": "C",
        "answerText": "60",
        "explanation": "2 × 2 × 3 × 5 = 60."
      },
      {
        "id": "supplied-factors-multiples-019",
        "number": 19,
        "questionText": "Which number is divisible by both 4 and 6?",
        "options": [
          "36",
          "38",
          "40",
          "42"
        ],
        "correctAnswer": "A",
        "answerText": "36",
        "explanation": "36 ÷ 4 = 9 and 36 ÷ 6 = 6, so 36 is divisible by both."
      },
      {
        "id": "supplied-factors-multiples-020",
        "number": 20,
        "questionText": "How many factors does 49 have?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "correctAnswer": "B",
        "answerText": "3",
        "explanation": "49 = 7², so its positive factors are 1, 7, and 49."
      },
      {
        "id": "supplied-factors-multiples-021",
        "number": 21,
        "questionText": "The HCF of 105 and 175 is?",
        "options": [
          "25",
          "35",
          "45",
          "15"
        ],
        "correctAnswer": "B",
        "answerText": "35",
        "explanation": "105 = 3 × 35 and 175 = 5 × 35, so their HCF is 35."
      },
      {
        "id": "supplied-factors-multiples-022",
        "number": 22,
        "questionText": "The LCM of 9 and 10 is?",
        "options": [
          "45",
          "60",
          "90",
          "180"
        ],
        "correctAnswer": "C",
        "answerText": "90",
        "explanation": "9 and 10 share no prime factors, so their LCM is 9 × 10 = 90."
      },
      {
        "id": "supplied-factors-multiples-023",
        "number": 23,
        "questionText": "Which number is a factor of every whole number?",
        "options": [
          "0",
          "1",
          "2",
          "10"
        ],
        "correctAnswer": "B",
        "answerText": "1",
        "explanation": "1 divides every whole number exactly."
      },
      {
        "id": "supplied-factors-multiples-024",
        "number": 24,
        "questionText": "If p is prime, how many factors does p have?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correctAnswer": "B",
        "answerText": "2",
        "explanation": "A prime p has exactly two positive factors: 1 and p."
      },
      {
        "id": "supplied-factors-multiples-025",
        "number": 25,
        "questionText": "Which number is NOT a factor of 420?",
        "options": [
          "12",
          "14",
          "15",
          "18"
        ],
        "correctAnswer": "D",
        "answerText": "18",
        "explanation": "18 does not divide 420 evenly; the other listed numbers do."
      },
      {
        "id": "supplied-factors-multiples-026",
        "number": 26,
        "questionText": "What is the smallest common multiple of 16 and 20?",
        "options": [
          "40",
          "60",
          "80",
          "160"
        ],
        "correctAnswer": "C",
        "answerText": "80",
        "explanation": "16 = 2⁴ and 20 = 2² × 5, so the LCM is 2⁴ × 5 = 80."
      },
      {
        "id": "supplied-factors-multiples-027",
        "number": 27,
        "questionText": "Which prime number is a factor of 91?",
        "options": [
          "5",
          "7",
          "11",
          "17"
        ],
        "correctAnswer": "B",
        "answerText": "7",
        "explanation": "91 = 7 × 13; after removing the duplicate option, 7 is the only listed prime factor."
      },
      {
        "id": "supplied-factors-multiples-028",
        "number": 28,
        "questionText": "How many multiples of 8 are there between 1 and 100?",
        "options": [
          "11",
          "12",
          "13",
          "14"
        ],
        "correctAnswer": "B",
        "answerText": "12",
        "explanation": "The multiples are 8 × 1 through 8 × 12 = 96, giving 12 multiples."
      },
      {
        "id": "supplied-factors-multiples-029",
        "number": 29,
        "questionText": "What is the product of the prime factors of 30?",
        "options": [
          "10",
          "15",
          "30",
          "60"
        ],
        "correctAnswer": "C",
        "answerText": "30",
        "explanation": "The prime factors are 2, 3, and 5; their product is 30."
      },
      {
        "id": "supplied-factors-multiples-030",
        "number": 30,
        "questionText": "The HCF of three numbers is always a factor or a multiple?",
        "options": [
          "Factor",
          "Multiple",
          "Neither",
          "Both"
        ],
        "correctAnswer": "A",
        "answerText": "Factor",
        "explanation": "The HCF divides each of the numbers, so it is a factor of each one."
      }
    ]
  },
  {
    "id": "supplied-algebra-machines",
    "title": "Algebra and Number Machines",
    "description": "30 questions on equations, number machines, geometry, bearings and real-world problems.",
    "subject": "MATHS",
    "topicSlug": "algebra",
    "difficulty": "HARD",
    "timeLimitMinutes": 30,
    "source": "Algebra_Number_Machines_Real_World_30Q.pdf",
    "questions": [
      {
        "id": "supplied-algebra-machines-001",
        "number": 1,
        "questionText": "Solve: 3x + 7 = 31",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "correctAnswer": "C",
        "answerText": "8",
        "explanation": "Subtract 7 from 31, then divide by 3: x = 8."
      },
      {
        "id": "supplied-algebra-machines-002",
        "number": 2,
        "questionText": "A number machine doubles a number then adds 5. Output 29. Input?",
        "options": [
          "10",
          "11",
          "12",
          "13"
        ],
        "correctAnswer": "C",
        "answerText": "12",
        "explanation": "2n + 5 = 29, so the input is 12."
      },
      {
        "id": "supplied-algebra-machines-003",
        "number": 3,
        "questionText": "Perimeter of a rectangle is 50 cm. Length = x+3, width = x-2. Find x.",
        "options": [
          "11",
          "12",
          "13",
          "14"
        ],
        "correctAnswer": "B",
        "answerText": "12",
        "explanation": "The perimeter is 2((x + 3) + (x − 2)) = 4x + 2; setting it to 50 gives x = 12."
      },
      {
        "id": "supplied-algebra-machines-004",
        "number": 4,
        "questionText": "Solve: 5(2x-1)=35",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "correctAnswer": "B",
        "answerText": "4",
        "explanation": "10x − 5 = 35, so x = 4."
      },
      {
        "id": "supplied-algebra-machines-005",
        "number": 5,
        "questionText": "A taxi charges £4 plus £2 per mile. Total cost £22. Miles travelled?",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "correctAnswer": "C",
        "answerText": "9",
        "explanation": "4 + 2m = 22, so the taxi travelled 9 miles."
      },
      {
        "id": "supplied-algebra-machines-006",
        "number": 6,
        "questionText": "Number machine: multiply by 4, subtract 7. Output 29. Input?",
        "options": [
          "8",
          "9",
          "10",
          "11"
        ],
        "correctAnswer": "B",
        "answerText": "9",
        "explanation": "4n − 7 = 29, so the input is 9."
      },
      {
        "id": "supplied-algebra-machines-007",
        "number": 7,
        "questionText": "Angles on a straight line are (3x+10)° and (2x+20)°. Find x.",
        "options": [
          "25",
          "30",
          "35",
          "40"
        ],
        "correctAnswer": "B",
        "answerText": "30",
        "explanation": "The angles total 180°: 5x + 30 = 180, giving x = 30."
      },
      {
        "id": "supplied-algebra-machines-008",
        "number": 8,
        "questionText": "Solve: x/4 + 6 = 11",
        "options": [
          "16",
          "18",
          "20",
          "22"
        ],
        "correctAnswer": "C",
        "answerText": "20",
        "explanation": "x/4 = 5, so x = 20."
      },
      {
        "id": "supplied-algebra-machines-009",
        "number": 9,
        "questionText": "A shop sells notebooks for £x each. 8 notebooks cost £36. Find x.",
        "options": [
          "4",
          "4.5",
          "5",
          "5.5"
        ],
        "correctAnswer": "B",
        "answerText": "4.5",
        "explanation": "36 ÷ 8 = 4.5, so each notebook costs £4.50."
      },
      {
        "id": "supplied-algebra-machines-010",
        "number": 10,
        "questionText": "Number machine: add 8 then divide by 5. Output 3. Input?",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "correctAnswer": "C",
        "answerText": "7",
        "explanation": "(n + 8)/5 = 3, so n + 8 = 15 and n = 7."
      },
      {
        "id": "supplied-algebra-machines-011",
        "number": 11,
        "questionText": "Bearings: A ship travels on a bearing of (2x+30)°. If the bearing is 110°, find x.",
        "options": [
          "35",
          "40",
          "45",
          "50"
        ],
        "correctAnswer": "B",
        "answerText": "40",
        "explanation": "2x + 30 = 110, giving x = 40."
      },
      {
        "id": "supplied-algebra-machines-012",
        "number": 12,
        "questionText": "Solve: 7x-4=45",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "correctAnswer": "B",
        "answerText": "7",
        "explanation": "7x − 4 = 45, so 7x = 49 and x = 7."
      },
      {
        "id": "supplied-algebra-machines-013",
        "number": 13,
        "questionText": "The area of a square is 196 cm². Side length = x. Find x.",
        "options": [
          "12",
          "13",
          "14",
          "15"
        ],
        "correctAnswer": "C",
        "answerText": "14",
        "explanation": "The side length is √196 = 14 cm."
      },
      {
        "id": "supplied-algebra-machines-014",
        "number": 14,
        "questionText": "Number machine: square a positive number then subtract 9. Output 40. Input?",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "correctAnswer": "C",
        "answerText": "7",
        "explanation": "For a positive input, x² − 9 = 40 gives x² = 49 and x = 7."
      },
      {
        "id": "supplied-algebra-machines-015",
        "number": 15,
        "questionText": "Solve: 2(x+4)=3x-5",
        "options": [
          "11",
          "12",
          "13",
          "14"
        ],
        "correctAnswer": "C",
        "answerText": "13",
        "explanation": "2x + 8 = 3x − 5, so x = 13."
      },
      {
        "id": "supplied-algebra-machines-016",
        "number": 16,
        "questionText": "Interior angle of a regular polygon is (10x+20)°. If angle = 140°, find x.",
        "options": [
          "10",
          "11",
          "12",
          "13"
        ],
        "correctAnswer": "C",
        "answerText": "12",
        "explanation": "10x + 20 = 140, so x = 12."
      },
      {
        "id": "supplied-algebra-machines-017",
        "number": 17,
        "questionText": "A concert ticket costs £x. Three tickets and a £12 fee cost £87. Find x.",
        "options": [
          "23",
          "24",
          "25",
          "26"
        ],
        "correctAnswer": "C",
        "answerText": "25",
        "explanation": "3x + 12 = 87, so each ticket costs £25."
      },
      {
        "id": "supplied-algebra-machines-018",
        "number": 18,
        "questionText": "Number machine: multiply by 3, add 1, divide by 2. Output 8. Input?",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "correctAnswer": "B",
        "answerText": "5",
        "explanation": "(3n + 1)/2 = 8 gives 3n + 1 = 16, so n = 5."
      },
      {
        "id": "supplied-algebra-machines-019",
        "number": 19,
        "questionText": "Solve: 4x+9=3x+21",
        "options": [
          "10",
          "11",
          "12",
          "13"
        ],
        "correctAnswer": "C",
        "answerText": "12",
        "explanation": "4x + 9 = 3x + 21, so x = 12."
      },
      {
        "id": "supplied-algebra-machines-020",
        "number": 20,
        "questionText": "A right triangle has legs x and 6. If x=8, what is its perimeter?",
        "options": [
          "24",
          "30",
          "32",
          "34"
        ],
        "correctAnswer": "A",
        "answerText": "24",
        "explanation": "The legs are 6 cm and 8 cm; the hypotenuse is 10 cm, so the perimeter is 24 cm."
      },
      {
        "id": "supplied-algebra-machines-021",
        "number": 21,
        "questionText": "Solve: 9-2x=-7",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "correctAnswer": "B",
        "answerText": "8",
        "explanation": "9 − 2x = −7 gives −2x = −16, so x = 8."
      },
      {
        "id": "supplied-algebra-machines-022",
        "number": 22,
        "questionText": "Number machine: subtract 4 then cube. Output 216. Input?",
        "options": [
          "8",
          "9",
          "10",
          "11"
        ],
        "correctAnswer": "C",
        "answerText": "10",
        "explanation": "(n − 4)³ = 216, so n − 4 = 6 and n = 10."
      },
      {
        "id": "supplied-algebra-machines-023",
        "number": 23,
        "questionText": "A train travels at x km/h for 4 hours and covers 320 km. Find x.",
        "options": [
          "60",
          "70",
          "80",
          "90"
        ],
        "correctAnswer": "C",
        "answerText": "80",
        "explanation": "Speed = distance ÷ time = 320 ÷ 4 = 80 km/h."
      },
      {
        "id": "supplied-algebra-machines-024",
        "number": 24,
        "questionText": "Solve: 3(x-2)+4=16",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "correctAnswer": "C",
        "answerText": "6",
        "explanation": "3(x − 2) + 4 = 16 simplifies to 3x − 2 = 16, so x = 6."
      },
      {
        "id": "supplied-algebra-machines-025",
        "number": 25,
        "questionText": "Bearings: A direction is (5x−20)°. If the bearing is 180°, x=?",
        "options": [
          "36",
          "38",
          "40",
          "42"
        ],
        "correctAnswer": "C",
        "answerText": "40",
        "explanation": "5x − 20 = 180, so x = 40."
      },
      {
        "id": "supplied-algebra-machines-026",
        "number": 26,
        "questionText": "Number machine: halve a number and add 9. Output 21. Input?",
        "options": [
          "22",
          "24",
          "26",
          "28"
        ],
        "correctAnswer": "B",
        "answerText": "24",
        "explanation": "n/2 + 9 = 21, so n/2 = 12 and n = 24."
      },
      {
        "id": "supplied-algebra-machines-027",
        "number": 27,
        "questionText": "Two angles are equal and sum to (6x+12)°. Each angle is 48°. Find x.",
        "options": [
          "12",
          "14",
          "16",
          "18"
        ],
        "correctAnswer": "B",
        "answerText": "14",
        "explanation": "The equal angles total 96°: 6x + 12 = 96, giving x = 14."
      },
      {
        "id": "supplied-algebra-machines-028",
        "number": 28,
        "questionText": "Solve: (x+5)/3 = 9",
        "options": [
          "20",
          "21",
          "22",
          "23"
        ],
        "correctAnswer": "C",
        "answerText": "22",
        "explanation": "(x + 5)/3 = 9 gives x + 5 = 27, so x = 22."
      },
      {
        "id": "supplied-algebra-machines-029",
        "number": 29,
        "questionText": "A gym charges £15 joining fee and £x per month. Total after 6 months is £99. Find x.",
        "options": [
          "12",
          "13",
          "14",
          "15"
        ],
        "correctAnswer": "C",
        "answerText": "14",
        "explanation": "15 + 6x = 99, so the monthly fee is £14."
      },
      {
        "id": "supplied-algebra-machines-030",
        "number": 30,
        "questionText": "Number machine: multiply by 5, subtract 10, then divide by 3. Output 20. Input?",
        "options": [
          "12",
          "13",
          "14",
          "16"
        ],
        "correctAnswer": "C",
        "answerText": "14",
        "explanation": "(5n − 10)/3 = 20 gives 5n = 70, so n = 14."
      }
    ]
  },
  {
    "id": "supplied-fractions-decimals",
    "title": "Fractions and Decimals: Mind Traps",
    "description": "30 careful-thinking questions on fractions, decimals and equivalent values.",
    "subject": "MATHS",
    "topicSlug": "fractions-decimals",
    "difficulty": "MEDIUM",
    "timeLimitMinutes": 30,
    "source": "Fractions_and_Decimals_Mind_Traps_30Q.pdf",
    "questions": [
      {
        "id": "supplied-fractions-decimals-001",
        "number": 1,
        "questionText": "Which is greater?",
        "options": [
          "0.49",
          "4/9",
          "0.444",
          "44%"
        ],
        "correctAnswer": "A",
        "answerText": "0.49",
        "explanation": "4/9 is about 0.444 and 44% is 0.44, so 0.49 is greatest."
      },
      {
        "id": "supplied-fractions-decimals-002",
        "number": 2,
        "questionText": "0.125 is equivalent to:",
        "options": [
          "1/6",
          "1/7",
          "1/8",
          "1/9"
        ],
        "correctAnswer": "C",
        "answerText": "1/8",
        "explanation": "0.125 = 125/1000 = 1/8."
      },
      {
        "id": "supplied-fractions-decimals-003",
        "number": 3,
        "questionText": "What is 3/4 of 0.8?",
        "options": [
          "0.5",
          "0.6",
          "0.7",
          "0.8"
        ],
        "correctAnswer": "B",
        "answerText": "0.6",
        "explanation": "0.8 × 3/4 = 0.6."
      },
      {
        "id": "supplied-fractions-decimals-004",
        "number": 4,
        "questionText": "Which fraction is closest to 0.33?",
        "options": [
          "1/2",
          "1/4",
          "1/3",
          "2/5"
        ],
        "correctAnswer": "C",
        "answerText": "1/3",
        "explanation": "1/3 is about 0.333, closest to 0.33."
      },
      {
        "id": "supplied-fractions-decimals-005",
        "number": 5,
        "questionText": "0.07 × 100 = ?",
        "options": [
          "0.7",
          "7",
          "70",
          "700"
        ],
        "correctAnswer": "B",
        "answerText": "7",
        "explanation": "Multiplying by 100 moves the decimal two places: 0.07 × 100 = 7."
      },
      {
        "id": "supplied-fractions-decimals-006",
        "number": 6,
        "questionText": "Which is smallest?",
        "options": [
          "0.505",
          "0.55",
          "0.5005",
          "0.504"
        ],
        "correctAnswer": "C",
        "answerText": "0.5005",
        "explanation": "0.5005 is less than 0.505, 0.55, and 0.504."
      },
      {
        "id": "supplied-fractions-decimals-007",
        "number": 7,
        "questionText": "5/8 as a decimal is:",
        "options": [
          "0.625",
          "0.652",
          "0.685",
          "0.725"
        ],
        "correctAnswer": "A",
        "answerText": "0.625",
        "explanation": "5 ÷ 8 = 0.625."
      },
      {
        "id": "supplied-fractions-decimals-008",
        "number": 8,
        "questionText": "What is 1.2 ÷ 0.1?",
        "options": [
          "0.12",
          "1.2",
          "12",
          "120"
        ],
        "correctAnswer": "C",
        "answerText": "12",
        "explanation": "1.2 ÷ 0.1 = 12."
      },
      {
        "id": "supplied-fractions-decimals-009",
        "number": 9,
        "questionText": "Which fraction is greater than 3/5?",
        "options": [
          "5/9",
          "7/12",
          "13/20",
          "1/2"
        ],
        "correctAnswer": "C",
        "answerText": "13/20",
        "explanation": "13/20 = 0.65, which is greater than 3/5 = 0.6."
      },
      {
        "id": "supplied-fractions-decimals-010",
        "number": 10,
        "questionText": "0.999 is how much less than 1?",
        "options": [
          "0.1",
          "0.01",
          "0.001",
          "0.0001"
        ],
        "correctAnswer": "C",
        "answerText": "0.001",
        "explanation": "1 − 0.999 = 0.001."
      },
      {
        "id": "supplied-fractions-decimals-011",
        "number": 11,
        "questionText": "2/3 + 1/6 = ?",
        "options": [
          "3/9",
          "4/6",
          "5/6",
          "1"
        ],
        "correctAnswer": "C",
        "answerText": "5/6",
        "explanation": "2/3 + 1/6 = 4/6 + 1/6 = 5/6."
      },
      {
        "id": "supplied-fractions-decimals-012",
        "number": 12,
        "questionText": "0.4 × 0.4 = ?",
        "options": [
          "0.16",
          "1.6",
          "0.8",
          "0.04"
        ],
        "correctAnswer": "A",
        "answerText": "0.16",
        "explanation": "4 tenths × 4 tenths = 16 hundredths, or 0.16."
      },
      {
        "id": "supplied-fractions-decimals-013",
        "number": 13,
        "questionText": "Which is equal to 25%?",
        "options": [
          "1/2",
          "1/5",
          "1/4",
          "3/4"
        ],
        "correctAnswer": "C",
        "answerText": "1/4",
        "explanation": "25% = 25/100 = 1/4."
      },
      {
        "id": "supplied-fractions-decimals-014",
        "number": 14,
        "questionText": "A number increases from 0.25 to 0.5. It has:",
        "options": [
          "Doubled",
          "Tripled",
          "Quadrupled",
          "Increased by 25%"
        ],
        "correctAnswer": "A",
        "answerText": "Doubled",
        "explanation": "0.5 is twice 0.25, so the number doubled."
      },
      {
        "id": "supplied-fractions-decimals-015",
        "number": 15,
        "questionText": "7/20 as a decimal is:",
        "options": [
          "0.35",
          "0.75",
          "0.28",
          "0.07"
        ],
        "correctAnswer": "A",
        "answerText": "0.35",
        "explanation": "7/20 = 35/100 = 0.35."
      },
      {
        "id": "supplied-fractions-decimals-016",
        "number": 16,
        "questionText": "Which is largest?",
        "options": [
          "0.707",
          "70.6%",
          "7/10",
          "0.7007"
        ],
        "correctAnswer": "A",
        "answerText": "0.707",
        "explanation": "0.707 is greater than 70.6% = 0.706, 0.7, and 0.7007."
      },
      {
        "id": "supplied-fractions-decimals-017",
        "number": 17,
        "questionText": "1/2 ÷ 1/4 = ?",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correctAnswer": "B",
        "answerText": "2",
        "explanation": "Dividing by 1/4 is multiplying by 4: 1/2 × 4 = 2."
      },
      {
        "id": "supplied-fractions-decimals-018",
        "number": 18,
        "questionText": "0.03 ÷ 0.01 = ?",
        "options": [
          "0.3",
          "3",
          "30",
          "300"
        ],
        "correctAnswer": "B",
        "answerText": "3",
        "explanation": "0.03 ÷ 0.01 = 3."
      },
      {
        "id": "supplied-fractions-decimals-019",
        "number": 19,
        "questionText": "What is 0.375 as a fraction?",
        "options": [
          "3/8",
          "3/10",
          "5/8",
          "7/16"
        ],
        "correctAnswer": "A",
        "answerText": "3/8",
        "explanation": "0.375 = 375/1000 = 3/8 after simplifying."
      },
      {
        "id": "supplied-fractions-decimals-020",
        "number": 20,
        "questionText": "Which fraction equals 0.2?",
        "options": [
          "1/2",
          "1/4",
          "1/5",
          "2/5"
        ],
        "correctAnswer": "C",
        "answerText": "1/5",
        "explanation": "0.2 = 2/10 = 1/5."
      },
      {
        "id": "supplied-fractions-decimals-021",
        "number": 21,
        "questionText": "0.48 + 0.052 = ?",
        "options": [
          "0.532",
          "0.52",
          "0.482",
          "5.32"
        ],
        "correctAnswer": "A",
        "answerText": "0.532",
        "explanation": "0.480 + 0.052 = 0.532."
      },
      {
        "id": "supplied-fractions-decimals-022",
        "number": 22,
        "questionText": "Which is nearest to 1?",
        "options": [
          "9/10",
          "0.99",
          "99/101",
          "0.98"
        ],
        "correctAnswer": "B",
        "answerText": "0.99",
        "explanation": "0.99 is 0.01 from 1; the other choices are farther away."
      },
      {
        "id": "supplied-fractions-decimals-023",
        "number": 23,
        "questionText": "3/5 of 250 = ?",
        "options": [
          "120",
          "130",
          "140",
          "150"
        ],
        "correctAnswer": "D",
        "answerText": "150",
        "explanation": "250 × 3/5 = 50 × 3 = 150."
      },
      {
        "id": "supplied-fractions-decimals-024",
        "number": 24,
        "questionText": "What is 0.001 × 1000?",
        "options": [
          "0.001",
          "0.01",
          "1",
          "10"
        ],
        "correctAnswer": "C",
        "answerText": "1",
        "explanation": "0.001 × 1000 = 1."
      },
      {
        "id": "supplied-fractions-decimals-025",
        "number": 25,
        "questionText": "Which is not equivalent to 1/2?",
        "options": [
          "5/10",
          "50/100",
          "6/12",
          "4/10"
        ],
        "correctAnswer": "D",
        "answerText": "4/10",
        "explanation": "4/10 = 0.4, so it is not equal to 1/2."
      },
      {
        "id": "supplied-fractions-decimals-026",
        "number": 26,
        "questionText": "1.25 + 3/4 = ?",
        "options": [
          "1.75",
          "2.0",
          "2.25",
          "2.5"
        ],
        "correctAnswer": "B",
        "answerText": "2.0",
        "explanation": "3/4 = 0.75; 1.25 + 0.75 = 2.0."
      },
      {
        "id": "supplied-fractions-decimals-027",
        "number": 27,
        "questionText": "Which decimal is exactly halfway between 0.4 and 0.5?",
        "options": [
          "0.44",
          "0.445",
          "0.45",
          "0.455"
        ],
        "correctAnswer": "C",
        "answerText": "0.45",
        "explanation": "The midpoint is (0.4 + 0.5) ÷ 2 = 0.45."
      },
      {
        "id": "supplied-fractions-decimals-028",
        "number": 28,
        "questionText": "5/6 - 1/3 = ?",
        "options": [
          "1/2",
          "2/3",
          "1/3",
          "1/6"
        ],
        "correctAnswer": "A",
        "answerText": "1/2",
        "explanation": "5/6 − 1/3 = 5/6 − 2/6 = 1/2."
      },
      {
        "id": "supplied-fractions-decimals-029",
        "number": 29,
        "questionText": "0.008 written as a fraction in simplest form:",
        "options": [
          "8/100",
          "8/1000",
          "1/125",
          "1/25"
        ],
        "correctAnswer": "C",
        "answerText": "1/125",
        "explanation": "0.008 = 8/1000; dividing top and bottom by 8 gives 1/125."
      },
      {
        "id": "supplied-fractions-decimals-030",
        "number": 30,
        "questionText": "Which statement is true?",
        "options": [
          "0.2>1/4",
          "0.75<3/4",
          "0.125=1/8",
          "0.6=2/5"
        ],
        "correctAnswer": "C",
        "answerText": "0.125=1/8",
        "explanation": "0.125 and 1/8 both equal one eighth."
      }
    ]
  },
  {
    "id": "supplied-ratios-percentages",
    "title": "Ratios and Percentages: Mind Traps",
    "description": "30 questions on ratio reasoning and percentage change.",
    "subject": "MATHS",
    "topicSlug": "percentages",
    "difficulty": "MEDIUM",
    "timeLimitMinutes": 30,
    "source": "Ratios_and_Percentages_Mind_Traps_30Q.pdf",
    "questions": [
      {
        "id": "supplied-ratios-percentages-001",
        "number": 1,
        "questionText": "A ratio is 3:5. If the total is 56, what is the larger part?",
        "options": [
          "21",
          "35",
          "40",
          "42"
        ],
        "correctAnswer": "B",
        "answerText": "35",
        "explanation": "There are 8 ratio parts; 56 ÷ 8 = 7 per part, so the larger share is 5 × 7 = 35."
      },
      {
        "id": "supplied-ratios-percentages-002",
        "number": 2,
        "questionText": "Increase £80 by 25%.",
        "options": [
          "£95",
          "£100",
          "£105",
          "£120"
        ],
        "correctAnswer": "B",
        "answerText": "£100",
        "explanation": "25% of £80 is £20; £80 + £20 = £100."
      },
      {
        "id": "supplied-ratios-percentages-003",
        "number": 3,
        "questionText": "What is 15% of 240?",
        "options": [
          "24",
          "30",
          "36",
          "40"
        ],
        "correctAnswer": "C",
        "answerText": "36",
        "explanation": "0.15 × 240 = 36."
      },
      {
        "id": "supplied-ratios-percentages-004",
        "number": 4,
        "questionText": "A shirt costs £50 after a 20% discount. Original price?",
        "options": [
          "£60",
          "£62.50",
          "£65",
          "£70"
        ],
        "correctAnswer": "B",
        "answerText": "£62.50",
        "explanation": "£50 is 80% of the original price, so £50 ÷ 0.8 = £62.50."
      },
      {
        "id": "supplied-ratios-percentages-005",
        "number": 5,
        "questionText": "Ratio 2:7. Total = 81. Smaller part?",
        "options": [
          "18",
          "20",
          "22",
          "24"
        ],
        "correctAnswer": "A",
        "answerText": "18",
        "explanation": "There are 9 parts; 81 ÷ 9 = 9 per part, so the smaller share is 18."
      },
      {
        "id": "supplied-ratios-percentages-006",
        "number": 6,
        "questionText": "A number increases from 200 to 250. Percentage increase?",
        "options": [
          "20%",
          "25%",
          "30%",
          "50%"
        ],
        "correctAnswer": "B",
        "answerText": "25%",
        "explanation": "The increase is 50; 50 ÷ 200 = 25%."
      },
      {
        "id": "supplied-ratios-percentages-007",
        "number": 7,
        "questionText": "Boys:girls = 4:5. There are 35 girls. How many boys?",
        "options": [
          "24",
          "28",
          "30",
          "32"
        ],
        "correctAnswer": "B",
        "answerText": "28",
        "explanation": "With 35 girls, each of the 5 ratio parts is 7; boys = 4 × 7 = 28."
      },
      {
        "id": "supplied-ratios-percentages-008",
        "number": 8,
        "questionText": "Decrease 360 by 15%.",
        "options": [
          "294",
          "300",
          "306",
          "315"
        ],
        "correctAnswer": "C",
        "answerText": "306",
        "explanation": "15% of 360 is 54; 360 − 54 = 306."
      },
      {
        "id": "supplied-ratios-percentages-009",
        "number": 9,
        "questionText": "What is 125% of 64?",
        "options": [
          "70",
          "75",
          "80",
          "85"
        ],
        "correctAnswer": "C",
        "answerText": "80",
        "explanation": "125% of 64 is 64 + 16 = 80."
      },
      {
        "id": "supplied-ratios-percentages-010",
        "number": 10,
        "questionText": "Ratio 5:3 simplified from?",
        "options": [
          "20:12",
          "25:10",
          "30:24",
          "15:12"
        ],
        "correctAnswer": "A",
        "answerText": "20:12",
        "explanation": "20:12 simplifies by dividing both parts by 4, giving 5:3."
      },
      {
        "id": "supplied-ratios-percentages-011",
        "number": 11,
        "questionText": "A value falls from 500 to 400. Percentage decrease?",
        "options": [
          "10%",
          "15%",
          "20%",
          "25%"
        ],
        "correctAnswer": "C",
        "answerText": "20%",
        "explanation": "The decrease is 100; 100 ÷ 500 = 20%."
      },
      {
        "id": "supplied-ratios-percentages-012",
        "number": 12,
        "questionText": "40% of a number is 72. The number is?",
        "options": [
          "180",
          "160",
          "140",
          "120"
        ],
        "correctAnswer": "A",
        "answerText": "180",
        "explanation": "If 40% is 72, the whole is 72 ÷ 0.4 = 180."
      },
      {
        "id": "supplied-ratios-percentages-013",
        "number": 13,
        "questionText": "Red:blue = 7:9. Total marbles = 128. Blue marbles?",
        "options": [
          "70",
          "72",
          "74",
          "76"
        ],
        "correctAnswer": "B",
        "answerText": "72",
        "explanation": "There are 16 parts; 128 ÷ 16 = 8 per part, so blue = 9 × 8 = 72."
      },
      {
        "id": "supplied-ratios-percentages-014",
        "number": 14,
        "questionText": "Increase by 10%, then by 10% again. Net increase?",
        "options": [
          "20%",
          "21%",
          "19%",
          "22%"
        ],
        "correctAnswer": "B",
        "answerText": "21%",
        "explanation": "Two successive increases give 1.1 × 1.1 = 1.21, a net increase of 21%."
      },
      {
        "id": "supplied-ratios-percentages-015",
        "number": 15,
        "questionText": "25 is what percent of 80?",
        "options": [
          "30%",
          "31.25%",
          "32%",
          "35%"
        ],
        "correctAnswer": "B",
        "answerText": "31.25%",
        "explanation": "25 ÷ 80 = 0.3125 = 31.25%."
      },
      {
        "id": "supplied-ratios-percentages-016",
        "number": 16,
        "questionText": "Ratio 8:5. Larger part is 64. Smaller part?",
        "options": [
          "35",
          "40",
          "45",
          "50"
        ],
        "correctAnswer": "B",
        "answerText": "40",
        "explanation": "64 ÷ 8 = 8 per part; the smaller share is 5 × 8 = 40."
      },
      {
        "id": "supplied-ratios-percentages-017",
        "number": 17,
        "questionText": "A £200 item is reduced by 30%. New price?",
        "options": [
          "£120",
          "£130",
          "£140",
          "£150"
        ],
        "correctAnswer": "C",
        "answerText": "£140",
        "explanation": "After a 30% reduction, 70% remains: 0.7 × £200 = £140."
      },
      {
        "id": "supplied-ratios-percentages-018",
        "number": 18,
        "questionText": "What is 0.5% of 800?",
        "options": [
          "2",
          "4",
          "8",
          "16"
        ],
        "correctAnswer": "B",
        "answerText": "4",
        "explanation": "0.5% = 0.005; 0.005 × 800 = 4."
      },
      {
        "id": "supplied-ratios-percentages-019",
        "number": 19,
        "questionText": "The ratio 12:18 equals?",
        "options": [
          "2:3",
          "3:4",
          "4:5",
          "5:6"
        ],
        "correctAnswer": "A",
        "answerText": "2:3",
        "explanation": "Divide 12:18 by 6 to get 2:3."
      },
      {
        "id": "supplied-ratios-percentages-020",
        "number": 20,
        "questionText": "A quantity doubles. Percentage increase?",
        "options": [
          "50%",
          "100%",
          "150%",
          "200%"
        ],
        "correctAnswer": "B",
        "answerText": "100%",
        "explanation": "Doubling adds one whole original amount, which is a 100% increase."
      },
      {
        "id": "supplied-ratios-percentages-021",
        "number": 21,
        "questionText": "60% of students are girls. There are 150 students. Girls?",
        "options": [
          "80",
          "85",
          "90",
          "95"
        ],
        "correctAnswer": "C",
        "answerText": "90",
        "explanation": "60% of 150 is 0.6 × 150 = 90."
      },
      {
        "id": "supplied-ratios-percentages-022",
        "number": 22,
        "questionText": "A price rises from £40 to £46. Percentage increase?",
        "options": [
          "10%",
          "12%",
          "15%",
          "20%"
        ],
        "correctAnswer": "C",
        "answerText": "15%",
        "explanation": "The rise is £6; £6 ÷ £40 = 15%."
      },
      {
        "id": "supplied-ratios-percentages-023",
        "number": 23,
        "questionText": "Ratio 9:11. Total = 220. Smaller share?",
        "options": [
          "99",
          "100",
          "110",
          "121"
        ],
        "correctAnswer": "A",
        "answerText": "99",
        "explanation": "There are 20 parts; 220 ÷ 20 = 11, so the smaller share is 9 × 11 = 99."
      },
      {
        "id": "supplied-ratios-percentages-024",
        "number": 24,
        "questionText": "After a 20% reduction, a value is 96. Original value?",
        "options": [
          "110",
          "115",
          "120",
          "125"
        ],
        "correctAnswer": "C",
        "answerText": "120",
        "explanation": "96 is 80% of the original, so 96 ÷ 0.8 = 120."
      },
      {
        "id": "supplied-ratios-percentages-025",
        "number": 25,
        "questionText": "What is 75% of 84?",
        "options": [
          "60",
          "62",
          "63",
          "64"
        ],
        "correctAnswer": "C",
        "answerText": "63",
        "explanation": "75% is three quarters; 84 ÷ 4 × 3 = 63."
      },
      {
        "id": "supplied-ratios-percentages-026",
        "number": 26,
        "questionText": "A number is increased by 50% then decreased by 50%. Result compared with original?",
        "options": [
          "Same",
          "25% less",
          "50% less",
          "75% more"
        ],
        "correctAnswer": "B",
        "answerText": "25% less",
        "explanation": "1.5 × 0.5 = 0.75, so the result is 25% below the original."
      },
      {
        "id": "supplied-ratios-percentages-027",
        "number": 27,
        "questionText": "A:B=3:4 and B=28. A=?",
        "options": [
          "18",
          "20",
          "21",
          "24"
        ],
        "correctAnswer": "C",
        "answerText": "21",
        "explanation": "B is 4 parts and equals 28, so each part is 7; A = 3 × 7 = 21."
      },
      {
        "id": "supplied-ratios-percentages-028",
        "number": 28,
        "questionText": "18 is 120% of what number?",
        "options": [
          "12",
          "15",
          "18",
          "20"
        ],
        "correctAnswer": "B",
        "answerText": "15",
        "explanation": "18 ÷ 1.2 = 15."
      },
      {
        "id": "supplied-ratios-percentages-029",
        "number": 29,
        "questionText": "Green:red=5:7. Total=144. Green=?",
        "options": [
          "55",
          "60",
          "65",
          "70"
        ],
        "correctAnswer": "B",
        "answerText": "60",
        "explanation": "There are 12 parts; 144 ÷ 12 = 12, so green = 5 × 12 = 60."
      },
      {
        "id": "supplied-ratios-percentages-030",
        "number": 30,
        "questionText": "Success rate rises from 70% to 84%. Relative increase?",
        "options": [
          "14%",
          "18%",
          "20%",
          "24%"
        ],
        "correctAnswer": "C",
        "answerText": "20%",
        "explanation": "The rise is 14 percentage points; 14 ÷ 70 = 20% relative increase."
      }
    ]
  }
];
