import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing stripe signature" }, { status: 400 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  const session = event.data.object as any;

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        // Handle checkout session completed
        const subscriptionId = session.subscription;
        const customerId = session.customer;
        const userId = session.metadata?.userId;

        if (!userId) {
          console.error("Missing userId in session metadata");
          break;
        }

        // Retrieve subscription details from stripe
        const subscription = (await stripe.subscriptions.retrieve(subscriptionId)) as any;

        // Update database
        const { error } = await supabaseAdmin
          .from("subscriptions")
          .upsert({
            user_id: userId,
            stripe_customer_id: customerId,
            stripe_subscription_id: subscriptionId,
            plan: "premium",
            status: subscription.status,
            current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
            updated_at: new Date().toISOString(),
          }, { onConflict: "user_id" });

        if (error) {
          console.error("Error updating subscription on checkout.session.completed:", error);
          throw error;
        }
        break;
      }

      case "customer.subscription.updated": {
        // Handle subscription updates (e.g. renewals, cancellations)
        const subscriptionId = session.id;
        const customerId = session.customer;
        const status = session.status;
        const currentPeriodEnd = new Date(session.current_period_end * 1000).toISOString();

        // Get the subscription from database to find the user
        const { data: dbSub, error: fetchError } = await supabaseAdmin
          .from("subscriptions")
          .select("user_id")
          .eq("stripe_subscription_id", subscriptionId)
          .single();

        if (fetchError || !dbSub) {
          console.error("Could not find subscription to update:", fetchError);
          break;
        }

        const isPremium = status === "active" || status === "trialing";

        const { error } = await supabaseAdmin
          .from("subscriptions")
          .update({
            status,
            plan: isPremium ? "premium" : "free",
            current_period_end: currentPeriodEnd,
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", dbSub.user_id);

        if (error) {
          console.error("Error updating subscription on customer.subscription.updated:", error);
          throw error;
        }
        break;
      }

      case "customer.subscription.deleted": {
        // Handle subscription cancellation
        const subscriptionId = session.id;

        const { data: dbSub, error: fetchError } = await supabaseAdmin
          .from("subscriptions")
          .select("user_id")
          .eq("stripe_subscription_id", subscriptionId)
          .single();

        if (fetchError || !dbSub) {
          console.error("Could not find subscription to delete:", fetchError);
          break;
        }

        const { error } = await supabaseAdmin
          .from("subscriptions")
          .update({
            plan: "free",
            status: "canceled",
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", dbSub.user_id);

        if (error) {
          console.error("Error updating subscription on customer.subscription.deleted:", error);
          throw error;
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
