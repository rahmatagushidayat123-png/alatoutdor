import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { reviewSchema } from "../utils/validators.js";

export const listProductReviews = async (req: Request, res: Response) => {
  const reviews = await prisma.review.findMany({ where: { productId: String(req.params.productId) }, include: { user: { select: { name: true } } }, orderBy: { createdAt: "desc" } });
  return res.json(reviews);
};

export const createReview = async (req: Request, res: Response) => {
  const input = reviewSchema.parse(req.body);
  const order = await prisma.order.findFirst({ where: { id: String(req.params.orderId), userId: req.user!.userId, status: "RETURNED", items: { some: { productId: String(req.params.productId) } } } });
  if (!order) return res.status(400).json({ message: "Review hanya dapat dibuat setelah barang dikembalikan" });
  const review = await prisma.review.create({ data: { userId: req.user!.userId, productId: String(req.params.productId), orderId: order.id, rating: input.rating, comment: input.comment } });
  return res.status(201).json(review);
};
