import { Metadata } from "next";
import { SectionHeader } from "@/components/ui/section-header";
import { PricingTabs } from "@/components/pricing/pricing-tabs";

export const metadata: Metadata = {
  title: "Nos Tarifs",
  description:
    "Découvrez nos tarifs transparents pour tous nos services : plomberie, électricité, peinture, cuisine et plus.",
};

export default function TarifsPage() {
  return (
    <div className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <SectionHeader
          title="Nos Tarifs"
          subtitle="Des prix transparents et compétitifs pour tous vos travaux"
        />

        <div className="mx-auto max-w-5xl">
          <PricingTabs />
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-xl bg-bleu-50 p-6">
          <h3 className="font-poppins text-lg font-semibold text-bleu-nuit">
            Informations importantes
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-bleu-700">
            <li>• Les tarifs sont donnés à titre indicatif (TTC)</li>
            <li>• Majoration de 30% pour interventions nuit/week-end/jours fériés</li>
            <li>• Déplacement gratuit dans un rayon de 20km autour de Paris</li>
            <li>• Au-delà : 0.50€/km supplémentaire</li>
            <li>• La fourniture est à la charge du client (sauf mention contraire)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
