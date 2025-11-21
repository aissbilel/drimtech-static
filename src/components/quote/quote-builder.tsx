"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, Trash2, Calculator, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";

const serviceCategories = [
  {
    name: "Déplacement",
    services: [
      { id: "dep-1", name: "Déplacement pour devis", price: 80, unit: "forfait" },
      { id: "dep-2", name: "Dépannage plomberie/électricité", price: 250, unit: "forfait" },
    ],
  },
  {
    name: "Salle d'eau",
    services: [
      { id: "sdb-1", name: "WC / sanibroyeur", price: 250, unit: "unité" },
      { id: "sdb-2", name: "Robinetterie", price: 150, unit: "unité" },
      { id: "sdb-3", name: "Meuble SDB", price: 350, unit: "unité" },
      { id: "sdb-4", name: "Receveur douche", price: 250, unit: "unité" },
      { id: "sdb-5", name: "Ballon eau chaude", price: 500, unit: "unité" },
    ],
  },
  {
    name: "Cuisine",
    services: [
      { id: "cui-1", name: "Évier identique", price: 200, unit: "unité" },
      { id: "cui-2", name: "Évier différent", price: 350, unit: "unité" },
      { id: "cui-3", name: "Four encastrable", price: 150, unit: "unité" },
      { id: "cui-4", name: "Montage + pose élément", price: 130, unit: "élément" },
    ],
  },
  {
    name: "Électricité",
    services: [
      { id: "elec-1", name: "Prise / interrupteur", price: 30, unit: "unité" },
      { id: "elec-2", name: "Tableau électrique", price: 220, unit: "rangée" },
      { id: "elec-3", name: "Radiateur électrique", price: 200, unit: "unité" },
    ],
  },
  {
    name: "Peinture",
    services: [
      { id: "pein-1", name: "Rebouchage", price: 30, unit: "m²" },
      { id: "pein-2", name: "Enduit", price: 50, unit: "m²" },
      { id: "pein-3", name: "Peinture", price: 10, unit: "m²" },
    ],
  },
];

interface QuoteItem {
  id: string;
  serviceId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  unit: string;
  isNightRate: boolean;
}

interface QuoteBuilderProps {
  userId: string;
}

export function QuoteBuilder({ userId }: QuoteBuilderProps) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [isNightRate, setIsNightRate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addItem = (service: { id: string; name: string; price: number; unit: string }) => {
    const existing = items.find((i) => i.serviceId === service.id);
    if (existing) {
      setItems(
        items.map((i) =>
          i.serviceId === service.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      setItems([
        ...items,
        {
          id: crypto.randomUUID(),
          serviceId: service.id,
          name: service.name,
          quantity: 1,
          unitPrice: service.price,
          unit: service.unit,
          isNightRate: false,
        },
      ]);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
    } else {
      setItems(items.map((i) => (i.id === id ? { ...i, quantity } : i)));
    }
  };

  const removeItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const nightSurcharge = isNightRate ? subtotal * 0.3 : 0;
  const total = subtotal + nightSurcharge;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/quote/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          items: items.map((i) => ({
            serviceId: i.serviceId,
            name: i.name,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            unit: i.unit,
            isNightRate,
          })),
          distanceAddress: address,
          clientNotes: notes,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        window.location.href = `/espace-client/devis/${data.id}`;
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Service Selection */}
      <div className="lg:col-span-2 space-y-6">
        {serviceCategories.map((category) => (
          <Card key={category.name}>
            <CardHeader>
              <CardTitle>{category.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {category.services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => addItem(service)}
                    className="flex items-center justify-between rounded-lg border border-bleu-100 p-3 text-left transition-colors hover:border-bleu hover:bg-bleu-50/50"
                  >
                    <div>
                      <p className="font-medium text-bleu-nuit">{service.name}</p>
                      <p className="text-sm text-bleu-600">
                        {formatPrice(service.price)}/{service.unit}
                      </p>
                    </div>
                    <Plus className="h-5 w-5 text-bleu" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Informations complémentaires</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-bleu-nuit">
                Adresse du chantier
              </label>
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Ex: 12 rue de Paris, 75001 Paris"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-bleu-nuit">
                Notes / Détails du projet
              </label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Décrivez votre projet, contraintes particulières..."
                rows={4}
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="nightRate"
                checked={isNightRate}
                onChange={(e) => setIsNightRate(e.target.checked)}
                className="h-4 w-4 rounded border-bleu-300"
              />
              <label htmlFor="nightRate" className="text-sm text-bleu-700">
                Intervention nuit / week-end / jour férié (+30%)
              </label>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quote Summary */}
      <div className="lg:col-span-1">
        <div className="sticky top-24">
          <Card>
            <CardHeader className="bg-bleu-nuit text-blanc-casse rounded-t-xl">
              <CardTitle className="flex items-center gap-2 text-blanc-casse">
                <Calculator className="h-5 w-5" />
                Récapitulatif
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {items.length === 0 ? (
                <p className="py-8 text-center text-bleu-600">
                  Sélectionnez des prestations
                </p>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between border-b border-bleu-100 pb-3"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium text-bleu-nuit">
                          {item.name}
                        </p>
                        <p className="text-xs text-bleu-600">
                          {formatPrice(item.unitPrice)}/{item.unit}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="rounded p-1 hover:bg-bleu-100"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="rounded p-1 hover:bg-bleu-100"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-2 rounded p-1 text-rouge hover:bg-rouge-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}

                  <div className="space-y-2 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-bleu-600">Sous-total</span>
                      <span className="font-medium">{formatPrice(subtotal)}</span>
                    </div>
                    {isNightRate && (
                      <div className="flex justify-between text-sm">
                        <span className="text-bleu-600">
                          Majoration nuit/WE (+30%)
                        </span>
                        <span className="font-medium text-rouge">
                          +{formatPrice(nightSurcharge)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-bleu-100 pt-3">
                      <span className="font-semibold text-bleu-nuit">Total</span>
                      <span className="font-poppins text-xl font-bold text-rouge">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting || items.length === 0}
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {isSubmitting ? "Envoi..." : "Soumettre le devis"}
                  </Button>

                  <p className="text-center text-xs text-bleu-600">
                    Un conseiller vous contactera sous 24h
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
