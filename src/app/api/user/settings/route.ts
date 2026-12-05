import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { z } from "zod";

const settingsSchema = z.object({
  firstName: z.string().min(1).max(50).optional(),
  lastName: z.string().min(1).max(50).optional(),
  examBoard: z.enum(["GL", "CEM", "BOTH"]).optional(),
  examMode: z.enum(["ELEVEN_PLUS", "SATS"]).optional(),
  notifications: z.record(z.string(), z.boolean()).optional(),
});

export async function GET() {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const student = await db.studentProfile.findUnique({
    where: { userId: session.user.id },
    select: { examMode: true, targetExamBoard: true },
  });

  return NextResponse.json({
    examMode: student?.examMode || "ELEVEN_PLUS",
    examBoard: student?.targetExamBoard || "BOTH",
  });
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const data = settingsSchema.parse(body);

    const updateData: Record<string, unknown> = {};
    if (data.firstName) updateData.firstName = data.firstName;
    if (data.lastName) updateData.lastName = data.lastName;

    await db.user.update({
      where: { id: session.user.id },
      data: updateData,
    });

    const student = await db.studentProfile.findUnique({
      where: { userId: session.user.id },
    });

    if (student) {
      const profileUpdate: Record<string, unknown> = {};
      if (data.examBoard) profileUpdate.targetExamBoard = data.examBoard;
      if (data.examMode) profileUpdate.examMode = data.examMode;

      if (Object.keys(profileUpdate).length > 0) {
        await db.studentProfile.update({
          where: { id: student.id },
          data: profileUpdate,
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    console.error("Settings update error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
