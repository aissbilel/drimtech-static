"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  PlombingIcon,
  ElectricityIcon,
  ClimIcon,
  ChargerIcon,
  PaintIcon,
  KitchenIcon,
} from "@/components/icons";

const services = [
  {
    icon: PlombingIcon,
    title: "Plomberie",
    description:
      "Installation, réparation et dépannage de tous vos équipements sanitaires. Fuite, débouchage, chauffe-eau.",
    href: "/services/plomberie",
    color: "bg-bleu",
  },
  {
    icon: ElectricityIcon,
    title: "Électricité",
    description:
      "Mise aux normes, installation de tableaux électriques, prises, interrupteurs et dépannage.",
    href: "/services/electricite",
    color: "bg-rouge",
  },
  {
    icon: ClimIcon,
    title: "Climatisation",
    description:
      "Installation et entretien de climatisation réversible pour votre confort été comme hiver.",
    href: "/services/climatisation",
    color: "bg-bleu-clair",
  },
  {
    icon: ChargerIcon,
    title: "Borne de recharge",
    description:
      "Installation de bornes de recharge pour véhicules électriques à domicile ou en entreprise.",
    href: "/services/borne-recharge",
    color: "bg-bleu-nuit",
  },
  {
    icon: PaintIcon,
    title: "Peinture",
    description:
      "Travaux de peinture intérieure et extérieure, rebouchage, enduit et finitions soignées.",
    href: "/services/peinture",
    color: "bg-rouge",
  },
  {
    icon: KitchenIcon,
    title: "Montage cuisine",
    description:
      "Installation complète de cuisines équipées, électroménager encastrable et plans de travail.",
    href: "/services/cuisine",
    color: "bg-bleu",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        <SectionHeader
          title="Nos Services"
          subtitle="Des solutions complètes pour tous vos travaux"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={service.href}>
                <Card className="group h-full cursor-pointer hover-lift">
                  <CardContent className="p-6">
                    <div
                      className={`mb-4 inline-flex rounded-lg ${service.color} p-3`}
                    >
                      <service.icon className="h-6 w-6 text-blanc-casse" />
                    </div>
                    <h3 className="font-poppins text-xl font-semibold text-bleu-nuit">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-bleu-600">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center text-sm font-medium text-rouge group-hover:text-rouge-600">
                      En savoir plus
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
