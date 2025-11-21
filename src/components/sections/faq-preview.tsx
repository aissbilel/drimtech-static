"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quels sont vos délais d'intervention ?",
    answer:
      "Nous intervenons généralement sous 24 à 48 heures pour les demandes urgentes. Pour les travaux planifiés, nous convenons ensemble d'une date qui vous convient.",
  },
  {
    question: "Proposez-vous des devis gratuits ?",
    answer:
      "Oui, nos devis sont gratuits et sans engagement. Pour les interventions nécessitant un déplacement, des frais de 80€ sont appliqués, remboursés si le devis est accepté.",
  },
  {
    question: "Intervenez-vous le week-end ?",
    answer:
      "Oui, nous intervenons le week-end et les jours fériés. Une majoration de 30% est appliquée sur ces créneaux.",
  },
  {
    question: "Quelles garanties offrez-vous ?",
    answer:
      "Nous sommes couverts par une garantie décennale. Tous nos travaux sont garantis et nous assurons un service après-vente réactif.",
  },
];

export function FAQPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            title="Questions Fréquentes"
            subtitle="Trouvez rapidement les réponses à vos questions"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 text-center"
          >
            <Link href="/faq">
              <Button variant="outline">
                Voir toutes les questions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
