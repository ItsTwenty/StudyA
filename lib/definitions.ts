import { z } from "zod";

// ─── Auth Schemas ─────────────────────────────────────────────────────────────

export const LoginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export const SignupSchema = z.object({
  full_name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .trim(),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters." })
    .regex(/[a-zA-Z]/, { message: "Password must contain at least one letter." })
    .regex(/[0-9]/, { message: "Password must contain at least one number." }),
});

// ─── Database Types ───────────────────────────────────────────────────────────

export type Document = {
  id: string;
  user_id: string;
  title: string;
  file_url: string;
  file_name: string;
  file_size: number | null;
  status: "uploaded" | "processing" | "ready" | "error";
  summary: string | null;
  created_at: string;
  updated_at: string;
};

export type Flashcard = {
  id: string;
  document_id: string;
  user_id: string;
  front: string;
  back: string;
  created_at: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
};

export type Quiz = {
  id: string;
  document_id: string;
  user_id: string;
  questions: QuizQuestion[];
  created_at: string;
};

export type Subscription = {
  id: string;
  user_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  plan: "free" | "premium";
  status: string;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
};

// ─── Action State ─────────────────────────────────────────────────────────────

export type ActionState =
  | {
      success?: boolean;
      message?: string;
      errors?: Record<string, string[]>;
    }
  | undefined;

// ─── Plan Limits ──────────────────────────────────────────────────────────────

export const PLAN_LIMITS = {
  free: {
    documents: 3,
    summaries: 3,
    flashcardSets: 3,
    quizzes: 3,
  },
  premium: {
    documents: Infinity,
    summaries: Infinity,
    flashcardSets: Infinity,
    quizzes: Infinity,
  },
} as const;
