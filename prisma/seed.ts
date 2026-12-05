import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";

function createClient() {
  const url = process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL!;
  if (url.startsWith("prisma+postgres://")) {
    return new PrismaClient({ accelerateUrl: url });
  }
  const adapter = new PrismaPg({ connectionString: url });
  return new PrismaClient({ adapter });
}

const prisma = createClient();

async function main() {
  // Create topics sequentially to avoid connection pool exhaustion
  const topicDefs = [
    { slug: "comprehension", name: "Comprehension", subject: "ENGLISH" as const, order: 1 },
    { slug: "grammar", name: "Grammar", subject: "ENGLISH" as const, order: 2 },
    { slug: "vocabulary", name: "Vocabulary", subject: "ENGLISH" as const, order: 3 },
    { slug: "spelling", name: "Spelling", subject: "ENGLISH" as const, order: 4 },
    { slug: "punctuation", name: "Punctuation", subject: "ENGLISH" as const, order: 5 },
    { slug: "creative-writing", name: "Creative Writing", subject: "ENGLISH" as const, order: 6 },
    { slug: "cloze", name: "Cloze Passages", subject: "ENGLISH" as const, order: 7 },
    { slug: "shuffled-sentences", name: "Shuffled Sentences", subject: "ENGLISH" as const, order: 8 },
    { slug: "arithmetic", name: "Arithmetic", subject: "MATHS" as const, order: 1 },
    { slug: "fractions-decimals", name: "Fractions & Decimals", subject: "MATHS" as const, order: 2 },
    { slug: "geometry", name: "Geometry", subject: "MATHS" as const, order: 3 },
    { slug: "word-problems", name: "Word Problems", subject: "MATHS" as const, order: 4 },
    { slug: "algebra", name: "Algebra", subject: "MATHS" as const, order: 5 },
    { slug: "data-handling", name: "Data Handling", subject: "MATHS" as const, order: 6 },
    { slug: "percentages", name: "Percentages", subject: "MATHS" as const, order: 7 },
    { slug: "ratio-proportion", name: "Ratio & Proportion", subject: "MATHS" as const, order: 8 },
    { slug: "time-measures", name: "Time & Measures", subject: "MATHS" as const, order: 9 },
    { slug: "word-codes", name: "Word Codes", subject: "VERBAL_REASONING" as const, order: 1 },
    { slug: "analogies", name: "Analogies", subject: "VERBAL_REASONING" as const, order: 2 },
    { slug: "odd-one-out", name: "Odd One Out", subject: "VERBAL_REASONING" as const, order: 3 },
    { slug: "sequences-vr", name: "Sequences", subject: "VERBAL_REASONING" as const, order: 4 },
    { slug: "word-patterns", name: "Word Patterns", subject: "VERBAL_REASONING" as const, order: 5 },
    { slug: "hidden-words", name: "Hidden Words", subject: "VERBAL_REASONING" as const, order: 6 },
    { slug: "letter-series", name: "Letter Series", subject: "VERBAL_REASONING" as const, order: 7 },
    { slug: "number-series", name: "Number Series", subject: "VERBAL_REASONING" as const, order: 8 },
    { slug: "synonym-antonym", name: "Synonyms & Antonyms", subject: "VERBAL_REASONING" as const, order: 9 },
    { slug: "shape-patterns", name: "Shape Patterns", subject: "NON_VERBAL_REASONING" as const, order: 1 },
    { slug: "spatial-reasoning", name: "Spatial Reasoning", subject: "NON_VERBAL_REASONING" as const, order: 2 },
    { slug: "matrices", name: "Matrices", subject: "NON_VERBAL_REASONING" as const, order: 3 },
    { slug: "reflection-rotation", name: "Reflection & Rotation", subject: "NON_VERBAL_REASONING" as const, order: 4 },
    { slug: "folding-cutting", name: "Folding & Cutting", subject: "NON_VERBAL_REASONING" as const, order: 5 },
    { slug: "codes-nvr", name: "Codes", subject: "NON_VERBAL_REASONING" as const, order: 6 },
  ];

  const topics = [];
  for (const t of topicDefs) {
    const topic = await prisma.topic.upsert({
      where: { slug: t.slug },
      update: {},
      create: { name: t.name, slug: t.slug, subject: t.subject, order: t.order },
    });
    topics.push(topic);
  }

  await prisma.testAnswer.deleteMany({});
  await prisma.generatedQuestion.deleteMany({});
  await prisma.question.deleteMany({});
  await prisma.test.updateMany({ data: { questionIds: [] } });
  await prisma.testAttempt.updateMany({ data: { questionIds: [] } });
  await prisma.learningJourneyDay.updateMany({ data: { questionsIds: [] } });
  console.log("Question banks are cleared and seeding is paused.");

  // Create demo users
  const parentPass = await hash("password123", 12);
  const studentPass = await hash("password123", 12);

  const parentUser = await prisma.user.upsert({
    where: { email: "parent@demo.com" },
    update: {},
    create: {
      email: "parent@demo.com",
      passwordHash: parentPass,
      firstName: "Sarah",
      lastName: "Johnson",
      role: "PARENT",
      subscription: { create: { tier: "PREMIUM", status: "ACTIVE" } },
      parentProfile: { create: {} },
    },
    include: { parentProfile: true },
  });

  await prisma.user.upsert({
    where: { email: "student@demo.com" },
    update: {},
    create: {
      email: "student@demo.com",
      passwordHash: studentPass,
      firstName: "James",
      lastName: "Johnson",
      role: "STUDENT",
      subscription: { create: { tier: "PREMIUM", status: "ACTIVE" } },
      studentProfile: {
        create: {
          targetExamBoard: "GL",
          yearGroup: 5,
          parentId: parentUser.parentProfile!.id,
          streakDays: 12,
          totalXp: 2450,
          lastActiveDate: new Date(),
        },
      },
    },
  });

  // Avatar Shop items
  const avatarItems = [
    // Frames
    { name: "Scholar Frame", description: "A simple scholarly frame for your avatar", category: "FRAME" as const, emoji: "🖼️", price: 200, rarity: "COMMON" as const },
    { name: "Gold Medal Frame", description: "A shiny gold medal frame showing your dedication", category: "FRAME" as const, emoji: "🏅", price: 600, rarity: "RARE" as const },
    { name: "Diamond Frame", description: "A dazzling diamond-encrusted frame", category: "FRAME" as const, emoji: "💎", price: 1500, rarity: "EPIC" as const },
    { name: "Champion Frame", description: "The ultimate champion frame for true legends", category: "FRAME" as const, emoji: "👑", price: 4000, rarity: "LEGENDARY" as const },
    // Badges
    { name: "First Steps", description: "Everyone starts somewhere — this badge marks the beginning", category: "BADGE" as const, emoji: "🌟", price: 100, rarity: "COMMON" as const },
    { name: "Streak Master", description: "Keep that streak alive with this fiery badge", category: "BADGE" as const, emoji: "🔥", price: 500, rarity: "RARE" as const },
    { name: "Grammar Guardian", description: "Protector of proper punctuation and grammar", category: "BADGE" as const, emoji: "📚", price: 1200, rarity: "EPIC" as const },
    { name: "11+ Champion", description: "The ultimate badge for 11+ exam champions", category: "BADGE" as const, emoji: "🏆", price: 3500, rarity: "LEGENDARY" as const },
    // Characters
    { name: "Studious Owl", description: "A wise owl who loves to learn", category: "CHARACTER" as const, emoji: "🦉", price: 250, rarity: "COMMON" as const },
    { name: "Maths Wizard", description: "A magical wizard who conjures equations", category: "CHARACTER" as const, emoji: "🧙", price: 700, rarity: "RARE" as const },
    { name: "Speed Demon", description: "Lightning-fast at answering questions", category: "CHARACTER" as const, emoji: "⚡", price: 1800, rarity: "EPIC" as const },
    { name: "Einstein Jr", description: "A genius-level character for the brightest minds", category: "CHARACTER" as const, emoji: "🧠", price: 5000, rarity: "LEGENDARY" as const },
    // Backgrounds
    { name: "Blue Sky", description: "A calm blue sky for peaceful studying", category: "BACKGROUND" as const, emoji: "🌤️", price: 150, rarity: "COMMON" as const },
    { name: "Starry Night", description: "Study under a beautiful starry sky", category: "BACKGROUND" as const, emoji: "⭐", price: 550, rarity: "RARE" as const },
    { name: "Northern Lights", description: "The mesmerising aurora borealis behind you", category: "BACKGROUND" as const, emoji: "🌌", price: 1400, rarity: "EPIC" as const },
    { name: "Golden Palace", description: "A majestic golden palace background fit for royalty", category: "BACKGROUND" as const, emoji: "🏰", price: 3800, rarity: "LEGENDARY" as const },
  ];

  // Clear existing avatar items to avoid duplicates on re-seed
  await prisma.avatarItem.deleteMany();

  for (const item of avatarItems) {
    await prisma.avatarItem.create({
      data: {
        name: item.name,
        description: item.description,
        category: item.category,
        emoji: item.emoji,
        price: item.price,
        rarity: item.rarity,
      },
    });
  }

  console.log(`Inserted ${avatarItems.length} avatar shop items.`);

  console.log("Seed completed successfully!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
