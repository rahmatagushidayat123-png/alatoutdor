import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { orderSchema, paymentVerificationSchema, statusSchema } from "../utils/validators.js";

const rentalDays = (start: Date, end: Date) => Math.max(1, Math.ceil((end.getTime() - start.getTime()) / 86400000));
const rentalAmount = (days: number, daily: number, weekly: number, monthly: number) => {
  if (days >= 30) return Math.floor(days / 30) * monthly + Math.ceil((days % 30) / 7) * weekly;
  if (days >= 7) return Math.ceil(days / 7) * weekly;
  return days * daily;
};
const orderNumber = () => `KLM-${Date.now().toString(36).toUpperCase()}`;

export const listOrders = async (req: Request, res: Response) => {
  const where = req.user!.role === "ADMIN" ? {} : { userId: req.user!.userId };
  return res.json(await prisma.order.findMany({ where, include: { items: { include: { product: true } }, user: { select: { name: true, email: true } }, transaction: true }, orderBy: { createdAt: "desc" } }));
};
export const createOrder = async (req: Request, res: Response) => {
  const input = orderSchema.parse(req.body);
  if (input.endDate <= input.startDate) return res.status(400).json({ message: "Tanggal selesai harus setelah tanggal mulai" });
  const days = rentalDays(input.startDate, input.endDate);
  const products = await prisma.product.findMany({ where: { id: { in: input.items.map((item) => item.productId) }, isActive: true }, include: { stock: true, price: true } });
  if (products.length !== input.items.length) return res.status(400).json({ message: "Ada produk yang tidak tersedia" });
  const items = input.items.map((item) => {
    const product = products.find((candidate) => candidate.id === item.productId)!;
    if (!product.stock || product.stock.available < item.quantity) throw new Error(`Stok ${product.name} tidak mencukupi`);
    if (!product.price) throw new Error(`Harga ${product.name} belum tersedia`);
    const price = product.price.daily;
    return { productId: product.id, quantity: item.quantity, pricePerDay: price, subtotal: rentalAmount(days, product.price.daily, product.price.weekly, product.price.monthly) * item.quantity };
  });
  const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);
  const order = await prisma.$transaction(async (tx) => {
    const result = await tx.order.create({ data: { orderNumber: orderNumber(), userId: req.user!.userId, startDate: input.startDate, endDate: input.endDate, totalAmount, notes: input.notes, items: { create: items }, transaction: { create: { userId: req.user!.userId, amount: totalAmount, paymentMethod: input.paymentMethod } } }, include: { items: true, transaction: true } });
    for (const item of items) await tx.stock.update({ where: { productId: item.productId }, data: { available: { decrement: item.quantity } } });
    return result;
  });
  return res.status(201).json(order);
};
export const updateOrderStatus = async (req: Request, res: Response) => {
  const { status } = statusSchema.parse(req.body);
  const orderId = String(req.params.id);
  const current = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!current) return res.status(404).json({ message: "Pesanan tidak ditemukan" });
  if (current.status === status) return res.json(current);

  const releasesStock = ["CANCELLED", "RETURNED"].includes(status) && !["CANCELLED", "RETURNED"].includes(current.status);
  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.order.update({ where: { id: orderId }, data: { status }, include: { items: true } });
    if (releasesStock) {
      for (const item of current.items) {
        await tx.stock.update({ where: { productId: item.productId }, data: { available: { increment: item.quantity } } });
      }
    }
    return result;
  });
  return res.json(updated);
};
export const verifyPayment = async (req: Request, res: Response) => {
  const { status } = paymentVerificationSchema.parse(req.body);
  const order = await prisma.order.findUnique({ where: { id: String(req.params.id) }, include: { transaction: true } });
  if (!order || !order.transaction) return res.status(404).json({ message: "Pesanan atau transaksi tidak ditemukan" });
  const updated = await prisma.$transaction(async (tx) => {
    await tx.transaction.update({ where: { orderId: order.id }, data: { status, paidAt: status === "PAID" ? new Date() : null } });
    return tx.order.update({ where: { id: order.id }, data: { paymentStatus: status }, include: { transaction: true } });
  });
  return res.json(updated);
};

export const uploadPaymentProof = async (req: Request, res: Response) => {
  const paymentProofUrl = String(req.body.paymentProofUrl ?? "").trim();
  if (!paymentProofUrl) return res.status(400).json({ message: "paymentProofUrl wajib diisi" });
  const order = await prisma.order.updateMany({ where: { id: String(req.params.id), userId: req.user!.userId }, data: { paymentProofUrl, paymentStatus: "WAITING_VERIFICATION" } });
  if (!order.count) return res.status(404).json({ message: "Pesanan tidak ditemukan" });
  return res.json({ message: "Bukti pembayaran berhasil dikirim" });
};
