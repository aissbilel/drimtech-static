"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TravelIcon,
  RemovalIcon,
  PlombingIcon,
  BathroomIcon,
  KitchenIcon,
  ElectricityIcon,
  MasonryIcon,
  PaintIcon,
} from "@/components/icons";

const categories = [
  {
    id: "deplacement",
    name: "Déplacement",
    icon: TravelIcon,
    items: [
      { name: "Déplacement pour devis (remboursé si accepté)", price: 80, unit: "forfait" },
      { name: "Devis en ligne (<150€)", price: 80, unit: "forfait" },
      { name: "Déplacement & dépannage plomberie/électricité", price: 250, unit: "forfait", note: "+30% nuit/WE/fériés" },
    ],
  },
  {
    id: "depose",
    name: "Dépose & Évacuation",
    icon: RemovalIcon,
    items: [
      { name: "Carrelage / cloisons non porteuses", price: 50, unit: "m²" },
      { name: "Papier peint", price: 15, unit: "m²" },
      { name: "Ancienne cuisine", price: 20, unit: "élément" },
      { name: "Équipements sanitaires", price: 180, unit: "élément" },
    ],
  },
  {
    id: "plomberie",
    name: "Plomberie (création)",
    icon: PlombingIcon,
    items: [
      { name: "Alimentation eau chaude/froide + évacuation (saillie)", price: 160, unit: "m" },
      { name: "Alimentation encastrée", price: 250, unit: "m" },
      { name: "Évacuation Ø80/100 saillie (fourniture comprise)", price: 250, unit: "m" },
    ],
  },
  {
    id: "salle-eau",
    name: "Salle d'eau",
    icon: BathroomIcon,
    items: [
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
    id: "cuisine",
    name: "Cuisine",
    icon: KitchenIcon,
    items: [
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
    id: "electricite",
    name: "Électricité",
    icon: ElectricityIcon,
    items: [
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
    id: "maconnerie",
    name: "Maçonnerie",
    icon: MasonryIcon,
    items: [
      { name: "Carrelage", price: 70, unit: "m²" },
      { name: "Ragréage", price: 25, unit: "m²" },
      { name: "Cloison dure", price: 70, unit: "m²" },
      { name: "Cloison placo collé", price: 25, unit: "m²" },
      { name: "Cloison placo structure", price: 50, unit: "m²" },
    ],
  },
  {
    id: "peinture",
    name: "Peinture",
    icon: PaintIcon,
    items: [
      { name: "Rebouchage", price: 30, unit: "m²" },
      { name: "Enduit", price: 50, unit: "m²" },
      { name: "Sous-couche", price: 10, unit: "m²" },
      { name: "Peinture", price: 10, unit: "m²" },
    ],
  },
];

export function PricingTabs() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);

  const currentCategory = categories.find((c) => c.id === activeCategory);

  return (
    <div>
      {/* Category tabs */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === category.id
                ? "bg-bleu-nuit text-blanc-casse"
                : "bg-white text-bleu-700 hover:bg-bleu-50"
            }`}
          >
            <category.icon className="h-4 w-4" />
            {category.name}
          </button>
        ))}
      </div>

      {/* Pricing table */}
      {currentCategory && (
        <motion.div
          key={currentCategory.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <CardHeader className="bg-bleu-nuit text-blanc-casse rounded-t-xl">
              <CardTitle className="flex items-center gap-3 text-blanc-casse">
                <currentCategory.icon className="h-6 w-6" />
                {currentCategory.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-bleu-100">
                {currentCategory.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 hover:bg-bleu-50/50"
                  >
                    <div>
                      <p className="font-medium text-bleu-nuit">{item.name}</p>
                      {item.note && (
                        <p className="text-xs text-rouge">{item.note}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-poppins text-lg font-semibold text-rouge">
                        {formatPrice(item.price)}
                      </p>
                      <p className="text-xs text-bleu-600">/{item.unit}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
