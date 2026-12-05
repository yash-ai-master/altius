import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const userId = session.metadata?.userId;
      const plan = session.metadata?.plan;
      if (userId && plan) {
        await db.subscription.update({
          where: { userId },
          data: {
            tier: plan as "ESSENTIALS" | "PREMIUM" | "ULTIMATE",
            status: "ACTIVE",
            stripeSubscriptionId: session.subscription as string,
          },
        });
      }
      break;
    }

    case "customer.subscription.updated": {
      const sub = event.data.object as unknown as Record<string, unknown>;
      const subscription = await db.subscription.findUnique({
        where: { stripeSubscriptionId: sub.id as string },
      });
      if (subscription) {
        await db.subscription.update({
          where: { id: subscription.id },
          data: {
            status: sub.status === "active" ? "ACTIVE" : sub.status === "past_due" ? "PAST_DUE" : "CANCELLED",
            currentPeriodStart: sub.current_period_start ? new Date((sub.current_period_start as number) * 1000) : undefined,
            currentPeriodEnd: sub.current_period_end ? new Date((sub.current_period_end as number) * 1000) : undefined,
            cancelAtPeriodEnd: (sub.cancel_at_period_end as boolean) || false,
          },
        });
      }
      break;
    }

    case "customer.subscription.deleted": {
      const deletedSub = event.data.object as unknown as Record<string, unknown>;
      await db.subscription.updateMany({
        where: { stripeSubscriptionId: deletedSub.id as string },
        data: { tier: "FREE", status: "CANCELLED", stripeSubscriptionId: null },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
