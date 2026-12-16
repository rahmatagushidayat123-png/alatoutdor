import { Router } from "express";
import { createReview, listProductReviews } from "../controllers/reviews.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/response.js";

const router = Router();
router.get("/product/:productId", asyncHandler(listProductReviews));
router.post("/product/:productId/order/:orderId", requireAuth, asyncHandler(createReview));
export default router;
