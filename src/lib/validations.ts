import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

export const quoteItemSchema = z.object({
  serviceId: z.string().optional(),
  name: z.string().min(1, "Nom requis"),
  description: z.string().optional(),
  quantity: z.number().min(0.1, "Quantité minimale 0.1"),
  unitPrice: z.number().min(0, "Prix invalide"),
  unit: z.string().default("unité"),
  isNightRate: z.boolean().default(false),
});

export const quoteSchema = z.object({
  addressId: z.string().optional(),
  distanceAddress: z.string().optional(),
  clientNotes: z.string().optional(),
  items: z.array(quoteItemSchema).min(1, "Au moins une prestation requise"),
});

export const addressSchema = z.object({
  street: z.string().min(5, "Adresse requise"),
  city: z.string().min(2, "Ville requise"),
  postalCode: z.string().regex(/^\d{5}$/, "Code postal invalide"),
  country: z.string().default("France"),
});

export const loginSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  phone: z.string().optional(),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

export const blogPostSchema = z.object({
  title: z.string().min(5, "Titre trop court"),
  slug: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.string().min(100, "Contenu trop court"),
  categoryId: z.string().optional(),
  coverImage: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDesc: z.string().optional(),
  published: z.boolean().default(false),
});

export const complaintSchema = z.object({
  quoteId: z.string().optional(),
  subject: z.string().min(5, "Sujet requis"),
  message: z.string().min(20, "Message trop court"),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
export type QuoteItemInput = z.infer<typeof quoteItemSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type BlogPostInput = z.infer<typeof blogPostSchema>;
export type ComplaintInput = z.infer<typeof complaintSchema>;
