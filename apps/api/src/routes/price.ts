import { Router } from "express";
import { listPrices, updatePrice } from "../controllers/price.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/admin.js";
import { asyncHandler } from "../utils/response.js";

const router = Router();
router.get("/", asyncHandler(listPrices));
router.put("/:productId", requireAuth, requireAdmin, asyncHandler(updatePrice));
export default router;
