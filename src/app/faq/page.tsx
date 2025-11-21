import { Metadata } from "next";
import prisma from "@/lib/db";
import { SectionHeader } from "@/components/ui/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQ - Questions Fréquentes",
  description: "Trouvez les réponses à vos questions sur nos services de plomberie, électricité et rénovation.",
};

// Default FAQs if database is empty
const defaultFaqs = [
  {
    id: "1",
    question: "Quels sont vos délais d'intervention ?",
    answer: "Nous intervenons généralement sous 24 à 48 heures pour les demandes urgentes. Pour les travaux planifiés, nous convenons ensemble d'une date qui vous convient.",
    category: "Général",
  },
  {
    id: "2",
    question: "Proposez-vous des devis gratuits ?",
    answer: "Oui, nos devis sont gratuits et sans engagement. Pour les interventions nécessitant un déplacement sur site, des frais de 80€ sont appliqués, remboursés si le devis est accepté.",
    category: "Devis",
  },
  {
    id: "3",
    question: "Intervenez-vous le week-end et jours fériés ?",
    answer: "Oui, nous intervenons le week-end et les jours fériés pour les urgences. Une majoration de 30% est appliquée sur ces créneaux.",
    category: "Intervention",
  },
  {
    id: "4",
    question: "Quelles garanties offrez-vous ?",
    answer: "Nous sommes couverts par une garantie décennale. Tous nos travaux sont garantis et nous assurons un service après-vente réactif en cas de problème.",
    category: "Garanties",
  },
  {
    id: "5",
    question: "Quelle est votre zone d'intervention ?",
    answer: "Nous intervenons à Paris et dans toute l'Île-de-France. Le déplacement est gratuit dans un rayon de 20km autour de Paris. Au-delà, un supplément de 0.50€/km est facturé.",
    category: "Zone",
  },
  {
    id: "6",
    question: "Comment se passe le paiement ?",
    answer: "Nous demandons un acompte de 30% à la signature du devis, puis le solde à la fin des travaux. Vous pouvez payer par carte bancaire, virement ou chèque.",
    category: "Paiement",
  },
  {
    id: "7",
    question: "Fournissez-vous les matériaux ?",
    answer: "En règle générale, la fourniture est à la charge du client. Nous pouvons cependant nous charger de l'achat et de la récupération des matériaux moyennant un supplément.",
    category: "Matériaux",
  },
  {
    id: "8",
    question: "Êtes-vous assuré ?",
    answer: "Oui, nous disposons d'une assurance responsabilité civile professionnelle et d'une garantie décennale pour tous nos travaux.",
    category: "Garanties",
  },
];

export default async function FAQPage() {
  let faqs = await prisma.fAQ.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  // Use default FAQs if database is empty
  if (faqs.length === 0) {
    faqs = defaultFaqs as any;
  }

  // Group FAQs by category
  const categories = [...new Set(faqs.map((f) => f.category || "Général"))];

  return (
    <>
      {/* FAQPage Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <div className="section-padding bg-blanc-casse">
        <div className="container-custom">
          <SectionHeader
            title="Questions Fréquentes"
            subtitle="Trouvez rapidement les réponses à vos questions"
          />

          <div className="mx-auto max-w-3xl space-y-8">
            {categories.map((category) => (
              <div key={category}>
                <h2 className="mb-4 font-poppins text-xl font-semibold text-bleu-nuit">
                  {category}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs
                    .filter((f) => (f.category || "Général") === category)
                    .map((faq, index) => (
                      <AccordionItem key={faq.id} value={`item-${faq.id}`}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
