import { NextResponse } from "next/server";
import { getStripe, PLANS } from "@/lib/stripe";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth-helpers";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { plan, promoCode } = await req.json();
  const planConfig = PLANS[plan as keyof typeof PLANS];

  if (!planConfig) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const VALID_PROMOS: Record<string, { trialDays: number }> = {
    TESTALTIUS10: { trialDays: 30 },
  };
  const promo = promoCode ? VALID_PROMOS[promoCode] : null;

  const subscription = await db.subscription.findUnique({
    where: { userId: session.user.id },
  });

  let customerId = subscription?.stripeCustomerId;

  if (!customerId) {
    const customer = await getStripe().customers.create({
      email: session.user.email,
      name: session.user.name,
      metadata: { userId: session.user.id },
    });
    customerId = customer.id;

    await db.subscription.upsert({
      where: { userId: session.user.id },
      update: { stripeCustomerId: customerId },
      create: {
        userId: session.user.id,
        stripeCustomerId: customerId,
        tier: "FREE",
        status: "ACTIVE",
      },
    });
  }

  const checkoutSession = await getStripe().checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: planConfig.priceId, quantity: 1 }],
    ...(promo ? { subscription_data: { trial_period_days: promo.trialDays } } : {}),
    success_url: `${process.env.NEXTAUTH_URL}/dashboard?upgraded=true`,
    cancel_url: `${process.env.NEXTAUTH_URL}/pricing`,
    metadata: { userId: session.user.id, plan, ...(promoCode ? { promoCode } : {}) },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
