import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = session.user as typeof session.user & { role?: string };
  if (user.role !== "STUDENT") {
    return NextResponse.json({ error: "Student account required" }, { status: 403 });
  }

  const rows = await db.question.findMany({
    where: { id: { startsWith: "supplied-" } },
    orderBy: { id: "asc" },
    select: {
      id: true,
      subject: true,
      difficulty: true,
      questionText: true,
      options: true,
      topic: { select: { slug: true, name: true } },
    },
  });

  const questions = rows.map((question) => ({
    ...question,
    options: Array.isArray(question.options) ? question.options.map(String) : [],
  }));

  return NextResponse.json({ questions, total: questions.length });
}
