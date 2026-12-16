import { Router } from "express";
import { login, profile, register } from "../controllers/auth.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/response.js";

const router = Router();
router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.get("/profile", requireAuth, asyncHandler(profile));
export default router;
