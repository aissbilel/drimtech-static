"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoIcon } from "@/components/icons";

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Nos Tarifs", href: "/tarifs" },
  { name: "Galerie", href: "/galerie" },
  { name: "Blog", href: "/blog" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-bleu-100 bg-white/95 backdrop-blur-md">
      <nav className="container-custom flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <LogoIcon className="h-10 w-10" />
          <span className="font-poppins text-xl font-bold text-bleu-nuit">
            DrimTech
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-bleu-700 transition-colors hover:text-bleu-nuit"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+33123456789"
            className="flex items-center gap-2 text-sm font-medium text-bleu-nuit"
          >
            <Phone className="h-4 w-4" />
            01 23 45 67 89
          </a>
          <Link href="/auth/login">
            <Button variant="outline" size="sm">
              <User className="mr-2 h-4 w-4" />
              Connexion
            </Button>
          </Link>
          <Link href="/devis">
            <Button variant="primary" size="sm">
              Demander un devis
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-bleu-nuit" />
          ) : (
            <Menu className="h-6 w-6 text-bleu-nuit" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-bleu-100 bg-white lg:hidden"
          >
            <div className="container-custom space-y-4 py-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-bleu-700 hover:text-bleu-nuit"
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                <Link href="/auth/login" className="w-full">
                  <Button variant="outline" className="w-full">
                    <User className="mr-2 h-4 w-4" />
                    Connexion
                  </Button>
                </Link>
                <Link href="/devis" className="w-full">
                  <Button variant="primary" className="w-full">
                    Demander un devis
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
