"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2 } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSuccess(true);
        reset();
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-xl bg-green-50 p-8 text-center">
        <h3 className="font-poppins text-xl font-semibold text-green-800">
          Message envoyé !
        </h3>
        <p className="mt-2 text-green-700">
          Nous vous répondrons dans les plus brefs délais.
        </p>
        <Button
          onClick={() => setSuccess(false)}
          variant="outline"
          className="mt-4"
        >
          Envoyer un autre message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-bleu-nuit">
            Nom *
          </label>
          <Input
            {...register("name")}
            placeholder="Votre nom"
            error={errors.name?.message}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-bleu-nuit">
            Email *
          </label>
          <Input
            {...register("email")}
            type="email"
            placeholder="votre@email.fr"
            error={errors.email?.message}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-bleu-nuit">
            Téléphone
          </label>
          <Input {...register("phone")} placeholder="06 12 34 56 78" />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-bleu-nuit">
            Sujet
          </label>
          <Input {...register("subject")} placeholder="Sujet de votre message" />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-bleu-nuit">
          Message *
        </label>
        <Textarea
          {...register("message")}
          placeholder="Décrivez votre projet ou votre demande..."
          rows={5}
          error={errors.message?.message}
        />
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Envoyer le message
          </>
        )}
      </Button>
    </form>
  );
}
