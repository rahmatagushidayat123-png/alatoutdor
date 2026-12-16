import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/orders.js";
import priceRoutes from "./routes/price.js";
import productRoutes from "./routes/products.js";
import stockRoutes from "./routes/stock.js";
import reviewRoutes from "./routes/reviews.js";
import { errorHandler } from "./utils/response.js";

const app = express();
app.use(cors({ origin: (requestOrigin, callback) => {
  if (!requestOrigin || env.corsOrigins.includes(requestOrigin)) return callback(null, true);
  return callback(new Error("Origin tidak diizinkan oleh CORS"));
} }));
app.use(express.json({ limit: "2mb" }));
app.get("/health", (_req, res) => res.json({ status: "ok", service: "kulmitala-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/prices", priceRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);
app.use(errorHandler);

app.listen(env.port, () => console.log(`KULMITALA API berjalan di http://localhost:${env.port}`));
