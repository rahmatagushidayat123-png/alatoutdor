import type { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { signToken } from "../utils/jwt.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import { loginSchema, registerSchema } from "../utils/validators.js";

const publicUser = (user: { id: string; name: string; email: string; phone: string | null; address: string | null; role: string }) => ({ id: user.id, name: user.name, email: user.email, phone: user.phone, address: user.address, role: user.role });

export const register = async (req: Request, res: Response) => {
  const input = registerSchema.parse(req.body);
  const exists = await prisma.user.findUnique({ where: { email: input.email } });
  if (exists) return res.status(409).json({ message: "Email sudah terdaftar" });
  const { password, ...profile } = input;
  const user = await prisma.user.create({ data: { ...profile, passwordHash: await hashPassword(password) } });
  return res.status(201).json({ user: publicUser(user), token: signToken({ userId: user.id, role: user.role }) });
};

export const login = async (req: Request, res: Response) => {
  const input = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user || !(await comparePassword(input.password, user.passwordHash))) return res.status(401).json({ message: "Email atau password salah" });
  return res.json({ user: publicUser(user), token: signToken({ userId: user.id, role: user.role }) });
};

export const profile = async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.userId } });
  if (!user) return res.status(404).json({ message: "Pengguna tidak ditemukan" });
  return res.json({ user: publicUser(user) });
};
