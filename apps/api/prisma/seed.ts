import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin123!", 12);
  await prisma.user.upsert({ where: { email: "admin@kulmitala.test" }, update: {}, create: { name: "Admin KULMITALA", email: "admin@kulmitala.test", passwordHash, role: "ADMIN" } });
  const products = [
    { name: "Tenda Dome 4P", category: "Tenda", description: "Tenda dome untuk empat orang.", daily: 75000, weekly: 400000, monthly: 1000000, quantity: 8 },
    { name: "Carrier 60L", category: "Carrier", description: "Carrier nyaman untuk pendakian panjang.", daily: 50000, weekly: 275000, monthly: 700000, quantity: 10 },
    { name: "Kompor Portable", category: "Peralatan Masak", description: "Kompor portable ringkas untuk camping.", daily: 30000, weekly: 160000, monthly: 400000, quantity: 12 },
  ];
  for (const item of products) {
    const slug = item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    await prisma.product.upsert({ where: { slug }, update: {}, create: { name: item.name, slug, category: item.category, description: item.description, stock: { create: { quantity: item.quantity, available: item.quantity } }, price: { create: { daily: item.daily, weekly: item.weekly, monthly: item.monthly } } } });
  }
}

main().finally(() => prisma.$disconnect());
