import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
  typescript: true,
});

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    priceId: null,
    description: "Perfect for getting started",
    features: [
      "3 document uploads",
      "3 AI summaries",
      "3 flashcard sets",
      "3 quizzes",
      "PDF support",
    ],
    limit: 3,
  },
  premium: {
    name: "Premium",
    price: 12,
    priceId: process.env.STRIPE_PREMIUM_PRICE_ID!,
    description: "For serious learners",
    features: [
      "Unlimited uploads",
      "Unlimited AI summaries",
      "Unlimited flashcards",
      "Unlimited quizzes",
      "Priority AI processing",
      "Export flashcards",
      "Advanced analytics",
    ],
    limit: Infinity,
  },
} as const;
