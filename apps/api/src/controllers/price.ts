import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { priceSchema } from "../utils/validators.js";

export const listPrices = async (_req: Request, res: Response) => res.json(await prisma.price.findMany({ include: { product: true } }));
export const updatePrice = async (req: Request, res: Response) => {
  const input = priceSchema.parse(req.body);
  const price = await prisma.price.update({ where: { productId: String(req.params.productId) }, data: input, include: { product: true } });
  return res.json(price);
};
