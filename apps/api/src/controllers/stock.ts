import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { stockSchema } from "../utils/validators.js";

export const listStocks = async (_req: Request, res: Response) => res.json(await prisma.stock.findMany({ include: { product: true }, orderBy: { updatedAt: "desc" } }));
export const updateStock = async (req: Request, res: Response) => {
  const { quantity } = stockSchema.parse(req.body);
  const stock = await prisma.stock.update({ where: { productId: String(req.params.productId) }, data: { quantity, available: quantity }, include: { product: true } });
  return res.json(stock);
};
