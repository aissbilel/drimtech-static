import { NextRequest, NextResponse } from "next/server";
import { QuoteStatus } from "@prisma/client";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import prisma from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    // Check admin role
    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    if (!dbUser || !["ADMIN", "SUPER_ADMIN"].includes(dbUser.role)) {
      return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
    }

    const { quoteId, action, adminNotes } = await request.json();

    const quote = await prisma.quote.findUnique({
      where: { id: quoteId },
    });

    if (!quote) {
      return NextResponse.json({ error: "Devis non trouvé" }, { status: 404 });
    }

    let newStatus: QuoteStatus;
    switch (action) {
      case "approve":
        newStatus = QuoteStatus.APPROVED;
        break;
      case "reject":
        newStatus = QuoteStatus.REJECTED;
        break;
      case "complete":
        newStatus = QuoteStatus.COMPLETED;
        break;
      default:
        return NextResponse.json({ error: "Action invalide" }, { status: 400 });
    }

    const updatedQuote = await prisma.quote.update({
      where: { id: quoteId },
      data: {
        status: newStatus,
        adminNotes: adminNotes || quote.adminNotes,
      },
    });

    return NextResponse.json(updatedQuote);
  } catch (error) {
    console.error("Error validating quote:", error);
    return NextResponse.json(
      { error: "Erreur lors de la validation" },
      { status: 500 }
    );
  }
}
