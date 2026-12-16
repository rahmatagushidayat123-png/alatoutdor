import { Router } from "express";
import { createOrder, listOrders, updateOrderStatus, uploadPaymentProof, verifyPayment } from "../controllers/orders.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/admin.js";
import { asyncHandler } from "../utils/response.js";

const router = Router();
router.use(requireAuth);
router.get("/", asyncHandler(listOrders));
router.post("/", asyncHandler(createOrder));
router.patch("/:id/status", requireAdmin, asyncHandler(updateOrderStatus));
router.patch("/:id/payment", requireAdmin, asyncHandler(verifyPayment));
router.post("/:id/payment-proof", asyncHandler(uploadPaymentProof));
export default router;
