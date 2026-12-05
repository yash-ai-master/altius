import Stripe from "stripe";

let _stripe: Stripe | null = null;

export function getStripe() {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  }
  return _stripe;
}

export { getStripe as stripe };

export const PLANS = {
  ESSENTIALS: {
    name: "Essentials",
    price: 999,
    priceId: process.env.STRIPE_ESSENTIALS_PRICE_ID!,
    features: [
      "500+ practice questions",
      "Timed practice tests",
      "Basic progress tracking",
      "1 subject focus area",
    ],
  },
  PREMIUM: {
    name: "Premium",
    price: 1999,
    priceId: process.env.STRIPE_PREMIUM_PRICE_ID!,
    features: [
      "2,000+ practice questions",
      "Full mock exams (GL & CEM)",
      "Detailed analytics & reports",
      "AI tutor explanations",
      "All 4 subject areas",
    ],
  },
  ULTIMATE: {
    name: "Ultimate",
    price: 2999,
    priceId: process.env.STRIPE_ULTIMATE_PRICE_ID!,
    features: [
      "5,000+ practice questions",
      "Unlimited mock exams",
      "Advanced AI tutor with revision guidance",
      "Parent dashboard & reports",
      "Priority support",
      "Exam readiness scores",
      "Printable worksheets",
    ],
  },
} as const;
