import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (code) {
    const supabase = createServerSupabaseClient();
    const { data: { user }, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && user) {
      // Create or update user in database
      await prisma.user.upsert({
        where: { id: user.id },
        update: {
          email: user.email!,
          name: user.user_metadata?.name,
          phone: user.user_metadata?.phone,
          emailVerified: new Date(),
        },
        create: {
          id: user.id,
          email: user.email!,
          name: user.user_metadata?.name,
          phone: user.user_metadata?.phone,
          emailVerified: new Date(),
        },
      });
    }
  }

  return NextResponse.redirect(new URL("/espace-client", request.url));
}
