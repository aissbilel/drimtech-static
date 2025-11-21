"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-rouge py-16">
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="cta-pattern"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="30" cy="30" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-pattern)" />
        </svg>
      </div>

      <div className="container-custom relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-poppins text-3xl font-bold text-blanc-casse md:text-4xl">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="mt-4 text-lg text-blanc-casse/90">
            Obtenez un devis gratuit et sans engagement en quelques minutes.
            Notre équipe est à votre disposition pour répondre à toutes vos
            questions.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/devis">
              <Button
                size="xl"
                className="bg-blanc-casse text-rouge hover:bg-blanc-casse/90"
              >
                Demander un devis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="tel:+33123456789">
              <Button
                size="xl"
                variant="outline"
                className="border-blanc-casse text-blanc-casse hover:bg-blanc-casse hover:text-rouge"
              >
                <Phone className="mr-2 h-5 w-5" />
                01 23 45 67 89
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
