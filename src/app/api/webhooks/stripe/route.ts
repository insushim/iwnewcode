import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

function getSupabaseAdmin() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );
}

export async function POST(request: Request) {
  try {
    const Stripe = (await import("stripe")).default;
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.json(
        { error: "Stripe not configured" },
        { status: 500 },
      );
    }
    const stripe = new Stripe(stripeKey);
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 },
      );
    }

    let event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error(
        "Webhook signature verification failed:",
        err instanceof Error ? err.message : err,
      );
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const userId = session.metadata?.userId;
        const subscriptionId = session.subscription as string;
        if (!userId || !subscriptionId) break;

        const subscription =
          await stripe.subscriptions.retrieve(subscriptionId);
        const priceId = subscription.items.data[0]?.price.id;
        const plan =
          priceId === process.env.STRIPE_PRO_PRICE_ID ? "pro" : "team";

        await supabase.from("subscriptions").upsert(
          {
            user_id: userId,
            stripe_customer_id: session.customer as string,
            stripe_subscription_id: subscriptionId,
            plan,
            status: subscription.status,
            current_period_start: new Date(
              ((subscription as unknown as Record<string, unknown>)
                .current_period_start as number) * 1000,
            ).toISOString(),
            current_period_end: new Date(
              ((subscription as unknown as Record<string, unknown>)
                .current_period_end as number) * 1000,
            ).toISOString(),
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id" },
        );
        break;
      }
      case "customer.subscription.updated": {
        const subscription = event.data.object;
        const { data: sub } = await supabase
          .from("subscriptions")
          .select("user_id")
          .eq("stripe_subscription_id", subscription.id)
          .single();
        if (!sub) break;

        const priceId = subscription.items.data[0]?.price.id;
        const plan =
          priceId === process.env.STRIPE_PRO_PRICE_ID ? "pro" : "team";

        await supabase
          .from("subscriptions")
          .update({
            plan,
            status: subscription.status,
            current_period_start: new Date(
              ((subscription as unknown as Record<string, unknown>)
                .current_period_start as number) * 1000,
            ).toISOString(),
            current_period_end: new Date(
              ((subscription as unknown as Record<string, unknown>)
                .current_period_end as number) * 1000,
            ).toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq("stripe_subscription_id", subscription.id);

        const activePlan =
          subscription.status === "active" || subscription.status === "trialing"
            ? plan
            : "free";
        await supabase
          .from("profiles")
          .update({ updated_at: new Date().toISOString() })
          .eq("id", sub.user_id);
        break;
      }
      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const { data: sub } = await supabase
          .from("subscriptions")
          .select("user_id")
          .eq("stripe_subscription_id", subscription.id)
          .single();
        if (!sub) break;

        await supabase
          .from("subscriptions")
          .update({
            status: "canceled",
            updated_at: new Date().toISOString(),
          })
          .eq("stripe_subscription_id", subscription.id);
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 },
    );
  }
}
