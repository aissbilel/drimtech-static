import { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez DrimTech Services pour vos travaux de plomberie, électricité et rénovation à Paris.",
};

const contactInfo = [
  {
    icon: Phone,
    title: "Téléphone",
    content: "01 23 45 67 89",
    href: "tel:+33123456789",
  },
  {
    icon: Mail,
    title: "Email",
    content: "contact@drimtech.fr",
    href: "mailto:contact@drimtech.fr",
  },
  {
    icon: MapPin,
    title: "Zone d'intervention",
    content: "Paris et Île-de-France",
  },
  {
    icon: Clock,
    title: "Horaires",
    content: "Lun-Sam: 8h-19h",
  },
];

export default function ContactPage() {
  return (
    <div className="section-padding bg-blanc-casse">
      <div className="container-custom">
        <SectionHeader
          title="Contactez-nous"
          subtitle="Une question ? Un projet ? Nous sommes à votre écoute"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div>
            <h3 className="font-poppins text-2xl font-semibold text-bleu-nuit">
              Nos coordonnées
            </h3>
            <p className="mt-4 text-bleu-700">
              N&apos;hésitez pas à nous contacter pour toute demande
              d&apos;information ou pour obtenir un devis gratuit.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {contactInfo.map((item, index) => (
                <Card key={index}>
                  <CardContent className="flex items-start gap-4 p-4">
                    <div className="rounded-lg bg-bleu-nuit p-3">
                      <item.icon className="h-5 w-5 text-blanc-casse" />
                    </div>
                    <div>
                      <p className="font-semibold text-bleu-nuit">{item.title}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-bleu-600 hover:text-bleu-nuit"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-bleu-600">{item.content}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-8 aspect-video overflow-hidden rounded-xl bg-bleu-100">
              <div className="flex h-full items-center justify-center">
                <p className="text-bleu-600">Carte Google Maps</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-6 font-poppins text-xl font-semibold text-bleu-nuit">
                  Envoyez-nous un message
                </h3>
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
