import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/supabase/server";
import { SectionHeader } from "@/components/ui/section-header";
import { QuoteBuilder } from "@/components/quote/quote-builder";

export const metadata: Metadata = {
  title: "Demander un Devis",
  description: "Créez votre devis en ligne gratuitement. Sélectionnez vos prestations et obtenez un calcul automatique.",
};

export default async function DevisPage() {
  const user = await getUser();

  if (!user) {
    redirect("/auth/login?redirect=/devis");
  }

  return (
    <div className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <SectionHeader
          title="Créer votre devis"
          subtitle="Sélectionnez vos prestations pour obtenir un devis personnalisé"
        />
        <QuoteBuilder userId={user.id} />
      </div>
    </div>
  );
}
