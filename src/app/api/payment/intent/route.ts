import { NextRequest, NextResponse } from "next/server";
import { createPaymentIntent } from "@/lib/stripe";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import prisma from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { quoteId, type = "DEPOSIT" } = await request.json();

    const quote = await prisma.quote.findUnique({
      where: { id: quoteId },
      include: { user: true },
    });

    if (!quote) {
      return NextResponse.json({ error: "Devis non trouvé" }, { status: 404 });
    }

    if (quote.userId !== user.id) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    // Calculate amount based on payment type
    let amount: number;
    if (type === "DEPOSIT") {
      amount = quote.total * 0.3; // 30% deposit
    } else if (type === "FINAL") {
      amount = quote.total * 0.7; // 70% remaining
    } else {
      amount = quote.total;
    }

    const paymentIntent = await createPaymentIntent(amount, {
      quoteId: quote.id,
      userId: user.id,
      type,
    });

    // Record payment intent
    await prisma.payment.create({
      data: {
        userId: user.id,
        quoteId: quote.id,
        type,
        amount,
        status: "PENDING",
        stripeIntentId: paymentIntent.id,
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      amount,
    });
  } catch (error) {
    console.error("Error creating payment intent:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du paiement" },
      { status: 500 }
    );
  }
}
