"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";

const galleryItems = [
  { title: "Rénovation salle de bain", category: "Plomberie" },
  { title: "Installation cuisine", category: "Cuisine" },
  { title: "Mise aux normes électriques", category: "Électricité" },
  { title: "Pose climatisation", category: "Climatisation" },
  { title: "Peinture appartement", category: "Peinture" },
  { title: "Borne de recharge", category: "Électricité" },
];

export function GalleryPreview() {
  return (
    <section className="section-padding bg-bleu-nuit">
      <div className="container-custom">
        <SectionHeader
          title="Nos Réalisations"
          subtitle="Découvrez quelques-uns de nos projets récents"
          className="text-blanc-casse [&_p]:text-bleu-clair [&_h2]:text-blanc-casse"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-bleu-800"
            >
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-bleu-nuit/80 to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-medium text-bleu-clair">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-poppins text-lg font-semibold text-blanc-casse">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Link href="/galerie">
            <Button
              variant="outline"
              size="lg"
              className="border-blanc-casse text-blanc-casse hover:bg-blanc-casse hover:text-bleu-nuit"
            >
              Voir toutes nos réalisations
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
