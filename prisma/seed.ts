import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const serviceCategories = [
  {
    name: "Forfaits déplacement",
    slug: "deplacement",
    icon: "TravelIcon",
    order: 1,
    services: [
      { name: "Déplacement pour devis (remboursé si accepté)", price: 80, unit: "forfait" },
      { name: "Devis en ligne (<150€)", price: 80, unit: "forfait" },
      { name: "Déplacement & dépannage plomberie/électricité", price: 250, unit: "forfait", nightRate: 30 },
    ],
  },
  {
    name: "Dépose & Évacuation",
    slug: "depose-evacuation",
    icon: "RemovalIcon",
    order: 2,
    services: [
      { name: "Carrelage / cloisons non porteuses", price: 50, unit: "m²" },
      { name: "Papier peint", price: 15, unit: "m²" },
      { name: "Ancienne cuisine", price: 20, unit: "élément" },
      { name: "Équipements sanitaires", price: 180, unit: "élément" },
    ],
  },
  {
    name: "Plomberie (création)",
    slug: "plomberie",
    icon: "PlombingIcon",
    order: 3,
    services: [
      { name: "Alimentation eau chaude/froide + évacuation (saillie)", price: 160, unit: "m" },
      { name: "Alimentation encastrée", price: 250, unit: "m" },
      { name: "Évacuation Ø80/100 saillie (fourniture comprise)", price: 250, unit: "m" },
    ],
  },
  {
    name: "Salle d'eau",
    slug: "salle-eau",
    icon: "BathroomIcon",
    order: 4,
    services: [
      { name: "Kit douchette hygiène (fourniture comprise)", price: 200, unit: "unité" },
      { name: "WC / sanibroyeur", price: 250, unit: "unité" },
      { name: "Robinetterie", price: 150, unit: "robinet" },
      { name: "Meuble SDB", price: 350, unit: "unité" },
      { name: "Colonne / élément haut", price: 150, unit: "unité" },
      { name: "Paroi douche", price: 150, unit: "paroi" },
      { name: "Remplacement baignoire", price: 250, unit: "unité" },
      { name: "Receveur douche", price: 250, unit: "unité" },
      { name: "Ballon eau chaude", price: 500, unit: "unité" },
      { name: "Lave-linge / lave-vaisselle", price: 150, unit: "unité" },
    ],
  },
  {
    name: "Cuisine",
    slug: "cuisine",
    icon: "KitchenIcon",
    order: 5,
    services: [
      { name: "Évier identique", price: 200, unit: "unité" },
      { name: "Évier différent", price: 350, unit: "unité" },
      { name: "Mélangeur", price: 150, unit: "unité" },
      { name: "Découpe plan de travail", price: 120, unit: "unité" },
      { name: "Four / micro-onde encastrable", price: 150, unit: "unité" },
      { name: "LV / frigo encastrable", price: 200, unit: "unité" },
      { name: "Plaque / hotte", price: 150, unit: "unité" },
      { name: "Pose élément sans montage", price: 110, unit: "élément" },
      { name: "Montage + pose", price: 130, unit: "élément" },
      { name: "Plan de travail / crédence", price: 120, unit: "m" },
    ],
  },
  {
    name: "Électricité",
    slug: "electricite",
    icon: "ElectricityIcon",
    order: 6,
    services: [
      { name: "Contrôle conformité NF C 15-100", price: 180, unit: "forfait" },
      { name: "Mise à la terre", price: 150, unit: "m" },
      { name: "Câbles encastrés", price: 180, unit: "m" },
      { name: "Câbles saillie", price: 130, unit: "m" },
      { name: "Prise / interrupteur", price: 30, unit: "unité" },
      { name: "Tableau électrique", price: 220, unit: "rangée" },
      { name: "Radiateur électrique", price: 200, unit: "unité" },
      { name: "Tableau communication", price: 200, unit: "unité" },
    ],
  },
  {
    name: "Maçonnerie",
    slug: "maconnerie",
    icon: "MasonryIcon",
    order: 7,
    services: [
      { name: "Carrelage", price: 70, unit: "m²" },
      { name: "Ragréage", price: 25, unit: "m²" },
      { name: "Cloison dure", price: 70, unit: "m²" },
      { name: "Cloison placo collé", price: 25, unit: "m²" },
      { name: "Cloison placo structure", price: 50, unit: "m²" },
    ],
  },
  {
    name: "Peinture",
    slug: "peinture",
    icon: "PaintIcon",
    order: 8,
    services: [
      { name: "Rebouchage", price: 30, unit: "m²" },
      { name: "Enduit", price: 50, unit: "m²" },
      { name: "Sous-couche", price: 10, unit: "m²" },
      { name: "Peinture", price: 10, unit: "m²" },
    ],
  },
];

const faqs = [
  {
    question: "Quels sont vos délais d'intervention ?",
    answer: "Nous intervenons généralement sous 24 à 48 heures pour les demandes urgentes. Pour les travaux planifiés, nous convenons ensemble d'une date qui vous convient.",
    category: "Général",
    order: 1,
  },
  {
    question: "Proposez-vous des devis gratuits ?",
    answer: "Oui, nos devis sont gratuits et sans engagement. Pour les interventions nécessitant un déplacement sur site, des frais de 80€ sont appliqués, remboursés si le devis est accepté.",
    category: "Devis",
    order: 2,
  },
  {
    question: "Intervenez-vous le week-end et jours fériés ?",
    answer: "Oui, nous intervenons le week-end et les jours fériés pour les urgences. Une majoration de 30% est appliquée sur ces créneaux.",
    category: "Intervention",
    order: 3,
  },
  {
    question: "Quelles garanties offrez-vous ?",
    answer: "Nous sommes couverts par une garantie décennale. Tous nos travaux sont garantis et nous assurons un service après-vente réactif en cas de problème.",
    category: "Garanties",
    order: 4,
  },
  {
    question: "Quelle est votre zone d'intervention ?",
    answer: "Nous intervenons à Paris et dans toute l'Île-de-France. Le déplacement est gratuit dans un rayon de 20km autour de Paris. Au-delà, un supplément de 0.50€/km est facturé.",
    category: "Zone",
    order: 5,
  },
  {
    question: "Comment se passe le paiement ?",
    answer: "Nous demandons un acompte de 30% à la signature du devis, puis le solde à la fin des travaux. Vous pouvez payer par carte bancaire, virement ou chèque.",
    category: "Paiement",
    order: 6,
  },
];

const galleryAlbums = [
  {
    name: "Rénovation Salle de Bain",
    slug: "renovation-salle-de-bain",
    description: "Nos réalisations en plomberie et aménagement de salles de bain",
    order: 1,
  },
  {
    name: "Installation Cuisine",
    slug: "installation-cuisine",
    description: "Montage et installation de cuisines équipées",
    order: 2,
  },
  {
    name: "Travaux Électriques",
    slug: "travaux-electriques",
    description: "Mise aux normes et installations électriques",
    order: 3,
  },
  {
    name: "Peinture & Décoration",
    slug: "peinture-decoration",
    description: "Travaux de peinture intérieure",
    order: 4,
  },
];

const blogCategories = [
  { name: "Plomberie", slug: "plomberie" },
  { name: "Électricité", slug: "electricite" },
  { name: "Rénovation", slug: "renovation" },
  { name: "Conseils", slug: "conseils" },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Create service categories and items
  for (const category of serviceCategories) {
    const createdCategory = await prisma.serviceCategory.upsert({
      where: { slug: category.slug },
      update: {},
      create: {
        name: category.name,
        slug: category.slug,
        icon: category.icon,
        order: category.order,
      },
    });

    for (const service of category.services) {
      await prisma.serviceItem.create({
        data: {
          categoryId: createdCategory.id,
          name: service.name,
          price: service.price,
          unit: service.unit,
          nightRate: service.nightRate,
        },
      });
    }
  }
  console.log("✅ Service categories and items created");

  // Create FAQs
  for (const faq of faqs) {
    await prisma.fAQ.create({
      data: faq,
    });
  }
  console.log("✅ FAQs created");

  // Create gallery albums
  for (const album of galleryAlbums) {
    await prisma.galleryAlbum.upsert({
      where: { slug: album.slug },
      update: {},
      create: album,
    });
  }
  console.log("✅ Gallery albums created");

  // Create blog categories
  for (const category of blogCategories) {
    await prisma.blogCategory.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }
  console.log("✅ Blog categories created");

  console.log("🎉 Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
