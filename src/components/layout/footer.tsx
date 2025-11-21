import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { LogoIcon } from "@/components/icons";

const footerLinks = {
  services: [
    { name: "Plomberie", href: "/services/plomberie" },
    { name: "Électricité", href: "/services/electricite" },
    { name: "Climatisation", href: "/services/climatisation" },
    { name: "Borne de recharge", href: "/services/borne-recharge" },
    { name: "Peinture", href: "/services/peinture" },
    { name: "Cuisine", href: "/services/cuisine" },
  ],
  company: [
    { name: "À propos", href: "/a-propos" },
    { name: "Galerie", href: "/galerie" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Mentions légales", href: "/mentions-legales" },
    { name: "Politique de confidentialité", href: "/confidentialite" },
    { name: "CGV", href: "/cgv" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-bleu-100 bg-bleu-nuit text-blanc-casse">
      <div className="container-custom py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <LogoIcon className="h-10 w-10" />
              <span className="font-poppins text-xl font-bold">DrimTech</span>
            </Link>
            <p className="mt-4 text-sm text-bleu-clair">
              Expert en plomberie, électricité, climatisation et rénovation à
              Paris et Île-de-France.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="tel:+33123456789"
                className="flex items-center gap-2 text-sm hover:text-bleu-clair"
              >
                <Phone className="h-4 w-4" />
                01 23 45 67 89
              </a>
              <a
                href="mailto:contact@drimtech.fr"
                className="flex items-center gap-2 text-sm hover:text-bleu-clair"
              >
                <Mail className="h-4 w-4" />
                contact@drimtech.fr
              </a>
              <p className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                Paris, Île-de-France
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-poppins text-lg font-semibold">Nos Services</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-bleu-clair hover:text-blanc-casse"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-poppins text-lg font-semibold">L&apos;entreprise</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-bleu-clair hover:text-blanc-casse"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-poppins text-lg font-semibold">Informations</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-bleu-clair hover:text-blanc-casse"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-bleu-800 pt-8 text-center text-sm text-bleu-clair">
          <p>
            © {new Date().getFullYear()} DrimTech Services. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
