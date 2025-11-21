import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { generateReference, calculateTravelFee } from "@/lib/utils";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const body = await request.json();
    const { items, distanceAddress, clientNotes, distanceKm = 0 } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "Au moins une prestation requise" },
        { status: 400 }
      );
    }

    // Calculate totals
    let subtotal = 0;
    let nightSurcharge = 0;

    const quoteItems = items.map((item: any) => {
      const itemTotal = item.unitPrice * item.quantity;
      subtotal += itemTotal;
      if (item.isNightRate) {
        nightSurcharge += itemTotal * 0.3;
      }
      return {
        serviceId: item.serviceId || null,
        name: item.name,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        unit: item.unit,
        total: itemTotal,
        isNightRate: item.isNightRate || false,
      };
    });

    const travelFee = calculateTravelFee(distanceKm);
    const total = subtotal + nightSurcharge + travelFee;

    // Create quote
    const quote = await prisma.quote.create({
      data: {
        reference: generateReference("DEV"),
        userId: user.id,
        subtotal,
        nightSurcharge,
        travelFee,
        total,
        distanceKm,
        distanceAddress,
        clientNotes,
        status: "PENDING_REVIEW",
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        items: {
          create: quoteItems,
        },
      },
      include: { items: true },
    });

    return NextResponse.json(quote);
  } catch (error) {
    console.error("Error creating quote:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du devis" },
      { status: 500 }
    );
  }
}
