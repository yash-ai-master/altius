import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { db } from "@/lib/db";
import { z } from "zod";

const registerSchema = z.object({
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  email: z.string().email(),
  password: z.string().min(8).max(100),
  role: z.enum(["STUDENT", "PARENT"]),
  yearGroup: z.number().int().min(3).max(6).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = registerSchema.parse(body);

    const existing = await db.user.findUnique({ where: { email: data.email } });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
    }

    const passwordHash = await hash(data.password, 12);

    const user = await db.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
        subscription: {
          create: { tier: "FREE", status: "ACTIVE" },
        },
        ...(data.role === "STUDENT"
          ? { studentProfile: { create: { yearGroup: data.yearGroup } } }
          : { parentProfile: { create: {} } }),
      },
    });

    return NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input", details: error.issues }, { status: 400 });
    }
    console.error("Registration error:", error);
    const isDbError = error instanceof Error && (error.message.includes("ECONNREFUSED") || error.message.includes("connection") || error.cause);
    return NextResponse.json(
      { error: isDbError ? "Unable to connect to the database. Please try again later." : "Internal server error" },
      { status: 500 }
    );
  }
}
