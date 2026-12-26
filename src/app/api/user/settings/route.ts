import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { z } from "zod";

const settingsSchema = z.object({
  firstName: z.string().trim().min(1).max(50).optional(),
  lastName: z.string().trim().min(1).max(50).optional(),
  examBoard: z.enum(["GL", "CEM", "BOTH"]).optional(),
  examMode: z.enum(["ELEVEN_PLUS", "SATS"]).optional(),
  parentEmail: z.string().trim().email().max(254).optional(),
  notifications: z.object({
    studyReminders: z.boolean(),
    weeklyReport: z.boolean(),
    achievements: z.boolean(),
  }).strict().optional(),
}).strict();

const defaultNotifications = {
  studyReminders: true,
  weeklyReport: true,
  achievements: true,
};

function getNotifications(value: unknown) {
  const parsed = z.object({
    studyReminders: z.boolean(),
    weeklyReport: z.boolean(),
    achievements: z.boolean(),
  }).safeParse(value);
  return parsed.success ? parsed.data : defaultNotifications;
}

export async function GET() {
  const session = await getSession();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      notificationPreferences: true,
      studentProfile: {
        select: {
          examMode: true,
          targetExamBoard: true,
          parent: { select: { user: { select: { email: true } } } },
        },
      },
    },
  });

  return NextResponse.json({
    examMode: user?.studentProfile?.examMode || "ELEVEN_PLUS",
    examBoard: user?.studentProfile?.targetExamBoard || "BOTH",
    parentEmail: user?.studentProfile?.parent?.user.email ?? "",
    notifications: getNotifications(user?.notificationPreferences),
  });
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const data = settingsSchema.parse(await req.json());
    const role = (session.user as typeof session.user & { role?: string }).role;
    if (data.parentEmail && role !== "STUDENT") {
      return NextResponse.json({ error: "Only student accounts can link a parent." }, { status: 403 });
    }

    const result = await db.$transaction(async (tx) => {
      let linkedParentEmail: string | null = null;
      if (data.parentEmail) {
        const parentUser = await tx.user.findFirst({
          where: { email: { equals: data.parentEmail, mode: "insensitive" }, role: "PARENT" },
          select: { id: true, email: true },
        });
        if (!parentUser) return { error: "No parent account was found for that email." };

        const existingStudent = await tx.studentProfile.findUnique({
          where: { userId: session.user.id },
          select: { parentId: true },
        });
        const existingParent = await tx.parentProfile.findUnique({
          where: { userId: parentUser.id },
          select: { id: true },
        });
        if (existingStudent?.parentId && existingStudent.parentId !== existingParent?.id) {
          return { error: "This student account is already linked to a different parent account." };
        }

        const parentProfile = await tx.parentProfile.upsert({
          where: { userId: parentUser.id },
          create: { userId: parentUser.id },
          update: {},
          select: { id: true },
        });
        await tx.studentProfile.upsert({
          where: { userId: session.user.id },
          create: { userId: session.user.id, parentId: parentProfile.id },
          update: { parentId: parentProfile.id },
        });
        linkedParentEmail = parentUser.email;
      }

      const userUpdate = {
        ...(data.firstName !== undefined ? { firstName: data.firstName } : {}),
        ...(data.lastName !== undefined ? { lastName: data.lastName } : {}),
        ...(data.notifications !== undefined ? { notificationPreferences: data.notifications } : {}),
      };
      if (Object.keys(userUpdate).length > 0) {
        await tx.user.update({ where: { id: session.user.id }, data: userUpdate });
      }

      const studentUpdate = {
        ...(data.examBoard ? { targetExamBoard: data.examBoard } : {}),
        ...(data.examMode ? { examMode: data.examMode } : {}),
      };
      if (Object.keys(studentUpdate).length > 0 && role === "STUDENT") {
        await tx.studentProfile.upsert({
          where: { userId: session.user.id },
          create: { userId: session.user.id, ...studentUpdate },
          update: studentUpdate,
        });
      }
      return { linkedParentEmail };
    });

    if ("error" in result && typeof result.error === "string") {
      const status = result.error.startsWith("No parent") ? 404 : 409;
      return NextResponse.json({ error: result.error }, { status });
    }

    return NextResponse.json({ success: true, linkedParentEmail: result.linkedParentEmail });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    console.error("Settings update error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
