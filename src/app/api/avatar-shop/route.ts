import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession, ensureStudentProfile } from "@/lib/auth-helpers";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const studentProfile = await ensureStudentProfile(session.user.id);
  if (!studentProfile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

  const items = await db.avatarItem.findMany({
    orderBy: [{ category: "asc" }, { price: "asc" }],
  });

  const purchased = await db.purchasedAvatar.findMany({
    where: { studentId: studentProfile.id },
    select: { itemId: true, isEquipped: true },
  });

  const purchasedMap = new Map(purchased.map((p) => [p.itemId, p]));

  const grouped: Record<string, Array<typeof items[number] & { owned: boolean; equipped: boolean }>> = {};

  for (const item of items) {
    const p = purchasedMap.get(item.id);
    const entry = { ...item, owned: !!p, equipped: p?.isEquipped ?? false };
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(entry);
  }

  return NextResponse.json({ items: grouped, totalXp: studentProfile.totalXp });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { itemId } = await req.json();
  if (!itemId) {
    return NextResponse.json({ error: "itemId is required" }, { status: 400 });
  }

  const studentProfile = await ensureStudentProfile(session.user.id);
  if (!studentProfile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

  const item = await db.avatarItem.findUnique({ where: { id: itemId } });
  if (!item) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  const existing = await db.purchasedAvatar.findUnique({
    where: { studentId_itemId: { studentId: studentProfile.id, itemId } },
  });
  if (existing) {
    return NextResponse.json({ error: "Already owned" }, { status: 400 });
  }

  if (studentProfile.totalXp < item.price) {
    return NextResponse.json({ error: "Not enough XP" }, { status: 400 });
  }

  await db.$transaction([
    db.studentProfile.update({
      where: { id: studentProfile.id },
      data: { totalXp: { decrement: item.price } },
    }),
    db.purchasedAvatar.create({
      data: { studentId: studentProfile.id, itemId },
    }),
  ]);

  return NextResponse.json({
    success: true,
    remainingXp: studentProfile.totalXp - item.price,
  });
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { itemId, equip } = await req.json();
  if (!itemId || typeof equip !== "boolean") {
    return NextResponse.json({ error: "itemId and equip (boolean) are required" }, { status: 400 });
  }

  const studentProfile = await ensureStudentProfile(session.user.id);
  if (!studentProfile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

  const purchased = await db.purchasedAvatar.findUnique({
    where: { studentId_itemId: { studentId: studentProfile.id, itemId } },
    include: { item: true },
  });

  if (!purchased) {
    return NextResponse.json({ error: "Item not owned" }, { status: 400 });
  }

  // Unequip other items in same category, then equip/unequip target
  const sameCategoryItems = await db.purchasedAvatar.findMany({
    where: { studentId: studentProfile.id, item: { category: purchased.item.category } },
    select: { id: true },
  });

  await db.$transaction([
    // Unequip all in same category
    ...sameCategoryItems.map((p) =>
      db.purchasedAvatar.update({
        where: { id: p.id },
        data: { isEquipped: false },
      })
    ),
    // Equip or leave unequipped based on request
    ...(equip
      ? [
          db.purchasedAvatar.update({
            where: { id: purchased.id },
            data: { isEquipped: true },
          }),
        ]
      : []),
  ]);

  return NextResponse.json({ success: true });
}
