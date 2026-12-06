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
  }
];
