# DrimTech Services

Site professionnel pour une entreprise de services (plomberie, électricité, rénovation).

## Stack technique

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS + shadcn/ui
- **Database**: PostgreSQL avec Prisma ORM
- **Auth**: Supabase Auth
- **Paiements**: Stripe
- **Validation**: Zod + React Hook Form
- **Animations**: Framer Motion

## Fonctionnalités

- Landing page premium
- Système de devis en ligne avec calcul automatique
- Espace client (suivi devis, paiements, réclamations)
- Espace administrateur (gestion complète)
- Galerie photos par albums
- Blog avec SEO (schema.org)
- FAQ avec rich snippets
- Paiements Stripe (acompte + final)
- Authentication email/password

## Installation

```bash
# Installation des dépendances
npm install

# Configuration des variables d'environnement
cp .env.example .env

# Génération du client Prisma
npm run db:generate

# Migration de la base de données
npm run db:push

# Seed des données (tarifs, FAQ, etc.)
npm run db:seed

# Lancement en développement
npm run dev
```

## Variables d'environnement

Voir `.env.example` pour la liste complète.

## Structure du projet

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── api/               # API Routes
│   ├── admin/             # Dashboard admin
│   ├── auth/              # Pages authentification
│   ├── blog/              # Blog pages
│   ├── devis/             # Création de devis
│   ├── espace-client/     # Dashboard client
│   ├── faq/               # FAQ
│   ├── galerie/           # Galerie photos
│   ├── tarifs/            # Page tarifs
│   └── page.tsx           # Landing page
├── components/            # Composants React
│   ├── forms/             # Formulaires
│   ├── gallery/           # Galerie
│   ├── layout/            # Header, Footer
│   ├── pricing/           # Tarifs
│   ├── quote/             # Devis
│   ├── sections/          # Sections landing
│   └── ui/                # Composants UI (shadcn)
└── lib/                   # Utilitaires
    ├── db.ts              # Client Prisma
    ├── stripe.ts          # Client Stripe
    ├── supabase/          # Clients Supabase
    ├── utils.ts           # Fonctions utilitaires
    └── validations.ts     # Schémas Zod
```

## Design System

- **Rouge**: #E63946 (accent)
- **Blanc cassé**: #F1FAEE (background)
- **Bleu clair**: #A8DADC (secondary)
- **Bleu**: #457B9D (primary)
- **Bleu nuit**: #1D3557 (dark)

Typographies:
- Titres: Poppins
- Texte: Inter

## Déploiement

Le site est configuré pour Netlify. Il suffit de connecter le repository et configurer les variables d'environnement.
