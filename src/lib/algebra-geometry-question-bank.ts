export interface AlgebraGeometryQuestion {
  id: string; subject: "MATHS"; topicSlug: "algebra-geometry"; difficulty: "HARD";
  questionText: string; options: string[]; correctAnswer: string; explanation: string;
  cognitiveSteps: string[]; distractorAnalysis: Record<string, string>; section: string;
}

export const ALGEBRA_GEOMETRY_QUESTIONS: AlgebraGeometryQuestion[] = [
  {
    "id": "algebra-geometry-001",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular poster for the school foyer has length (20x + 20) mm and width 10 mm less than (10x + 30). Its perimeter is 680 mm. A square label with side equal to the poster width is added. Find the combined area in cm².",
    "options": [
      "408",
      "40800",
      "264",
      "453.33"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 60x + 80 = 680, so x = 10. Substituting gives L = 220 mm and W = 120 mm. Apply L × W + W² to the dimensions above. This gives 40800 mm²; divide by 100 to obtain 408 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 30) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 60x + 80 = 680. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "40800: left the result in mm² instead of converting it to cm².",
      "C": "264: The square label area was not added to the rectangle area.",
      "D": "453.33: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Poster and square panel"
  },
  {
    "id": "algebra-geometry-002",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular poster for the museum lobby has length (30x + 40) mm and width 40 mm less than (20x + 60). Its perimeter is 1320 mm. A square label with side equal to the poster width is added. Find the combined area in cm².",
    "options": [
      "171600",
      "1040",
      "2032.8",
      "1716"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 100x + 120 = 1320, so x = 12. Substituting gives L = 400 mm and W = 260 mm. Apply L × W + W² to the dimensions above. This gives 171600 mm²; divide by 100 to obtain 1716 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 60) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 100x + 120 = 1320. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "171600: left the result in mm² instead of converting it to cm².",
      "B": "1040: The square label area was not added to the rectangle area.",
      "C": "2032.8: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Poster and square panel"
  },
  {
    "id": "algebra-geometry-003",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular poster for the theatre entrance has length (40x + 60) mm and width 30 mm less than (30x + 90). Its perimeter is 2200 mm. A square label with side equal to the poster width is added. Find the combined area in cm².",
    "options": [
      "2976",
      "5657.14",
      "5280",
      "528000"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 140x + 240 = 2200, so x = 14. Substituting gives L = 620 mm and W = 480 mm. Apply L × W + W² to the dimensions above. This gives 528000 mm²; divide by 100 to obtain 5280 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 90) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 240 = 2200. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2976: The square label area was not added to the rectangle area.",
      "B": "5657.14: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "528000: left the result in mm² instead of converting it to cm²."
    },
    "section": "Poster and square panel"
  },
  {
    "id": "algebra-geometry-004",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular poster for the library corridor has length (50x + 80) mm and width 80 mm less than (40x + 40). Its perimeter is 2960 mm. A square label with side equal to the poster width is added. Find the combined area in cm².",
    "options": [
      "10195.56",
      "8880",
      "888000",
      "5280"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 180x + 80 = 2960, so x = 16. Substituting gives L = 880 mm and W = 600 mm. Apply L × W + W² to the dimensions above. This gives 888000 mm²; divide by 100 to obtain 8880 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 40) − 80.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 180x + 80 = 2960. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "10195.56: treated “80 mm less” as “80 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "888000: left the result in mm² instead of converting it to cm².",
      "D": "5280: The square label area was not added to the rectangle area."
    },
    "section": "Poster and square panel"
  },
  {
    "id": "algebra-geometry-005",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular poster for the science centre has length (60x + 100) mm and width 50 mm less than (50x + 70). Its perimeter is 4200 mm. A square label with side equal to the poster width is added. Find the combined area in cm².",
    "options": [
      "19320",
      "1932000",
      "10856",
      "20465.45"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 220x + 240 = 4200, so x = 18. Substituting gives L = 1180 mm and W = 920 mm. Apply L × W + W² to the dimensions above. This gives 1932000 mm²; divide by 100 to obtain 19320 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 70) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 220x + 240 = 4200. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "1932000: left the result in mm² instead of converting it to cm².",
      "C": "10856: The square label area was not added to the rectangle area.",
      "D": "20465.45: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Poster and square panel"
  },
  {
    "id": "algebra-geometry-006",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular plot in the community garden measures (30x + 50) mm by W, where W is 30 mm less than (30x + 40). Its perimeter is 1320 mm. Two strips, each 30 mm wide, run along the edges measuring the stated length. Find the combined strip area in cm².",
    "options": [
      "21000",
      "105",
      "192",
      "210"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 120x + 120 = 1320, so x = 10. Substituting gives L = 350 mm and W = 310 mm. Apply 2 × L × strip width to the dimensions above. This gives 21000 mm²; divide by 100 to obtain 210 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 40) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 120 = 1320. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × L × strip width; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "21000: left the result in mm² instead of converting it to cm².",
      "B": "105: Only one of the two border strips was counted.",
      "C": "192: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Border around a rectangular plot"
  },
  {
    "id": "algebra-geometry-007",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular plot in the school allotment measures (40x + 70) mm by W, where W is 80 mm less than (40x + 70). Its perimeter is 2040 mm. Two strips, each 40 mm wide, run along the edges measuring the stated length. Find the combined strip area in cm².",
    "options": [
      "220",
      "376",
      "440",
      "44000"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 160x + 120 = 2040, so x = 12. Substituting gives L = 550 mm and W = 470 mm. Apply 2 × L × strip width to the dimensions above. This gives 44000 mm²; divide by 100 to obtain 440 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 70) − 80.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 120 = 2040. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × L × strip width; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "220: Only one of the two border strips was counted.",
      "B": "376: treated “80 mm less” as “80 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "44000: left the result in mm² instead of converting it to cm²."
    },
    "section": "Border around a rectangular plot"
  },
  {
    "id": "algebra-geometry-008",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular plot in the park plot measures (50x + 90) mm by W, where W is 50 mm less than (50x + 100). Its perimeter is 3080 mm. Two strips, each 50 mm wide, run along the edges measuring the stated length. Find the combined strip area in cm².",
    "options": [
      "740",
      "790",
      "79000",
      "395"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 200x + 280 = 3080, so x = 14. Substituting gives L = 790 mm and W = 750 mm. Apply 2 × L × strip width to the dimensions above. This gives 79000 mm²; divide by 100 to obtain 790 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 100) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 280 = 3080. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × L × strip width; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "740: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "79000: left the result in mm² instead of converting it to cm².",
      "D": "395: Only one of the two border strips was counted."
    },
    "section": "Border around a rectangular plot"
  },
  {
    "id": "algebra-geometry-009",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular plot in the greenhouse measures (60x + 20) mm by W, where W is 20 mm less than (10x + 50). Its perimeter is 2340 mm. Two strips, each 20 mm wide, run along the edges measuring the stated length. Find the combined strip area in cm².",
    "options": [
      "392",
      "39200",
      "196",
      "378.29"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 140x + 100 = 2340, so x = 16. Substituting gives L = 980 mm and W = 190 mm. Apply 2 × L × strip width to the dimensions above. This gives 39200 mm²; divide by 100 to obtain 392 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 50) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 100 = 2340. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × L × strip width; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "39200: left the result in mm² instead of converting it to cm².",
      "C": "196: Only one of the two border strips was counted.",
      "D": "378.29: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Border around a rectangular plot"
  },
  {
    "id": "algebra-geometry-010",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular plot in the sports ground measures (20x + 40) mm by W, where W is 20 mm less than (20x + 80). Its perimeter is 1640 mm. Two strips, each 30 mm wide, run along the edges measuring the stated length. Find the combined strip area in cm².",
    "options": [
      "24000",
      "120",
      "228",
      "240"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 80x + 200 = 1640, so x = 18. Substituting gives L = 400 mm and W = 420 mm. Apply 2 × L × strip width to the dimensions above. This gives 24000 mm²; divide by 100 to obtain 240 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 80) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 200 = 1640. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × L × strip width; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "24000: left the result in mm² instead of converting it to cm².",
      "B": "120: Only one of the two border strips was counted.",
      "C": "228: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Border around a rectangular plot"
  },
  {
    "id": "algebra-geometry-011",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "At the school hall, a square panel of side W is attached along a full rectangle edge of length W. The rectangle has length (40x + 80) mm and width W, where W is 50 mm less than (50x + 50); its perimeter is 1960 mm. What is the perimeter of the joined outline in cm?",
    "options": [
      "196",
      "304.89",
      "296",
      "2960"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 180x + 160 = 1960, so x = 10. Substituting gives L = 480 mm and W = 500 mm. Apply 2L + 4W to the dimensions above. This gives 2960 mm; divide by 10 to obtain 296 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 50) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 180x + 160 = 1960. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "196: The attached square’s outside edges were omitted; only the rectangle perimeter was used.",
      "B": "304.89: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "2960: left the result in mm instead of converting it to cm."
    },
    "section": "Perimeter of a joined square and rectangle"
  },
  {
    "id": "algebra-geometry-012",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "At the art studio, a square panel of side W is attached along a full rectangle edge of length W. The rectangle has length (50x + 100) mm and width W, where W is 20 mm less than (10x + 80); its perimeter is 1760 mm. What is the perimeter of the joined outline in cm?",
    "options": [
      "218.67",
      "212",
      "2120",
      "176"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 120x + 320 = 1760, so x = 12. Substituting gives L = 700 mm and W = 180 mm. Apply 2L + 4W to the dimensions above. This gives 2120 mm; divide by 10 to obtain 212 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 80) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 320 = 1760. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "218.67: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "2120: left the result in mm instead of converting it to cm.",
      "D": "176: The attached square’s outside edges were omitted; only the rectangle perimeter was used."
    },
    "section": "Perimeter of a joined square and rectangle"
  },
  {
    "id": "algebra-geometry-013",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "At the visitor centre, a square panel of side W is attached along a full rectangle edge of length W. The rectangle has length (60x + 30) mm and width W, where W is 20 mm less than (20x + 30); its perimeter is 2320 mm. What is the perimeter of the joined outline in cm?",
    "options": [
      "290",
      "2900",
      "232",
      "296"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 160x + 80 = 2320, so x = 14. Substituting gives L = 870 mm and W = 290 mm. Apply 2L + 4W to the dimensions above. This gives 2900 mm; divide by 10 to obtain 290 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 30) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 80 = 2320. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "B": "2900: left the result in mm instead of converting it to cm.",
      "C": "232: The attached square’s outside edges were omitted; only the rectangle perimeter was used.",
      "D": "296: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Perimeter of a joined square and rectangle"
  },
  {
    "id": "algebra-geometry-014",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "At the clubhouse, a square panel of side W is attached along a full rectangle edge of length W. The rectangle has length (20x + 50) mm and width W, where W is 60 mm less than (30x + 60); its perimeter is 1700 mm. What is the perimeter of the joined outline in cm?",
    "options": [
      "2660",
      "170",
      "275.6",
      "266"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 100x + 100 = 1700, so x = 16. Substituting gives L = 370 mm and W = 480 mm. Apply 2L + 4W to the dimensions above. This gives 2660 mm; divide by 10 to obtain 266 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 60) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 100x + 100 = 1700. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "2660: left the result in mm instead of converting it to cm.",
      "B": "170: The attached square’s outside edges were omitted; only the rectangle perimeter was used.",
      "C": "275.6: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Perimeter of a joined square and rectangle"
  },
  {
    "id": "algebra-geometry-015",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "At the theatre workshop, a square panel of side W is attached along a full rectangle edge of length W. The rectangle has length (30x + 70) mm and width W, where W is 40 mm less than (40x + 90); its perimeter is 2760 mm. What is the perimeter of the joined outline in cm?",
    "options": [
      "276",
      "436.86",
      "430",
      "4300"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 140x + 240 = 2760, so x = 18. Substituting gives L = 610 mm and W = 770 mm. Apply 2L + 4W to the dimensions above. This gives 4300 mm; divide by 10 to obtain 430 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 90) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 240 = 2760. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "276: The attached square’s outside edges were omitted; only the rectangle perimeter was used.",
      "B": "436.86: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "4300: left the result in mm instead of converting it to cm."
    },
    "section": "Perimeter of a joined square and rectangle"
  },
  {
    "id": "algebra-geometry-016",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A right-angled triangular pennant is cut from a rectangular sheet at the school play. The sheet has length (50x + 20) mm and width W, where W is 20 mm less than (20x + 60); its perimeter is 1520 mm. The pennant’s base is the sheet length and its perpendicular height is half the sheet width. Find the pennant area in cm².",
    "options": [
      "329.96",
      "312",
      "31200",
      "624"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 140x + 120 = 1520, so x = 10. Substituting gives L = 520 mm and W = 240 mm. Apply L × W ÷ 4 to the dimensions above. This gives 31200 mm²; divide by 100 to obtain 312 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 60) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 120 = 1520. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "329.96: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "31200: left the result in mm² instead of converting it to cm².",
      "D": "624: The triangle area was calculated without the final division by 2."
    },
    "section": "Triangular pennant cut from a sheet"
  },
  {
    "id": "algebra-geometry-017",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A right-angled triangular pennant is cut from a rectangular sheet at the sports day. The sheet has length (60x + 40) mm and width W, where W is 60 mm less than (30x + 90); its perimeter is 2300 mm. The pennant’s base is the sheet length and its perpendicular height is half the sheet width. Find the pennant area in cm².",
    "options": [
      "741",
      "74100",
      "1482",
      "799"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 180x + 140 = 2300, so x = 12. Substituting gives L = 760 mm and W = 390 mm. Apply L × W ÷ 4 to the dimensions above. This gives 74100 mm²; divide by 100 to obtain 741 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 90) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 180x + 140 = 2300. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "74100: left the result in mm² instead of converting it to cm².",
      "C": "1482: The triangle area was calculated without the final division by 2.",
      "D": "799: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Triangular pennant cut from a sheet"
  },
  {
    "id": "algebra-geometry-018",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A right-angled triangular pennant is cut from a rectangular sheet at the charity fair. The sheet has length (20x + 60) mm and width W, where W is 40 mm less than (40x + 40); its perimeter is 1800 mm. The pennant’s base is the sheet length and its perpendicular height is half the sheet width. Find the pennant area in cm².",
    "options": [
      "47600",
      "952",
      "459.56",
      "476"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 120x + 120 = 1800, so x = 14. Substituting gives L = 340 mm and W = 560 mm. Apply L × W ÷ 4 to the dimensions above. This gives 47600 mm²; divide by 100 to obtain 476 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 40) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 120 = 1800. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "47600: left the result in mm² instead of converting it to cm².",
      "B": "952: The triangle area was calculated without the final division by 2.",
      "C": "459.56: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Triangular pennant cut from a sheet"
  },
  {
    "id": "algebra-geometry-019",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A right-angled triangular pennant is cut from a rectangular sheet at the dance show. The sheet has length (30x + 80) mm and width W, where W is 100 mm less than (50x + 70); its perimeter is 2660 mm. The pennant’s base is the sheet length and its perpendicular height is half the sheet width. Find the pennant area in cm².",
    "options": [
      "2156",
      "1024.56",
      "1078",
      "107800"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 160x + 100 = 2660, so x = 16. Substituting gives L = 560 mm and W = 770 mm. Apply L × W ÷ 4 to the dimensions above. This gives 107800 mm²; divide by 100 to obtain 1078 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 70) − 100.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 100 = 2660. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2156: The triangle area was calculated without the final division by 2.",
      "B": "1024.56: treated “100 mm less” as “100 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "107800: left the result in mm² instead of converting it to cm²."
    },
    "section": "Triangular pennant cut from a sheet"
  },
  {
    "id": "algebra-geometry-020",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A right-angled triangular pennant is cut from a rectangular sheet at the book festival. The sheet has length (40x + 100) mm and width W, where W is 10 mm less than (10x + 100); its perimeter is 2180 mm. The pennant’s base is the sheet length and its perpendicular height is half the sheet width. Find the pennant area in cm².",
    "options": [
      "574.86",
      "553.5",
      "55350",
      "1107"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 100x + 380 = 2180, so x = 18. Substituting gives L = 820 mm and W = 270 mm. Apply L × W ÷ 4 to the dimensions above. This gives 55350 mm²; divide by 100 to obtain 553.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 100) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 100x + 380 = 2180. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "574.86: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "55350: left the result in mm² instead of converting it to cm².",
      "D": "1107: The triangle area was calculated without the final division by 2."
    },
    "section": "Triangular pennant cut from a sheet"
  },
  {
    "id": "algebra-geometry-021",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium is printed on a rectangular sheet at the museum. Its parallel sides are the sheet’s length (60x + 50) mm and width W, where W is 60 mm less than (60x + 50). The sheet perimeter is 2480 mm. The trapezium height is half its shorter parallel side. Calculate its area in cm².",
    "options": [
      "1829",
      "182900",
      "3658",
      "2015"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 240x + 80 = 2480, so x = 10. Substituting gives L = 650 mm and W = 590 mm. Apply (L + W) × W ÷ 4 to the dimensions above. This gives 182900 mm²; divide by 100 to obtain 1829 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (60x + 50) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 240x + 80 = 2480. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "182900: left the result in mm² instead of converting it to cm².",
      "C": "3658: The trapezium formula was used without halving the sum of the parallel sides.",
      "D": "2015: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Trapezium printed inside a sheet"
  },
  {
    "id": "algebra-geometry-022",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium is printed on a rectangular sheet at the market stall. Its parallel sides are the sheet’s length (20x + 70) mm and width W, where W is 20 mm less than (20x + 70). The sheet perimeter is 1200 mm. The trapezium height is half its shorter parallel side. Calculate its area in cm².",
    "options": [
      "43500",
      "870",
      "465",
      "435"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 80x + 240 = 1200, so x = 12. Substituting gives L = 310 mm and W = 290 mm. Apply (L + W) × W ÷ 4 to the dimensions above. This gives 43500 mm²; divide by 100 to obtain 435 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 70) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 240 = 1200. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "43500: left the result in mm² instead of converting it to cm².",
      "B": "870: The trapezium formula was used without halving the sum of the parallel sides.",
      "C": "465: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Trapezium printed inside a sheet"
  },
  {
    "id": "algebra-geometry-023",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium is printed on a rectangular sheet at the school entrance. Its parallel sides are the sheet’s length (30x + 90) mm and width W, where W is 30 mm less than (30x + 90). The sheet perimeter is 1980 mm. The trapezium height is half its shorter parallel side. Calculate its area in cm².",
    "options": [
      "2376",
      "1262.25",
      "1188",
      "118800"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 120x + 300 = 1980, so x = 14. Substituting gives L = 510 mm and W = 480 mm. Apply (L + W) × W ÷ 4 to the dimensions above. This gives 118800 mm²; divide by 100 to obtain 1188 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 90) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 300 = 1980. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2376: The trapezium formula was used without halving the sum of the parallel sides.",
      "B": "1262.25: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "118800: left the result in mm² instead of converting it to cm²."
    },
    "section": "Trapezium printed inside a sheet"
  },
  {
    "id": "algebra-geometry-024",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium is printed on a rectangular sheet at the garden centre. Its parallel sides are the sheet’s length (40x + 20) mm and width W, where W is 40 mm less than (40x + 20). The sheet perimeter is 2560 mm. The trapezium height is half its shorter parallel side. Calculate its area in cm².",
    "options": [
      "2112",
      "1984",
      "198400",
      "3968"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 160x + 0 = 2560, so x = 16. Substituting gives L = 660 mm and W = 620 mm. Apply (L + W) × W ÷ 4 to the dimensions above. This gives 198400 mm²; divide by 100 to obtain 1984 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 20) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 0 = 2560. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2112: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "198400: left the result in mm² instead of converting it to cm².",
      "D": "3968: The trapezium formula was used without halving the sum of the parallel sides."
    },
    "section": "Trapezium printed inside a sheet"
  },
  {
    "id": "algebra-geometry-025",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium is printed on a rectangular sheet at the sports pavilion. Its parallel sides are the sheet’s length (50x + 40) mm and width W, where W is 50 mm less than (50x + 40). The sheet perimeter is 3660 mm. The trapezium height is half its shorter parallel side. Calculate its area in cm².",
    "options": [
      "4071.75",
      "407175",
      "8143.5",
      "4300.5"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 200x + 60 = 3660, so x = 18. Substituting gives L = 940 mm and W = 890 mm. Apply (L + W) × W ÷ 4 to the dimensions above. This gives 407175 mm²; divide by 100 to obtain 4071.75 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 40) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 60 = 3660. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "407175: left the result in mm² instead of converting it to cm².",
      "C": "8143.5: The trapezium formula was used without halving the sum of the parallel sides.",
      "D": "4300.5: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Trapezium printed inside a sheet"
  },
  {
    "id": "algebra-geometry-026",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A display at the school hall combines a rectangle and a parallelogram. Both have base (20x + 80) mm. The rectangle’s other side is W, where W is 10 mm less than (10x + 80); its perimeter is 900 mm. The parallelogram’s perpendicular height is half W. Find the combined area in cm².",
    "options": [
      "71400",
      "476",
      "733.33",
      "714"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 60x + 300 = 900, so x = 10. Substituting gives L = 280 mm and W = 170 mm. Apply L × W + L × W ÷ 2 to the dimensions above. This gives 71400 mm²; divide by 100 to obtain 714 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 80) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 60x + 300 = 900. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "71400: left the result in mm² instead of converting it to cm².",
      "B": "476: Only the rectangle area was counted; the parallelogram area was omitted.",
      "C": "733.33: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Rectangle and parallelogram display"
  },
  {
    "id": "algebra-geometry-027",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A display at the community centre combines a rectangle and a parallelogram. Both have base (30x + 100) mm. The rectangle’s other side is W, where W is 40 mm less than (20x + 30); its perimeter is 1380 mm. The parallelogram’s perpendicular height is half W. Find the combined area in cm².",
    "options": [
      "1058",
      "1718.04",
      "1587",
      "158700"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 100x + 180 = 1380, so x = 12. Substituting gives L = 460 mm and W = 230 mm. Apply L × W + L × W ÷ 2 to the dimensions above. This gives 158700 mm²; divide by 100 to obtain 1587 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 30) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 100x + 180 = 1380. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1058: Only the rectangle area was counted; the parallelogram area was omitted.",
      "B": "1718.04: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "158700: left the result in mm² instead of converting it to cm²."
    },
    "section": "Rectangle and parallelogram display"
  },
  {
    "id": "algebra-geometry-028",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A display at the library combines a rectangle and a parallelogram. Both have base (40x + 30) mm. The rectangle’s other side is W, where W is 30 mm less than (30x + 60); its perimeter is 2080 mm. The parallelogram’s perpendicular height is half W. Find the combined area in cm².",
    "options": [
      "4036.87",
      "3982.5",
      "398250",
      "2655"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 140x + 120 = 2080, so x = 14. Substituting gives L = 590 mm and W = 450 mm. Apply L × W + L × W ÷ 2 to the dimensions above. This gives 398250 mm²; divide by 100 to obtain 3982.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 60) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 120 = 2080. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "4036.87: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "398250: left the result in mm² instead of converting it to cm².",
      "D": "2655: Only the rectangle area was counted; the parallelogram area was omitted."
    },
    "section": "Rectangle and parallelogram display"
  },
  {
    "id": "algebra-geometry-029",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A display at the museum combines a rectangle and a parallelogram. Both have base (50x + 50) mm. The rectangle’s other side is W, where W is 80 mm less than (40x + 90); its perimeter is 3000 mm. The parallelogram’s perpendicular height is half W. Find the combined area in cm².",
    "options": [
      "8287.5",
      "828750",
      "5525",
      "8435.65"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 180x + 120 = 3000, so x = 16. Substituting gives L = 850 mm and W = 650 mm. Apply L × W + L × W ÷ 2 to the dimensions above. This gives 828750 mm²; divide by 100 to obtain 8287.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 90) − 80.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 180x + 120 = 3000. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "828750: left the result in mm² instead of converting it to cm².",
      "C": "5525: Only the rectangle area was counted; the parallelogram area was omitted.",
      "D": "8435.65: treated “80 mm less” as “80 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Rectangle and parallelogram display"
  },
  {
    "id": "algebra-geometry-030",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A display at the scout hut combines a rectangle and a parallelogram. Both have base (60x + 70) mm. The rectangle’s other side is W, where W is 50 mm less than (50x + 40); its perimeter is 4080 mm. The parallelogram’s perpendicular height is half W. Find the combined area in cm².",
    "options": [
      "1535250",
      "10235",
      "15520.6",
      "15352.5"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 220x + 120 = 4080, so x = 18. Substituting gives L = 1150 mm and W = 890 mm. Apply L × W + L × W ÷ 2 to the dimensions above. This gives 1535250 mm²; divide by 100 to obtain 15352.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 40) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 220x + 120 = 4080. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1535250: left the result in mm² instead of converting it to cm².",
      "B": "10235: Only the rectangle area was counted; the parallelogram area was omitted.",
      "C": "15520.6: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Rectangle and parallelogram display"
  },
  {
    "id": "algebra-geometry-031",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A cuboid parcel box made at the parcel workshop has length (30x + 20) mm, width W with W 30 mm less than (30x + 90), and height (10x + 80) mm. The total length of all 12 edges is 3440 mm. Find its volume in cm³.",
    "options": [
      "115.2",
      "19891.31",
      "20736",
      "20736000"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 280x + 640 = 3440, so x = 10. Substituting gives L = 320 mm and W = 360 mm, with H = 180 mm. Apply L × W × H to the dimensions above. This gives 20736000 mm³; divide by 1000 to obtain 20736 cm³.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 90) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 280x + 640 = 3440. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W × H; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm³ to cm³ by dividing by 1000."
    ],
    "distractorAnalysis": {
      "A": "115.2: Only the base area was calculated; the cuboid height was not included.",
      "B": "19891.31: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "20736000: left the result in mm³ instead of converting it to cm³."
    },
    "section": "Cuboid volume"
  },
  {
    "id": "algebra-geometry-032",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A cuboid parcel box made at the camping shop has length (40x + 40) mm, width W with W 80 mm less than (40x + 40), and height (20x + 90) mm. The total length of all 12 edges is 5160 mm. Find its volume in cm³.",
    "options": [
      "72835.97",
      "75504",
      "75504000",
      "228.8"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 400x + 360 = 5160, so x = 12. Substituting gives L = 520 mm and W = 440 mm, with H = 330 mm. Apply L × W × H to the dimensions above. This gives 75504000 mm³; divide by 1000 to obtain 75504 cm³.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 40) − 80.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 400x + 360 = 5160. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W × H; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm³ to cm³ by dividing by 1000."
    ],
    "distractorAnalysis": {
      "A": "72835.97: treated “80 mm less” as “80 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "75504000: left the result in mm³ instead of converting it to cm³.",
      "D": "228.8: Only the base area was calculated; the cuboid height was not included."
    },
    "section": "Cuboid volume"
  },
  {
    "id": "algebra-geometry-033",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A cuboid parcel box made at the school office has length (50x + 60) mm, width W with W 50 mm less than (50x + 70), and height (30x + 30) mm. The total length of all 12 edges is 7720 mm. Find its volume in cm³.",
    "options": [
      "246240",
      "246240000",
      "547.2",
      "240746.22"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 520x + 440 = 7720, so x = 14. Substituting gives L = 760 mm and W = 720 mm, with H = 450 mm. Apply L × W × H to the dimensions above. This gives 246240000 mm³; divide by 1000 to obtain 246240 cm³.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 70) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 520x + 440 = 7720. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W × H; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm³ to cm³ by dividing by 1000."
    ],
    "distractorAnalysis": {
      "B": "246240000: left the result in mm³ instead of converting it to cm³.",
      "C": "547.2: Only the base area was calculated; the cuboid height was not included.",
      "D": "240746.22: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Cuboid volume"
  },
  {
    "id": "algebra-geometry-034",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A cuboid parcel box made at the museum store has length (60x + 80) mm, width W with W 20 mm less than (10x + 100), and height (10x + 40) mm. The total length of all 12 edges is 5920 mm. Find its volume in cm³.",
    "options": [
      "49920000",
      "249.6",
      "54161.25",
      "49920"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 320x + 800 = 5920, so x = 16. Substituting gives L = 1040 mm and W = 240 mm, with H = 200 mm. Apply L × W × H to the dimensions above. This gives 49920000 mm³; divide by 1000 to obtain 49920 cm³.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 100) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 320x + 800 = 5920. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W × H; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm³ to cm³ by dividing by 1000."
    ],
    "distractorAnalysis": {
      "A": "49920000: left the result in mm³ instead of converting it to cm³.",
      "B": "249.6: Only the base area was calculated; the cuboid height was not included.",
      "C": "54161.25: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Cuboid volume"
  },
  {
    "id": "algebra-geometry-035",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A cuboid parcel box made at the craft room has length (20x + 100) mm, width W with W 20 mm less than (20x + 50), and height (20x + 50) mm. The total length of all 12 edges is 5040 mm. Find its volume in cm³.",
    "options": [
      "179.4",
      "73824.07",
      "73554",
      "73554000"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 240x + 720 = 5040, so x = 18. Substituting gives L = 460 mm and W = 390 mm, with H = 410 mm. Apply L × W × H to the dimensions above. This gives 73554000 mm³; divide by 1000 to obtain 73554 cm³.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 50) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 240x + 720 = 5040. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W × H; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm³ to cm³ by dividing by 1000."
    ],
    "distractorAnalysis": {
      "A": "179.4: Only the base area was calculated; the cuboid height was not included.",
      "B": "73824.07: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "73554000: left the result in mm³ instead of converting it to cm³."
    },
    "section": "Cuboid volume"
  },
  {
    "id": "algebra-geometry-036",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor at the school has length (40x + 50) mm and width W, where W is 50 mm less than (50x + 100). Its perimeter is 2000 mm. A corner recess measuring one third of the floor length by half its width is removed. Find the remaining floor area in cm².",
    "options": [
      "2009",
      "2062.5",
      "206250",
      "2475"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 180x + 200 = 2000, so x = 10. Substituting gives L = 450 mm and W = 550 mm. Apply L × W − L × W ÷ 6 to the dimensions above. This gives 206250 mm²; divide by 100 to obtain 2062.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 100) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 180x + 200 = 2000. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − L × W ÷ 6; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2009: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "206250: left the result in mm² instead of converting it to cm².",
      "D": "2475: The corner recess was not subtracted from the whole floor."
    },
    "section": "L-shaped floor with a recess"
  },
  {
    "id": "algebra-geometry-037",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor at the community hall has length (50x + 70) mm and width W, where W is 20 mm less than (10x + 50). Its perimeter is 1640 mm. A corner recess measuring one third of the floor length by half its width is removed. Find the remaining floor area in cm².",
    "options": [
      "837.5",
      "83750",
      "1005",
      "972.69"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 120x + 200 = 1640, so x = 12. Substituting gives L = 670 mm and W = 150 mm. Apply L × W − L × W ÷ 6 to the dimensions above. This gives 83750 mm²; divide by 100 to obtain 837.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 50) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 200 = 1640. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − L × W ÷ 6; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "83750: left the result in mm² instead of converting it to cm².",
      "C": "1005: The corner recess was not subtracted from the whole floor.",
      "D": "972.69: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "L-shaped floor with a recess"
  },
  {
    "id": "algebra-geometry-038",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor at the sports changing room has length (60x + 90) mm and width W, where W is 20 mm less than (20x + 80). Its perimeter is 2540 mm. A corner recess measuring one third of the floor length by half its width is removed. Find the remaining floor area in cm².",
    "options": [
      "263500",
      "3162",
      "2775",
      "2635"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 160x + 300 = 2540, so x = 14. Substituting gives L = 930 mm and W = 340 mm. Apply L × W − L × W ÷ 6 to the dimensions above. This gives 263500 mm²; divide by 100 to obtain 2635 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 80) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 300 = 2540. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − L × W ÷ 6; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "263500: left the result in mm² instead of converting it to cm².",
      "B": "3162: The corner recess was not subtracted from the whole floor.",
      "C": "2775: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "L-shaped floor with a recess"
  },
  {
    "id": "algebra-geometry-039",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor at the library has length (20x + 20) mm and width W, where W is 60 mm less than (30x + 30). Its perimeter is 1580 mm. A corner recess measuring one third of the floor length by half its width is removed. Find the remaining floor area in cm².",
    "options": [
      "1530",
      "1211.8",
      "1275",
      "127500"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 100x + -20 = 1580, so x = 16. Substituting gives L = 340 mm and W = 450 mm. Apply L × W − L × W ÷ 6 to the dimensions above. This gives 127500 mm²; divide by 100 to obtain 1275 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 30) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 100x + -20 = 1580. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − L × W ÷ 6; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1530: The corner recess was not subtracted from the whole floor.",
      "B": "1211.8: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "127500: left the result in mm² instead of converting it to cm²."
    },
    "section": "L-shaped floor with a recess"
  },
  {
    "id": "algebra-geometry-040",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor at the exhibition room has length (30x + 40) mm and width W, where W is 40 mm less than (40x + 60). Its perimeter is 2640 mm. A corner recess measuring one third of the floor length by half its width is removed. Find the remaining floor area in cm².",
    "options": [
      "3521.16",
      "3576.67",
      "357666.67",
      "4292"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 140x + 120 = 2640, so x = 18. Substituting gives L = 580 mm and W = 740 mm. Apply L × W − L × W ÷ 6 to the dimensions above. This gives 357666.67 mm²; divide by 100 to obtain 3576.67 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 60) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 120 = 2640. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − L × W ÷ 6; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "3521.16: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "357666.67: left the result in mm² instead of converting it to cm².",
      "D": "4292: The corner recess was not subtracted from the whole floor."
    },
    "section": "L-shaped floor with a recess"
  },
  {
    "id": "algebra-geometry-041",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square frame for the gallery is cut from a sheet. The outer square side is the rectangle length plus 500 mm; the opening side is W. The rectangle measures (50x + 80) mm by W, where W is 50 mm less than (50x + 80), and has perimeter 2220 mm. Find the frame area in cm².",
    "options": [
      "8855",
      "885500",
      "11664",
      "7245"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 200x + 220 = 2220, so x = 10. Substituting gives L = 580 mm and W = 530 mm. Apply (L + 500)² − W² to the dimensions above. This gives 885500 mm²; divide by 100 to obtain 8855 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 80) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 220 = 2220. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "885500: left the result in mm² instead of converting it to cm².",
      "C": "11664: The opening area was not subtracted from the outside square.",
      "D": "7245: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Square frame around an opening"
  },
  {
    "id": "algebra-geometry-042",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square frame for the school display is cut from a sheet. The outer square side is the rectangle length plus 500 mm; the opening side is W. The rectangle measures (60x + 100) mm by W, where W is 60 mm less than (60x + 100), and has perimeter 3160 mm. Find the frame area in cm².",
    "options": [
      "1164800",
      "17424",
      "9152",
      "11648"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 240x + 280 = 3160, so x = 12. Substituting gives L = 820 mm and W = 760 mm. Apply (L + 500)² − W² to the dimensions above. This gives 1164800 mm²; divide by 100 to obtain 11648 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (60x + 100) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 240x + 280 = 3160. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1164800: left the result in mm² instead of converting it to cm².",
      "B": "17424: The opening area was not subtracted from the outside square.",
      "C": "9152: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Square frame around an opening"
  },
  {
    "id": "algebra-geometry-043",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square frame for the history centre is cut from a sheet. The outer square side is the rectangle length plus 500 mm; the opening side is W. The rectangle measures (20x + 30) mm by W, where W is 20 mm less than (20x + 30), and has perimeter 1200 mm. Find the frame area in cm².",
    "options": [
      "6561",
      "5280",
      "5720",
      "572000"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 80x + 80 = 1200, so x = 14. Substituting gives L = 310 mm and W = 290 mm. Apply (L + 500)² − W² to the dimensions above. This gives 572000 mm²; divide by 100 to obtain 5720 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 30) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 80 = 1200. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "6561: The opening area was not subtracted from the outside square.",
      "B": "5280: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "572000: left the result in mm² instead of converting it to cm²."
    },
    "section": "Square frame around an opening"
  },
  {
    "id": "algebra-geometry-044",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square frame for the art room is cut from a sheet. The outer square side is the rectangle length plus 500 mm; the opening side is W. The rectangle measures (30x + 50) mm by W, where W is 30 mm less than (30x + 50), and has perimeter 2060 mm. Find the frame area in cm².",
    "options": [
      "7191",
      "8109",
      "810900",
      "10609"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 120x + 140 = 2060, so x = 16. Substituting gives L = 530 mm and W = 500 mm. Apply (L + 500)² − W² to the dimensions above. This gives 810900 mm²; divide by 100 to obtain 8109 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 50) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 140 = 2060. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "7191: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "810900: left the result in mm² instead of converting it to cm².",
      "D": "10609: The opening area was not subtracted from the outside square."
    },
    "section": "Square frame around an opening"
  },
  {
    "id": "algebra-geometry-045",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square frame for the museum foyer is cut from a sheet. The outer square side is the rectangle length plus 500 mm; the opening side is W. The rectangle measures (40x + 70) mm by W, where W is 40 mm less than (40x + 70), and has perimeter 3080 mm. Find the frame area in cm².",
    "options": [
      "11016",
      "1101600",
      "16641",
      "9384"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 160x + 200 = 3080, so x = 18. Substituting gives L = 790 mm and W = 750 mm. Apply (L + 500)² − W² to the dimensions above. This gives 1101600 mm²; divide by 100 to obtain 11016 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 70) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 200 = 3080. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "1101600: left the result in mm² instead of converting it to cm².",
      "C": "16641: The opening area was not subtracted from the outside square.",
      "D": "9384: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Square frame around an opening"
  },
  {
    "id": "algebra-geometry-046",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical beds at the nursery garden each measure (60x + 20) mm by W, with W 40 mm less than (40x + 40). Each bed’s perimeter is 2040 mm. Each contains a square pond with side W/2. Find the planted area in both beds in cm².",
    "options": [
      "416000",
      "4960",
      "4121.6",
      "4160"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 200x + 40 = 2040, so x = 10. Substituting gives L = 620 mm and W = 400 mm. Apply 2 × [L × W − (W ÷ 2)²] to the dimensions above. This gives 416000 mm²; divide by 100 to obtain 4160 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 40) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 40 = 2040. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × [L × W − (W ÷ 2)²]; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "416000: left the result in mm² instead of converting it to cm².",
      "B": "4960: The pond areas were not subtracted from the two beds.",
      "C": "4121.6: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two flowerbeds with ponds"
  },
  {
    "id": "algebra-geometry-047",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical beds at the park each measure (20x + 40) mm by W, with W 100 mm less than (50x + 70). Each bed’s perimeter is 1700 mm. Each contains a square pond with side W/2. Find the planted area in both beds in cm².",
    "options": [
      "3192",
      "828.72",
      "1567.5",
      "156750"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 140x + 20 = 1700, so x = 12. Substituting gives L = 280 mm and W = 570 mm. Apply 2 × [L × W − (W ÷ 2)²] to the dimensions above. This gives 156750 mm²; divide by 100 to obtain 1567.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 70) − 100.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 20 = 1700. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × [L × W − (W ÷ 2)²]; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "3192: The pond areas were not subtracted from the two beds.",
      "B": "828.72: treated “100 mm less” as “100 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "156750: left the result in mm² instead of converting it to cm²."
    },
    "section": "Two flowerbeds with ponds"
  },
  {
    "id": "algebra-geometry-048",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical beds at the school garden each measure (30x + 60) mm by W, with W 10 mm less than (10x + 100). Each bed’s perimeter is 1420 mm. Each contains a square pond with side W/2. Find the planted area in both beds in cm².",
    "options": [
      "1978.38",
      "1943.5",
      "194350",
      "2208"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 80x + 300 = 1420, so x = 14. Substituting gives L = 480 mm and W = 230 mm. Apply 2 × [L × W − (W ÷ 2)²] to the dimensions above. This gives 194350 mm²; divide by 100 to obtain 1943.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 100) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 300 = 1420. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × [L × W − (W ÷ 2)²]; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1978.38: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "194350: left the result in mm² instead of converting it to cm².",
      "D": "2208: The pond areas were not subtracted from the two beds."
    },
    "section": "Two flowerbeds with ponds"
  },
  {
    "id": "algebra-geometry-049",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical beds at the allotment each measure (40x + 80) mm by W, with W 40 mm less than (20x + 50). Each bed’s perimeter is 2100 mm. Each contains a square pond with side W/2. Find the planted area in both beds in cm².",
    "options": [
      "4207.5",
      "420750",
      "4752",
      "4376.39"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 120x + 180 = 2100, so x = 16. Substituting gives L = 720 mm and W = 330 mm. Apply 2 × [L × W − (W ÷ 2)²] to the dimensions above. This gives 420750 mm²; divide by 100 to obtain 4207.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 50) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 180 = 2100. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × [L × W − (W ÷ 2)²]; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "420750: left the result in mm² instead of converting it to cm².",
      "C": "4752: The pond areas were not subtracted from the two beds.",
      "D": "4376.39: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two flowerbeds with ponds"
  },
  {
    "id": "algebra-geometry-050",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical beds at the wildlife centre each measure (50x + 100) mm by W, with W 30 mm less than (30x + 80). Each bed’s perimeter is 3180 mm. Each contains a square pond with side W/2. Find the planted area in both beds in cm².",
    "options": [
      "1005950",
      "11800",
      "10110.59",
      "10059.5"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 160x + 300 = 3180, so x = 18. Substituting gives L = 1000 mm and W = 590 mm. Apply 2 × [L × W − (W ÷ 2)²] to the dimensions above. This gives 1005950 mm²; divide by 100 to obtain 10059.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 80) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 300 = 3180. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × [L × W − (W ÷ 2)²]; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1005950: left the result in mm² instead of converting it to cm².",
      "B": "11800: The pond areas were not subtracted from the two beds.",
      "C": "10110.59: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two flowerbeds with ponds"
  },
  {
    "id": "algebra-geometry-051",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor tile at the theatre stage measures (20x + 50) mm by W, where W is 20 mm less than (20x + 50). Its perimeter is 960 mm. A right-angled corner with base W and height W/2 is cut off. Find the area left in cm².",
    "options": [
      "575",
      "418.75",
      "442.75",
      "44275"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 80x + 160 = 960, so x = 10. Substituting gives L = 250 mm and W = 230 mm. Apply L × W − W² ÷ 4 to the dimensions above. This gives 44275 mm²; divide by 100 to obtain 442.75 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 50) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 160 = 960. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "575: The triangular corner was not subtracted from the rectangle.",
      "B": "418.75: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "44275: left the result in mm² instead of converting it to cm²."
    },
    "section": "Triangular corner removed from a floor tile"
  },
  {
    "id": "algebra-geometry-052",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor tile at the museum display measures (30x + 70) mm by W, where W is 30 mm less than (30x + 70). Its perimeter is 1660 mm. A right-angled corner with base W and height W/2 is cut off. Find the area left in cm².",
    "options": [
      "1257.75",
      "1320",
      "132000",
      "1720"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 120x + 220 = 1660, so x = 12. Substituting gives L = 430 mm and W = 400 mm. Apply L × W − W² ÷ 4 to the dimensions above. This gives 132000 mm²; divide by 100 to obtain 1320 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 70) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 220 = 1660. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1257.75: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "132000: left the result in mm² instead of converting it to cm².",
      "D": "1720: The triangular corner was not subtracted from the rectangle."
    },
    "section": "Triangular corner removed from a floor tile"
  },
  {
    "id": "algebra-geometry-053",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor tile at the school corridor measures (40x + 90) mm by W, where W is 40 mm less than (40x + 90). Its perimeter is 2520 mm. A right-angled corner with base W and height W/2 is cut off. Find the area left in cm².",
    "options": [
      "3034.75",
      "303475",
      "3965",
      "2908.75"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 160x + 280 = 2520, so x = 14. Substituting gives L = 650 mm and W = 610 mm. Apply L × W − W² ÷ 4 to the dimensions above. This gives 303475 mm²; divide by 100 to obtain 3034.75 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 90) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 280 = 2520. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "303475: left the result in mm² instead of converting it to cm².",
      "C": "3965: The triangular corner was not subtracted from the rectangle.",
      "D": "2908.75: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Triangular corner removed from a floor tile"
  },
  {
    "id": "algebra-geometry-054",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor tile at the garden centre measures (50x + 20) mm by W, where W is 50 mm less than (50x + 20). Its perimeter is 3180 mm. A right-angled corner with base W and height W/2 is cut off. Find the area left in cm².",
    "options": [
      "483175",
      "6314",
      "4633",
      "4831.75"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 200x + -20 = 3180, so x = 16. Substituting gives L = 820 mm and W = 770 mm. Apply L × W − W² ÷ 4 to the dimensions above. This gives 483175 mm²; divide by 100 to obtain 4831.75 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 20) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + -20 = 3180. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "483175: left the result in mm² instead of converting it to cm².",
      "B": "6314: The triangular corner was not subtracted from the rectangle.",
      "C": "4633: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Triangular corner removed from a floor tile"
  },
  {
    "id": "algebra-geometry-055",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A rectangular floor tile at the visitor centre measures (60x + 40) mm by W, where W is 60 mm less than (60x + 40). Its perimeter is 4360 mm. A right-angled corner with base W and height W/2 is cut off. Find the area left in cm².",
    "options": [
      "11872",
      "8736",
      "9063",
      "906300"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 240x + 40 = 4360, so x = 18. Substituting gives L = 1120 mm and W = 1060 mm. Apply L × W − W² ÷ 4 to the dimensions above. This gives 906300 mm²; divide by 100 to obtain 9063 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (60x + 40) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 240x + 40 = 4360. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W − W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "11872: The triangular corner was not subtracted from the rectangle.",
      "B": "8736: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "906300: left the result in mm² instead of converting it to cm²."
    },
    "section": "Triangular corner removed from a floor tile"
  },
  {
    "id": "algebra-geometry-056",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical boards at the gallery are joined along a full side of length L. Each board has length (30x + 80) mm and width W, with W 30 mm less than (30x + 60). One board’s perimeter is 1420 mm. Find the perimeter of the joined shape in cm.",
    "options": [
      "214",
      "208",
      "2080",
      "142"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 120x + 220 = 1420, so x = 10. Substituting gives L = 380 mm and W = 330 mm. Apply 2L + 4W to the dimensions above. This gives 2080 mm; divide by 10 to obtain 208 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 60) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 220 = 1420. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "214: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "2080: left the result in mm instead of converting it to cm.",
      "D": "142: Only the perimeter of one board was used; the joined outline was not recalculated."
    },
    "section": "Two display boards joined together"
  },
  {
    "id": "algebra-geometry-057",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical boards at the school corridor are joined along a full side of length L. Each board has length (40x + 100) mm and width W, with W 80 mm less than (40x + 90). One board’s perimeter is 2140 mm. Find the perimeter of the joined shape in cm.",
    "options": [
      "312",
      "3120",
      "214",
      "328"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 160x + 220 = 2140, so x = 12. Substituting gives L = 580 mm and W = 490 mm. Apply 2L + 4W to the dimensions above. This gives 3120 mm; divide by 10 to obtain 312 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 90) − 80.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 220 = 2140. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "B": "3120: left the result in mm instead of converting it to cm.",
      "C": "214: Only the perimeter of one board was used; the joined outline was not recalculated.",
      "D": "328: treated “80 mm less” as “80 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two display boards joined together"
  },
  {
    "id": "algebra-geometry-058",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical boards at the library are joined along a full side of length L. Each board has length (50x + 30) mm and width W, with W 50 mm less than (50x + 40). One board’s perimeter is 2840 mm. Find the perimeter of the joined shape in cm.",
    "options": [
      "4220",
      "284",
      "432",
      "422"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 200x + 40 = 2840, so x = 14. Substituting gives L = 730 mm and W = 690 mm. Apply 2L + 4W to the dimensions above. This gives 4220 mm; divide by 10 to obtain 422 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 40) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 40 = 2840. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "4220: left the result in mm instead of converting it to cm.",
      "B": "284: Only the perimeter of one board was used; the joined outline was not recalculated.",
      "C": "432: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two display boards joined together"
  },
  {
    "id": "algebra-geometry-059",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical boards at the theatre are joined along a full side of length L. Each board has length (60x + 50) mm and width W, with W 20 mm less than (10x + 70). One board’s perimeter is 2440 mm. Find the perimeter of the joined shape in cm.",
    "options": [
      "244",
      "292.86",
      "286",
      "2860"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 140x + 200 = 2440, so x = 16. Substituting gives L = 1010 mm and W = 210 mm. Apply 2L + 4W to the dimensions above. This gives 2860 mm; divide by 10 to obtain 286 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 70) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 200 = 2440. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "244: Only the perimeter of one board was used; the joined outline was not recalculated.",
      "B": "292.86: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "2860: left the result in mm instead of converting it to cm."
    },
    "section": "Two display boards joined together"
  },
  {
    "id": "algebra-geometry-060",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical boards at the community hall are joined along a full side of length L. Each board has length (20x + 70) mm and width W, with W 20 mm less than (20x + 100). One board’s perimeter is 1740 mm. Find the perimeter of the joined shape in cm.",
    "options": [
      "266",
      "262",
      "2620",
      "174"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 80x + 300 = 1740, so x = 18. Substituting gives L = 430 mm and W = 440 mm. Apply 2L + 4W to the dimensions above. This gives 2620 mm; divide by 10 to obtain 262 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 100) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 300 = 1740. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 4W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "266: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "2620: left the result in mm instead of converting it to cm.",
      "D": "174: Only the perimeter of one board was used; the joined outline was not recalculated."
    },
    "section": "Two display boards joined together"
  },
  {
    "id": "algebra-geometry-061",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A kite-shaped tile is drawn on a rectangular sheet at the sports club. The sheet measures (40x + 20) mm by W, where W is 40 mm less than (40x + 20), and has perimeter 1600 mm. The kite’s diagonals are W and half W. Find its area in cm².",
    "options": [
      "361",
      "36100",
      "722",
      "441"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 160x + 0 = 1600, so x = 10. Substituting gives L = 420 mm and W = 380 mm. Apply W × (W ÷ 2) ÷ 2 to the dimensions above. This gives 36100 mm²; divide by 100 to obtain 361 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 20) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 0 = 1600. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use W × (W ÷ 2) ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "36100: left the result in mm² instead of converting it to cm².",
      "C": "722: The diagonal product was not divided by 2.",
      "D": "441: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Kite-shaped tile on a rectangular sheet"
  },
  {
    "id": "algebra-geometry-062",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A kite-shaped tile is drawn on a rectangular sheet at the school art room. The sheet measures (50x + 40) mm by W, where W is 50 mm less than (50x + 40), and has perimeter 2460 mm. The kite’s diagonals are W and half W. Find its area in cm².",
    "options": [
      "87025",
      "1740.5",
      "1024",
      "870.25"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 200x + 60 = 2460, so x = 12. Substituting gives L = 640 mm and W = 590 mm. Apply W × (W ÷ 2) ÷ 2 to the dimensions above. This gives 87025 mm²; divide by 100 to obtain 870.25 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 40) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 60 = 2460. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use W × (W ÷ 2) ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "87025: left the result in mm² instead of converting it to cm².",
      "B": "1740.5: The diagonal product was not divided by 2.",
      "C": "1024: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Kite-shaped tile on a rectangular sheet"
  },
  {
    "id": "algebra-geometry-063",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A kite-shaped tile is drawn on a rectangular sheet at the community centre. The sheet measures (60x + 60) mm by W, where W is 60 mm less than (60x + 60), and has perimeter 3480 mm. The kite’s diagonals are W and half W. Find its area in cm².",
    "options": [
      "3528",
      "2025",
      "1764",
      "176400"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 240x + 120 = 3480, so x = 14. Substituting gives L = 900 mm and W = 840 mm. Apply W × (W ÷ 2) ÷ 2 to the dimensions above. This gives 176400 mm²; divide by 100 to obtain 1764 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (60x + 60) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 240x + 120 = 3480. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use W × (W ÷ 2) ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "3528: The diagonal product was not divided by 2.",
      "B": "2025: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "176400: left the result in mm² instead of converting it to cm²."
    },
    "section": "Kite-shaped tile on a rectangular sheet"
  },
  {
    "id": "algebra-geometry-064",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A kite-shaped tile is drawn on a rectangular sheet at the museum. The sheet measures (20x + 80) mm by W, where W is 20 mm less than (20x + 80), and has perimeter 1560 mm. The kite’s diagonals are W and half W. Find its area in cm².",
    "options": [
      "400",
      "361",
      "36100",
      "722"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 80x + 280 = 1560, so x = 16. Substituting gives L = 400 mm and W = 380 mm. Apply W × (W ÷ 2) ÷ 2 to the dimensions above. This gives 36100 mm²; divide by 100 to obtain 361 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 80) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 280 = 1560. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use W × (W ÷ 2) ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "400: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "36100: left the result in mm² instead of converting it to cm².",
      "D": "722: The diagonal product was not divided by 2."
    },
    "section": "Kite-shaped tile on a rectangular sheet"
  },
  {
    "id": "algebra-geometry-065",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A kite-shaped tile is drawn on a rectangular sheet at the festival tent. The sheet measures (30x + 100) mm by W, where W is 30 mm less than (30x + 100), and has perimeter 2500 mm. The kite’s diagonals are W and half W. Find its area in cm².",
    "options": [
      "930.25",
      "93025",
      "1860.5",
      "1024"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 120x + 340 = 2500, so x = 18. Substituting gives L = 640 mm and W = 610 mm. Apply W × (W ÷ 2) ÷ 2 to the dimensions above. This gives 93025 mm²; divide by 100 to obtain 930.25 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 100) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 340 = 2500. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use W × (W ÷ 2) ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "93025: left the result in mm² instead of converting it to cm².",
      "C": "1860.5: The diagonal product was not divided by 2.",
      "D": "1024: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Kite-shaped tile on a rectangular sheet"
  },
  {
    "id": "algebra-geometry-066",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A parallelogram board at the museum grounds has base (50x + 50) mm and side W, where W is 20 mm less than (20x + 80). Its perimeter is 1620 mm. The perpendicular height is half W. A diagonal divides the board into two equal triangles. Find the area of one triangle in cm².",
    "options": [
      "35750",
      "715",
      "376.17",
      "357.5"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 140x + 220 = 1620, so x = 10. Substituting gives L = 550 mm and W = 260 mm. Apply L × W ÷ 4 to the dimensions above. This gives 35750 mm²; divide by 100 to obtain 357.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 80) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 220 = 1620. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "35750: left the result in mm² instead of converting it to cm².",
      "B": "715: The full parallelogram area was used instead of half for one triangle.",
      "C": "376.17: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "One triangular half of a parallelogram"
  },
  {
    "id": "algebra-geometry-067",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A parallelogram board at the school garden has base (60x + 70) mm and side W, where W is 60 mm less than (30x + 30). Its perimeter is 2240 mm. The perpendicular height is half W. A diagonal divides the board into two equal triangles. Find the area of one triangle in cm².",
    "options": [
      "1303.5",
      "727.75",
      "651.75",
      "65175"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 180x + 80 = 2240, so x = 12. Substituting gives L = 790 mm and W = 330 mm. Apply L × W ÷ 4 to the dimensions above. This gives 65175 mm²; divide by 100 to obtain 651.75 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 30) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 180x + 80 = 2240. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1303.5: The full parallelogram area was used instead of half for one triangle.",
      "B": "727.75: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "65175: left the result in mm² instead of converting it to cm²."
    },
    "section": "One triangular half of a parallelogram"
  },
  {
    "id": "algebra-geometry-068",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A parallelogram board at the sports park has base (20x + 90) mm and side W, where W is 40 mm less than (40x + 60). Its perimeter is 1900 mm. The perpendicular height is half W. A diagonal divides the board into two equal triangles. Find the area of one triangle in cm².",
    "options": [
      "520.72",
      "536.5",
      "53650",
      "1073"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 120x + 220 = 1900, so x = 14. Substituting gives L = 370 mm and W = 580 mm. Apply L × W ÷ 4 to the dimensions above. This gives 53650 mm²; divide by 100 to obtain 536.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 60) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 220 = 1900. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "520.72: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "53650: left the result in mm² instead of converting it to cm².",
      "D": "1073: The full parallelogram area was used instead of half for one triangle."
    },
    "section": "One triangular half of a parallelogram"
  },
  {
    "id": "algebra-geometry-069",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A parallelogram board at the theatre yard has base (30x + 20) mm and side W, where W is 100 mm less than (50x + 90). Its perimeter is 2580 mm. The perpendicular height is half W. A diagonal divides the board into two equal triangles. Find the area of one triangle in cm².",
    "options": [
      "987.5",
      "98750",
      "1975",
      "919.06"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 160x + 20 = 2580, so x = 16. Substituting gives L = 500 mm and W = 790 mm. Apply L × W ÷ 4 to the dimensions above. This gives 98750 mm²; divide by 100 to obtain 987.5 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 90) − 100.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 20 = 2580. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "98750: left the result in mm² instead of converting it to cm².",
      "C": "1975: The full parallelogram area was used instead of half for one triangle.",
      "D": "919.06: treated “100 mm less” as “100 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "One triangular half of a parallelogram"
  },
  {
    "id": "algebra-geometry-070",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A parallelogram board at the visitor centre has base (40x + 40) mm and side W, where W is 10 mm less than (10x + 40). Its perimeter is 1940 mm. The perpendicular height is half W. A diagonal divides the board into two equal triangles. Find the area of one triangle in cm².",
    "options": [
      "39900",
      "798",
      "420.36",
      "399"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 100x + 140 = 1940, so x = 18. Substituting gives L = 760 mm and W = 210 mm. Apply L × W ÷ 4 to the dimensions above. This gives 39900 mm²; divide by 100 to obtain 399 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 40) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 100x + 140 = 1940. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "39900: left the result in mm² instead of converting it to cm².",
      "B": "798: The full parallelogram area was used instead of half for one triangle.",
      "C": "420.36: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "One triangular half of a parallelogram"
  },
  {
    "id": "algebra-geometry-071",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the school play consists of a rectangle (60x + 80) mm by W, where W is 40 mm less than (40x + 90), and a right triangle attached along the width. The rectangle perimeter is 2260 mm; the triangle’s base equals W and its height is W/2. Find the total stage area in cm².",
    "options": [
      "3060",
      "3767.37",
      "3566.25",
      "356625"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 200x + 260 = 2260, so x = 10. Substituting gives L = 680 mm and W = 450 mm. Apply L × W + W² ÷ 4 to the dimensions above. This gives 356625 mm²; divide by 100 to obtain 3566.25 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 90) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 260 = 2260. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "3060: The attached triangle area was not added.",
      "B": "3767.37: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "356625: left the result in mm² instead of converting it to cm²."
    },
    "section": "Rectangle with a triangular extension"
  },
  {
    "id": "algebra-geometry-072",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the museum event consists of a rectangle (20x + 100) mm by W, where W is 100 mm less than (50x + 40), and a right triangle attached along the width. The rectangle perimeter is 1760 mm; the triangle’s base equals W and its height is W/2. Find the total stage area in cm².",
    "options": [
      "2580.51",
      "2565",
      "256500",
      "1836"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 140x + 80 = 1760, so x = 12. Substituting gives L = 340 mm and W = 540 mm. Apply L × W + W² ÷ 4 to the dimensions above. This gives 256500 mm²; divide by 100 to obtain 2565 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 40) − 100.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 80 = 1760. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2580.51: treated “100 mm less” as “100 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "256500: left the result in mm² instead of converting it to cm².",
      "D": "1836: The attached triangle area was not added."
    },
    "section": "Rectangle with a triangular extension"
  },
  {
    "id": "algebra-geometry-073",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the sports gala consists of a rectangle (30x + 30) mm by W, where W is 10 mm less than (10x + 70), and a right triangle attached along the width. The rectangle perimeter is 1300 mm; the triangle’s base equals W and its height is W/2. Find the total stage area in cm².",
    "options": [
      "1000",
      "100000",
      "900",
      "1050.81"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 80x + 180 = 1300, so x = 14. Substituting gives L = 450 mm and W = 200 mm. Apply L × W + W² ÷ 4 to the dimensions above. This gives 100000 mm²; divide by 100 to obtain 1000 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 70) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 180 = 1300. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "100000: left the result in mm² instead of converting it to cm².",
      "C": "900: The attached triangle area was not added.",
      "D": "1050.81: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Rectangle with a triangular extension"
  },
  {
    "id": "algebra-geometry-074",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the garden festival consists of a rectangle (40x + 50) mm by W, where W is 40 mm less than (20x + 100), and a right triangle attached along the width. The rectangle perimeter is 2140 mm; the triangle’s base equals W and its height is W/2. Find the total stage area in cm².",
    "options": [
      "298300",
      "2622",
      "3228.33",
      "2983"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 120x + 220 = 2140, so x = 16. Substituting gives L = 690 mm and W = 380 mm. Apply L × W + W² ÷ 4 to the dimensions above. This gives 298300 mm²; divide by 100 to obtain 2983 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 100) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 220 = 2140. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "298300: left the result in mm² instead of converting it to cm².",
      "B": "2622: The attached triangle area was not added.",
      "C": "3228.33: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Rectangle with a triangular extension"
  },
  {
    "id": "algebra-geometry-075",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the charity show consists of a rectangle (50x + 70) mm by W, where W is 30 mm less than (30x + 50), and a right triangle attached along the width. The rectangle perimeter is 3060 mm; the triangle’s base equals W and its height is W/2. Find the total stage area in cm².",
    "options": [
      "5432",
      "6464.2",
      "6216",
      "621600"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 160x + 180 = 3060, so x = 18. Substituting gives L = 970 mm and W = 560 mm. Apply L × W + W² ÷ 4 to the dimensions above. This gives 621600 mm²; divide by 100 to obtain 6216 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 50) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 180 = 3060. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W + W² ÷ 4; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "5432: The attached triangle area was not added.",
      "B": "6464.2: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "621600: left the result in mm² instead of converting it to cm²."
    },
    "section": "Rectangle with a triangular extension"
  },
  {
    "id": "algebra-geometry-076",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium panel is drawn on a rectangular sheet at the garden centre. Its parallel sides are (20x + 20) mm and W, where W is 10 mm less than (10x + 100); the sheet perimeter is 820 mm. The trapezium height is half W. A rectangular slot one third of the length by one third of the width is cut out. Find the remaining area in cm².",
    "options": [
      "161.73",
      "148.31",
      "14830.56",
      "194.75"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 60x + 220 = 820, so x = 10. Substituting gives L = 220 mm and W = 190 mm. Apply (L + W) × W ÷ 4 − L × W ÷ 9 to the dimensions above. This gives 14830.56 mm²; divide by 100 to obtain 148.31 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 100) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 60x + 220 = 820. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4 − L × W ÷ 9; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "161.73: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "14830.56: left the result in mm² instead of converting it to cm².",
      "D": "194.75: The rectangular slot was not subtracted from the trapezium."
    },
    "section": "Trapezium panel with a rectangular slot"
  },
  {
    "id": "algebra-geometry-077",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium panel is drawn on a rectangular sheet at the school courtyard. Its parallel sides are (30x + 40) mm and W, where W is 40 mm less than (20x + 50); the sheet perimeter is 1300 mm. The trapezium height is half W. A rectangular slot one third of the length by one third of the width is cut out. Find the remaining area in cm².",
    "options": [
      "295.14",
      "29513.89",
      "406.25",
      "367.7"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 100x + 100 = 1300, so x = 12. Substituting gives L = 400 mm and W = 250 mm. Apply (L + W) × W ÷ 4 − L × W ÷ 9 to the dimensions above. This gives 29513.89 mm²; divide by 100 to obtain 295.14 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 50) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 100x + 100 = 1300. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4 − L × W ÷ 9; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "29513.89: left the result in mm² instead of converting it to cm².",
      "C": "406.25: The rectangular slot was not subtracted from the trapezium.",
      "D": "367.7: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Trapezium panel with a rectangular slot"
  },
  {
    "id": "algebra-geometry-078",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium panel is drawn on a rectangular sheet at the market. Its parallel sides are (40x + 60) mm and W, where W is 30 mm less than (30x + 80); the sheet perimeter is 2180 mm. The trapezium height is half W. A rectangular slot one third of the length by one third of the width is cut out. Find the remaining area in cm².",
    "options": [
      "95697.22",
      "1280.75",
      "1045.99",
      "956.97"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 140x + 220 = 2180, so x = 14. Substituting gives L = 620 mm and W = 470 mm. Apply (L + W) × W ÷ 4 − L × W ÷ 9 to the dimensions above. This gives 95697.22 mm²; divide by 100 to obtain 956.97 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 80) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 220 = 2180. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4 − L × W ÷ 9; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "95697.22: left the result in mm² instead of converting it to cm².",
      "B": "1280.75: The rectangular slot was not subtracted from the trapezium.",
      "C": "1045.99: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Trapezium panel with a rectangular slot"
  },
  {
    "id": "algebra-geometry-079",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium panel is drawn on a rectangular sheet at the museum. Its parallel sides are (50x + 80) mm and W, where W is 80 mm less than (40x + 30); the sheet perimeter is 2940 mm. The trapezium height is half W. A rectangular slot one third of the length by one third of the width is cut out. Find the remaining area in cm².",
    "options": [
      "2168.25",
      "1898.16",
      "1591.36",
      "159136.11"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 180x + 60 = 2940, so x = 16. Substituting gives L = 880 mm and W = 590 mm. Apply (L + W) × W ÷ 4 − L × W ÷ 9 to the dimensions above. This gives 159136.11 mm²; divide by 100 to obtain 1591.36 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 30) − 80.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 180x + 60 = 2940. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4 − L × W ÷ 9; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2168.25: The rectangular slot was not subtracted from the trapezium.",
      "B": "1898.16: treated “80 mm less” as “80 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "159136.11: left the result in mm² instead of converting it to cm²."
    },
    "section": "Trapezium panel with a rectangular slot"
  },
  {
    "id": "algebra-geometry-080",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A trapezium panel is drawn on a rectangular sheet at the visitor centre. Its parallel sides are (60x + 100) mm and W, where W is 50 mm less than (50x + 60); the sheet perimeter is 4180 mm. The trapezium height is half W. A rectangular slot one third of the length by one third of the width is cut out. Find the remaining area in cm².",
    "options": [
      "3833.58",
      "3561.64",
      "356163.89",
      "4754.75"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 220x + 220 = 4180, so x = 18. Substituting gives L = 1180 mm and W = 910 mm. Apply (L + W) × W ÷ 4 − L × W ÷ 9 to the dimensions above. This gives 356163.89 mm²; divide by 100 to obtain 3561.64 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 60) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 220x + 220 = 4180. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + W) × W ÷ 4 − L × W ÷ 9; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "3833.58: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "356163.89: left the result in mm² instead of converting it to cm².",
      "D": "4754.75: The rectangular slot was not subtracted from the trapezium."
    },
    "section": "Trapezium panel with a rectangular slot"
  },
  {
    "id": "algebra-geometry-081",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical right-triangular pennants are cut from a rectangular sheet at the sports day. The sheet measures (30x + 50) mm by W, where W is 30 mm less than (30x + 30), and its perimeter is 1300 mm. Each pennant has base equal to the sheet length and perpendicular height half W. Find their combined area in cm².",
    "options": [
      "525",
      "52500",
      "262.5",
      "528"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 120x + 100 = 1300, so x = 10. Substituting gives L = 350 mm and W = 300 mm. Apply L × W ÷ 2 to the dimensions above. This gives 52500 mm²; divide by 100 to obtain 525 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 30) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 100 = 1300. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "52500: left the result in mm² instead of converting it to cm².",
      "C": "262.5: Only one pennant was counted.",
      "D": "528: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two triangular pennants"
  },
  {
    "id": "algebra-geometry-082",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical right-triangular pennants are cut from a rectangular sheet at the school fair. The sheet measures (40x + 70) mm by W, where W is 80 mm less than (40x + 60), and its perimeter is 2020 mm. Each pennant has base equal to the sheet length and perpendicular height half W. Find their combined area in cm².",
    "options": [
      "126500",
      "632.5",
      "1269",
      "1265"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 160x + 100 = 2020, so x = 12. Substituting gives L = 550 mm and W = 460 mm. Apply L × W ÷ 2 to the dimensions above. This gives 126500 mm²; divide by 100 to obtain 1265 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 60) − 80.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 100 = 2020. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "126500: left the result in mm² instead of converting it to cm².",
      "B": "632.5: Only one pennant was counted.",
      "C": "1269: treated “80 mm less” as “80 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two triangular pennants"
  },
  {
    "id": "algebra-geometry-083",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical right-triangular pennants are cut from a rectangular sheet at the theatre. The sheet measures (50x + 90) mm by W, where W is 60 mm less than (30x + 100), and its perimeter is 2500 mm. Each pennant has base equal to the sheet length and perpendicular height half W. Find their combined area in cm².",
    "options": [
      "908.5",
      "1912.63",
      "1817",
      "181700"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 160x + 260 = 2500, so x = 14. Substituting gives L = 790 mm and W = 460 mm. Apply L × W ÷ 2 to the dimensions above. This gives 181700 mm²; divide by 100 to obtain 1817 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 100) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 260 = 2500. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "908.5: Only one pennant was counted.",
      "B": "1912.63: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "181700: left the result in mm² instead of converting it to cm²."
    },
    "section": "Two triangular pennants"
  },
  {
    "id": "algebra-geometry-084",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical right-triangular pennants are cut from a rectangular sheet at the festival. The sheet measures (60x + 20) mm by W, where W is 20 mm less than (10x + 40), and its perimeter is 2320 mm. Each pennant has base equal to the sheet length and perpendicular height half W. Find their combined area in cm².",
    "options": [
      "1013.27",
      "882",
      "88200",
      "441"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 140x + 80 = 2320, so x = 16. Substituting gives L = 980 mm and W = 180 mm. Apply L × W ÷ 2 to the dimensions above. This gives 88200 mm²; divide by 100 to obtain 882 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 40) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 80 = 2320. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1013.27: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "88200: left the result in mm² instead of converting it to cm².",
      "D": "441: Only one pennant was counted."
    },
    "section": "Two triangular pennants"
  },
  {
    "id": "algebra-geometry-085",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "Two identical right-triangular pennants are cut from a rectangular sheet at the community event. The sheet measures (20x + 40) mm by W, where W is 20 mm less than (20x + 70), and its perimeter is 1620 mm. Each pennant has base equal to the sheet length and perpendicular height half W. Find their combined area in cm².",
    "options": [
      "820",
      "82000",
      "410",
      "817"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 80x + 180 = 1620, so x = 18. Substituting gives L = 400 mm and W = 410 mm. Apply L × W ÷ 2 to the dimensions above. This gives 82000 mm²; divide by 100 to obtain 820 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 70) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 180 = 1620. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use L × W ÷ 2; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "82000: left the result in mm² instead of converting it to cm².",
      "C": "410: Only one pennant was counted.",
      "D": "817: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Two triangular pennants"
  },
  {
    "id": "algebra-geometry-086",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square courtyard at the school garden has outside side length (40x + 80) + 500 mm. Its inner square has side W, where W is 40 mm less than (40x + 80). The rectangle with sides L and W has perimeter 1840 mm. Find the uncovered courtyard area in cm².",
    "options": [
      "766800",
      "9604",
      "6532",
      "7668"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 160x + 240 = 1840, so x = 10. Substituting gives L = 480 mm and W = 440 mm. Apply (L + 500)² − W² to the dimensions above. This gives 766800 mm²; divide by 100 to obtain 7668 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 80) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 240 = 1840. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "766800: left the result in mm² instead of converting it to cm².",
      "B": "9604: The inner square was not subtracted from the outer square.",
      "C": "6532: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Square courtyard with a smaller square"
  },
  {
    "id": "algebra-geometry-087",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square courtyard at the park has outside side length (50x + 100) + 500 mm. Its inner square has side W, where W is 50 mm less than (50x + 100). The rectangle with sides L and W has perimeter 2700 mm. Find the uncovered courtyard area in cm².",
    "options": [
      "14400",
      "8325",
      "10175",
      "1017500"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 200x + 300 = 2700, so x = 12. Substituting gives L = 700 mm and W = 650 mm. Apply (L + 500)² − W² to the dimensions above. This gives 1017500 mm²; divide by 100 to obtain 10175 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 100) − 50.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 300 = 2700. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "14400: The inner square was not subtracted from the outer square.",
      "B": "8325: treated “50 mm less” as “50 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "1017500: left the result in mm² instead of converting it to cm²."
    },
    "section": "Square courtyard with a smaller square"
  },
  {
    "id": "algebra-geometry-088",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square courtyard at the museum has outside side length (60x + 30) + 500 mm. Its inner square has side W, where W is 60 mm less than (60x + 30). The rectangle with sides L and W has perimeter 3360 mm. Find the uncovered courtyard area in cm².",
    "options": [
      "9592",
      "12208",
      "1220800",
      "18769"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 240x + 0 = 3360, so x = 14. Substituting gives L = 870 mm and W = 810 mm. Apply (L + 500)² − W² to the dimensions above. This gives 1220800 mm²; divide by 100 to obtain 12208 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (60x + 30) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 240x + 0 = 3360. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "9592: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "1220800: left the result in mm² instead of converting it to cm².",
      "D": "18769: The inner square was not subtracted from the outer square."
    },
    "section": "Square courtyard with a smaller square"
  },
  {
    "id": "algebra-geometry-089",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square courtyard at the allotment has outside side length (20x + 50) + 500 mm. Its inner square has side W, where W is 20 mm less than (20x + 50). The rectangle with sides L and W has perimeter 1440 mm. Find the uncovered courtyard area in cm².",
    "options": [
      "6344",
      "634400",
      "7569",
      "5856"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 80x + 160 = 1440, so x = 16. Substituting gives L = 370 mm and W = 350 mm. Apply (L + 500)² − W² to the dimensions above. This gives 634400 mm²; divide by 100 to obtain 6344 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 50) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 160 = 1440. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "634400: left the result in mm² instead of converting it to cm².",
      "C": "7569: The inner square was not subtracted from the outer square.",
      "D": "5856: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Square courtyard with a smaller square"
  },
  {
    "id": "algebra-geometry-090",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A square courtyard at the courtyard has outside side length (30x + 70) + 500 mm. Its inner square has side W, where W is 30 mm less than (30x + 70). The rectangle with sides L and W has perimeter 2380 mm. Find the uncovered courtyard area in cm².",
    "options": [
      "895700",
      "12321",
      "7943",
      "8957"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 120x + 220 = 2380, so x = 18. Substituting gives L = 610 mm and W = 580 mm. Apply (L + 500)² − W² to the dimensions above. This gives 895700 mm²; divide by 100 to obtain 8957 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 70) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 220 = 2380. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use (L + 500)² − W²; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "895700: left the result in mm² instead of converting it to cm².",
      "B": "12321: The inner square was not subtracted from the outer square.",
      "C": "7943: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Square courtyard with a smaller square"
  },
  {
    "id": "algebra-geometry-091",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A storage cuboid for the shipping company has length (50x + 20) mm, width W where W is 20 mm less than (20x + 50), and height (10x + 40) mm. The sum of the lengths of all its edges is 3560 mm. Find its total surface area in cm².",
    "options": [
      "2392",
      "4612.5",
      "4492",
      "449200"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 320x + 360 = 3560, so x = 10. Substituting gives L = 520 mm and W = 230 mm, with H = 140 mm. Apply 2 × (LW + LH + WH) to the dimensions above. This gives 449200 mm²; divide by 100 to obtain 4492 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 50) − 20.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 320x + 360 = 3560. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × (LW + LH + WH); complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "2392: Only the top and bottom faces were counted; the four side faces were omitted.",
      "B": "4612.5: treated “20 mm less” as “20 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "449200: left the result in mm² instead of converting it to cm²."
    },
    "section": "Cuboid surface area"
  },
  {
    "id": "algebra-geometry-092",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A storage cuboid for the school project has length (60x + 40) mm, width W where W is 60 mm less than (30x + 80), and height (20x + 50) mm. The sum of the lengths of all its edges is 5720 mm. Find its total surface area in cm².",
    "options": [
      "12722.41",
      "12388",
      "1238800",
      "5776"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 440x + 440 = 5720, so x = 12. Substituting gives L = 760 mm and W = 380 mm, with H = 290 mm. Apply 2 × (LW + LH + WH) to the dimensions above. This gives 1238800 mm²; divide by 100 to obtain 12388 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 80) − 60.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 440x + 440 = 5720. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × (LW + LH + WH); complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "12722.41: treated “60 mm less” as “60 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "1238800: left the result in mm² instead of converting it to cm².",
      "D": "5776: Only the top and bottom faces were counted; the four side faces were omitted."
    },
    "section": "Cuboid surface area"
  },
  {
    "id": "algebra-geometry-093",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A storage cuboid for the toy workshop has length (20x + 60) mm, width W where W is 40 mm less than (40x + 30), and height (30x + 60) mm. The sum of the lengths of all its edges is 5480 mm. Find its total surface area in cm².",
    "options": [
      "12284",
      "1228400",
      "3740",
      "12141.98"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 360x + 440 = 5480, so x = 14. Substituting gives L = 340 mm and W = 550 mm, with H = 480 mm. Apply 2 × (LW + LH + WH) to the dimensions above. This gives 1228400 mm²; divide by 100 to obtain 12284 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 30) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 360x + 440 = 5480. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × (LW + LH + WH); complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "B": "1228400: left the result in mm² instead of converting it to cm².",
      "C": "3740: Only the top and bottom faces were counted; the four side faces were omitted.",
      "D": "12141.98: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Cuboid surface area"
  },
  {
    "id": "algebra-geometry-094",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A storage cuboid for the museum shop has length (30x + 80) mm, width W where W is 100 mm less than (50x + 60), and height (10x + 70) mm. The sum of the lengths of all its edges is 6200 mm. Find its total surface area in cm².",
    "options": [
      "1458400",
      "8512",
      "13953.38",
      "14584"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 360x + 440 = 6200, so x = 16. Substituting gives L = 560 mm and W = 760 mm, with H = 230 mm. Apply 2 × (LW + LH + WH) to the dimensions above. This gives 1458400 mm²; divide by 100 to obtain 14584 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 60) − 100.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 360x + 440 = 6200. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × (LW + LH + WH); complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "1458400: left the result in mm² instead of converting it to cm².",
      "B": "8512: Only the top and bottom faces were counted; the four side faces were omitted.",
      "C": "13953.38: treated “100 mm less” as “100 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Cuboid surface area"
  },
  {
    "id": "algebra-geometry-095",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A storage cuboid for the craft store has length (40x + 100) mm, width W where W is 10 mm less than (10x + 90), and height (20x + 80) mm. The sum of the lengths of all its edges is 6080 mm. Find its total surface area in cm².",
    "options": [
      "4264",
      "13912",
      "13768",
      "1376800"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 280x + 1040 = 6080, so x = 18. Substituting gives L = 820 mm and W = 260 mm, with H = 440 mm. Apply 2 × (LW + LH + WH) to the dimensions above. This gives 1376800 mm²; divide by 100 to obtain 13768 cm².",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 90) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 280x + 1040 = 6080. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2 × (LW + LH + WH); complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm² to cm² by dividing by 100."
    ],
    "distractorAnalysis": {
      "A": "4264: Only the top and bottom faces were counted; the four side faces were omitted.",
      "B": "13912: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "1376800: left the result in mm² instead of converting it to cm²."
    },
    "section": "Cuboid surface area"
  },
  {
    "id": "algebra-geometry-096",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the school hall has a central rectangle (60x + 50) mm long and W wide, where W is 40 mm less than (40x + 60). A square platform of side W is attached along each of the two edges measuring W. The central rectangle’s perimeter is 2140 mm. Find the complete outside perimeter in cm.",
    "options": [
      "401.2",
      "382",
      "3820",
      "214"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 200x + 140 = 2140, so x = 10. Substituting gives L = 650 mm and W = 420 mm. Apply 2L + 6W to the dimensions above. This gives 3820 mm; divide by 10 to obtain 382 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (40x + 60) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 200x + 140 = 2140. Solve for x = 10.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 6W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "401.2: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "3820: left the result in mm instead of converting it to cm.",
      "D": "214: The two attached square platforms were omitted from the outside perimeter."
    },
    "section": "Three-panel stage outline"
  },
  {
    "id": "algebra-geometry-097",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the theatre has a central rectangle (20x + 70) mm long and W wide, where W is 100 mm less than (50x + 90). A square platform of side W is attached along each of the two edges measuring W. The central rectangle’s perimeter is 1800 mm. Find the complete outside perimeter in cm.",
    "options": [
      "416",
      "4160",
      "180",
      "438.86"
    ],
    "correctAnswer": "A",
    "explanation": "The perimeter/edge equation is 140x + 120 = 1800, so x = 12. Substituting gives L = 310 mm and W = 590 mm. Apply 2L + 6W to the dimensions above. This gives 4160 mm; divide by 10 to obtain 416 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (50x + 90) − 100.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 140x + 120 = 1800. Solve for x = 12.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 6W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "B": "4160: left the result in mm instead of converting it to cm.",
      "C": "180: The two attached square platforms were omitted from the outside perimeter.",
      "D": "438.86: treated “100 mm less” as “100 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Three-panel stage outline"
  },
  {
    "id": "algebra-geometry-098",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the community hall has a central rectangle (30x + 90) mm long and W wide, where W is 10 mm less than (10x + 40). A square platform of side W is attached along each of the two edges measuring W. The central rectangle’s perimeter is 1360 mm. Find the complete outside perimeter in cm.",
    "options": [
      "2040",
      "136",
      "210",
      "204"
    ],
    "correctAnswer": "D",
    "explanation": "The perimeter/edge equation is 80x + 240 = 1360, so x = 14. Substituting gives L = 510 mm and W = 170 mm. Apply 2L + 6W to the dimensions above. This gives 2040 mm; divide by 10 to obtain 204 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (10x + 40) − 10.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 80x + 240 = 1360. Solve for x = 14.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 6W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "2040: left the result in mm instead of converting it to cm.",
      "B": "136: The two attached square platforms were omitted from the outside perimeter.",
      "C": "210: treated “10 mm less” as “10 mm more”, solved the changed equation, and recalculated the requested measurement."
    },
    "section": "Three-panel stage outline"
  },
  {
    "id": "algebra-geometry-099",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the museum event has a central rectangle (40x + 20) mm long and W wide, where W is 40 mm less than (20x + 70). A square platform of side W is attached along each of the two edges measuring W. The central rectangle’s perimeter is 2020 mm. Find the complete outside perimeter in cm.",
    "options": [
      "202",
      "363.33",
      "342",
      "3420"
    ],
    "correctAnswer": "C",
    "explanation": "The perimeter/edge equation is 120x + 100 = 2020, so x = 16. Substituting gives L = 660 mm and W = 350 mm. Apply 2L + 6W to the dimensions above. This gives 3420 mm; divide by 10 to obtain 342 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (20x + 70) − 40.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 120x + 100 = 2020. Solve for x = 16.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 6W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "202: The two attached square platforms were omitted from the outside perimeter.",
      "B": "363.33: treated “40 mm less” as “40 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "D": "3420: left the result in mm instead of converting it to cm."
    },
    "section": "Three-panel stage outline"
  },
  {
    "id": "algebra-geometry-100",
    "subject": "MATHS",
    "topicSlug": "algebra-geometry",
    "difficulty": "HARD",
    "questionText": "A stage at the sports pavilion has a central rectangle (50x + 40) mm long and W wide, where W is 30 mm less than (30x + 100). A square platform of side W is attached along each of the two edges measuring W. The central rectangle’s perimeter is 3100 mm. Find the complete outside perimeter in cm.",
    "options": [
      "569",
      "554",
      "5540",
      "310"
    ],
    "correctAnswer": "B",
    "explanation": "The perimeter/edge equation is 160x + 220 = 3100, so x = 18. Substituting gives L = 940 mm and W = 610 mm. Apply 2L + 6W to the dimensions above. This gives 5540 mm; divide by 10 to obtain 554 cm.",
    "cognitiveSteps": [
      "Translate the “less” condition into W = (30x + 100) − 30.",
      "Substitute the algebraic dimensions into the given boundary/edge equation: 160x + 220 = 3100. Solve for x = 18.",
      "Substitute x to find the dimensions needed for this shape.",
      "Use 2L + 6W; complete the shape-specific addition, subtraction, or halving step.",
      "Convert mm to cm by dividing by 10."
    ],
    "distractorAnalysis": {
      "A": "569: treated “30 mm less” as “30 mm more”, solved the changed equation, and recalculated the requested measurement.",
      "C": "5540: left the result in mm instead of converting it to cm.",
      "D": "310: The two attached square platforms were omitted from the outside perimeter."
    },
    "section": "Three-panel stage outline"
  }
];
