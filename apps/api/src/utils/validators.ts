import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
  address: z.string().optional(),
});

export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });
export const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(5),
  category: z.string().min(2),
  imageUrl: z.string().url().optional(),
  daily: z.coerce.number().int().nonnegative(),
  weekly: z.coerce.number().int().nonnegative(),
  monthly: z.coerce.number().int().nonnegative(),
  quantity: z.coerce.number().int().nonnegative(),
});
export const priceSchema = z.object({ daily: z.coerce.number().int().nonnegative(), weekly: z.coerce.number().int().nonnegative(), monthly: z.coerce.number().int().nonnegative() });
export const stockSchema = z.object({ quantity: z.coerce.number().int().nonnegative() });
export const orderSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  paymentMethod: z.string().min(2),
  notes: z.string().optional(),
  items: z.array(z.object({ productId: z.string().min(1), quantity: z.coerce.number().int().positive() })).min(1),
});
export const statusSchema = z.object({ status: z.enum(["PENDING", "CONFIRMED", "RENTED", "RETURNED", "CANCELLED"]) });
export const paymentVerificationSchema = z.object({ status: z.enum(["PAID", "REFUNDED", "UNPAID"]) });
export const reviewSchema = z.object({ rating: z.coerce.number().int().min(1).max(5), comment: z.string().max(1000).optional() });
