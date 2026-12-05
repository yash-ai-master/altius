import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";

const PLAN_PRICES: Record<string, number> = {
  ESSENTIALS: 999,
  PREMIUM: 1999,
  ULTIMATE: 2999,
};

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { plan } = await req.json();
  if (!plan || !PLAN_PRICES[plan]) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const accessToken = process.env.GOCARDLESS_ACCESS_TOKEN;
  if (!accessToken) {
    return NextResponse.json(
      { error: "GoCardless is not configured. Please use card payment instead." },
      { status: 503 }
    );
  }

  const subscription = await db.subscription.findUnique({
    where: { userId: session.user.id },
  });

  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3001";

  try {
    const billingRequestRes = await fetch("https://api.gocardless.com/billing_requests", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "GoCardless-Version": "2015-07-06",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        billing_requests: {
          mandate_request: {
            scheme: "bacs",
          },
          metadata: {
            user_id: session.user.id,
            plan,
            subscription_id: subscription?.id || "",
          },
        },
      }),
    });

    const billingRequest = await billingRequestRes.json();
    if (!billingRequestRes.ok) {
      console.error("GoCardless billing request error:", billingRequest);
      return NextResponse.json({ error: "Failed to create billing request" }, { status: 500 });
    }

    const flowRes = await fetch("https://api.gocardless.com/billing_request_flows", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "GoCardless-Version": "2015-07-06",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        billing_request_flows: {
          redirect_uri: `${baseUrl}/dashboard?payment=success&method=directdebit`,
          exit_uri: `${baseUrl}/pricing?payment=cancelled`,
          links: {
            billing_request: billingRequest.billing_requests.id,
          },
        },
      }),
    });

    const flow = await flowRes.json();
    if (!flowRes.ok) {
      console.error("GoCardless flow error:", flow);
      return NextResponse.json({ error: "Failed to create payment flow" }, { status: 500 });
    }

    return NextResponse.json({ url: flow.billing_request_flows.authorisation_url });
  } catch (error) {
    console.error("GoCardless error:", error);
    return NextResponse.json({ error: "Payment service unavailable" }, { status: 500 });
  }
}
