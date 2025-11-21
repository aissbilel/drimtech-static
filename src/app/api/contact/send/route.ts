import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import prisma from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = contactSchema.parse(body);

    // Save to database
    const message = await prisma.contactMessage.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        subject: validatedData.subject,
        message: validatedData.message,
      },
    });

    // TODO: Send email notification using Resend or similar service
    // await sendEmail({
    //   to: process.env.ADMIN_EMAIL,
    //   subject: `Nouveau message de ${validatedData.name}`,
    //   ...
    // });

    return NextResponse.json({ success: true, id: message.id });
  } catch (error) {
    console.error("Error sending contact:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi du message" },
      { status: 500 }
    );
  }
}
