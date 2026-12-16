import { Router } from "express";
import { listStocks, updateStock } from "../controllers/stock.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/admin.js";
import { asyncHandler } from "../utils/response.js";

const router = Router();
router.get("/", requireAuth, requireAdmin, asyncHandler(listStocks));
router.put("/:productId", requireAuth, requireAdmin, asyncHandler(updateStock));
export default router;
