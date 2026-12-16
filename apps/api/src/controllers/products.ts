import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { productSchema } from "../utils/validators.js";

const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const listProducts = async (_req: Request, res: Response) => res.json(await prisma.product.findMany({ where: { isActive: true }, include: { stock: true, price: true }, orderBy: { createdAt: "desc" } }));
export const getProduct = async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({ where: { id: String(req.params.id) }, include: { stock: true, price: true, reviews: true } });
  if (!product) return res.status(404).json({ message: "Produk tidak ditemukan" });
  return res.json(product);
};
export const createProduct = async (req: Request, res: Response) => {
  const input = productSchema.parse(req.body);
  const { daily, weekly, monthly, quantity, ...data } = input;
  const product = await prisma.product.create({ data: { ...data, slug: `${slugify(input.name)}-${Date.now()}`, stock: { create: { quantity, available: quantity } }, price: { create: { daily, weekly, monthly } } }, include: { stock: true, price: true } });
  return res.status(201).json(product);
};
export const updateProduct = async (req: Request, res: Response) => {
  const input = productSchema.partial().parse(req.body);
  const { daily, weekly, monthly, quantity, ...data } = input;
  const product = await prisma.product.update({ where: { id: String(req.params.id) }, data: { ...data, ...(quantity === undefined ? {} : { stock: { update: { quantity, available: quantity } } }), ...(daily === undefined && weekly === undefined && monthly === undefined ? {} : { price: { update: { daily, weekly, monthly } } }) }, include: { stock: true, price: true } });
  return res.json(product);
};
export const deleteProduct = async (req: Request, res: Response) => { await prisma.product.update({ where: { id: String(req.params.id) }, data: { isActive: false } }); return res.status(204).send(); };
