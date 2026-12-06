import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { SUPPLIED_QUESTION_SETS } from "../src/lib/supplied-question-sets";

function createClient() {
  const url = process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL or DIRECT_DATABASE_URL before seeding questions.");
  if (url.startsWith("prisma+postgres://")) {
    return new PrismaClient({ accelerateUrl: url });
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
}

const prisma = createClient();

async function main() {
  const topicNames: Record<string, string> = {
    algebra: "Algebra",
    "dates-time": "Dates, Time and Timetables",
    "fractions-decimals": "Fractions & Decimals",
    "measurement-conversions": "Measurement Conversions",
    statistics: "Mean, Median and Mode",
    "number-operations": "Numbers and Operations",
    "number-sequences": "Number Sequences",
    "factors-multiples": "Factors and Multiples",
    percentages: "Ratios and Percentages",
  };

  const topicIds = new Map<string, string>();
  for (const set of SUPPLIED_QUESTION_SETS) {
    const topic = await prisma.topic.upsert({
      where: { slug: set.topicSlug },
      update: { name: topicNames[set.topicSlug] },
      create: {
        name: topicNames[set.topicSlug],
        slug: set.topicSlug,
        subject: set.subject,
        examBoard: "BOTH",
      },
    });
    topicIds.set(set.topicSlug, topic.id);
  }

  for (const set of SUPPLIED_QUESTION_SETS) {
    const topicId = topicIds.get(set.topicSlug);
    if (!topicId) throw new Error(`Topic not found for ${set.title}`);

    const questionIds: string[] = [];
    for (const question of set.questions) {
      const data = {
        id: question.id,
        topicId,
        subject: set.subject,
        examBoard: "BOTH" as const,
        difficulty: set.difficulty,
        type: "MULTIPLE_CHOICE" as const,
        questionText: question.questionText,
        options: question.options,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
        timeAllowed: 60,
        points: 1,
      };

      await prisma.question.upsert({
        where: { id: question.id },
        create: data,
        update: data,
      });
      questionIds.push(question.id);
    }

    const testData = {
      name: set.title,
      description: set.description,
      type: "PRACTICE" as const,
      subject: set.subject,
      examBoard: "BOTH" as const,
      difficulty: set.difficulty,
      timeLimit: set.timeLimitMinutes * 60,
      questionCount: questionIds.length,
      isPublished: true,
      questionIds,
    };

    await prisma.test.upsert({
      where: { id: set.id },
      create: { id: set.id, ...testData },
      update: testData,
    });
  }

  console.log(`Seeded ${SUPPLIED_QUESTION_SETS.reduce((sum, set) => sum + set.questions.length, 0)} questions across ${SUPPLIED_QUESTION_SETS.length} practice tests.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
