"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Marie L.",
    location: "Paris 15e",
    rating: 5,
    text: "Excellent travail pour la rénovation de ma salle de bain. Équipe professionnelle, ponctuelle et soignée. Je recommande vivement !",
    service: "Plomberie",
  },
  {
    name: "Jean-Pierre M.",
    location: "Boulogne",
    rating: 5,
    text: "Installation de ma borne de recharge réalisée rapidement et proprement. Très bon rapport qualité-prix.",
    service: "Électricité",
  },
  {
    name: "Sophie D.",
    location: "Paris 12e",
    rating: 5,
    text: "Montage de ma cuisine IKEA parfaitement réalisé. Artisan à l'écoute et de bon conseil. Merci !",
    service: "Cuisine",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <SectionHeader
          title="Avis Clients"
          subtitle="Ce que nos clients disent de nous"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <Quote className="h-8 w-8 text-bleu-clair" />
                  <p className="mt-4 text-bleu-700">{testimonial.text}</p>
                  <div className="mt-4 flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-rouge text-rouge"
                      />
                    ))}
                  </div>
                  <div className="mt-4 border-t border-bleu-100 pt-4">
                    <p className="font-semibold text-bleu-nuit">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-bleu-600">
                      {testimonial.location} - {testimonial.service}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
