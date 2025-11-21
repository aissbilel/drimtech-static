"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const highlights = [
  "Plus de 10 ans d'expérience",
  "Artisan certifié et assuré",
  "Devis détaillé et transparent",
  "Intervention sous 24-48h",
  "Garantie décennale",
  "Service après-vente réactif",
];

export function AboutSection() {
  return (
    <section className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              title="Votre artisan de confiance"
              subtitle="Un savoir-faire au service de vos projets"
              align="left"
            />
            <p className="text-bleu-700">
              DrimTech Services est une entreprise spécialisée dans les travaux
              de plomberie, électricité, climatisation et rénovation. Notre
              équipe d&apos;artisans qualifiés intervient à Paris et en
              Île-de-France pour tous vos projets, de la simple réparation à la
              rénovation complète.
            </p>
            <p className="mt-4 text-bleu-700">
              Nous nous engageons à vous fournir un travail de qualité, dans le
              respect des délais et de votre budget. Chaque projet est unique,
              c&apos;est pourquoi nous prenons le temps de comprendre vos
              besoins pour vous proposer des solutions adaptées.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="h-5 w-5 text-rouge" />
                  <span className="text-sm font-medium text-bleu-nuit">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-bleu-nuit to-bleu p-1">
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-bleu-clair/20">
                <div className="text-center">
                  <div className="font-poppins text-6xl font-bold text-blanc-casse">
                    10+
                  </div>
                  <div className="mt-2 text-lg text-blanc-casse">
                    années d&apos;expérience
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-rouge p-6 text-center shadow-lg">
              <div className="font-poppins text-3xl font-bold text-blanc-casse">
                500+
              </div>
              <div className="text-sm text-blanc-casse">clients satisfaits</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
