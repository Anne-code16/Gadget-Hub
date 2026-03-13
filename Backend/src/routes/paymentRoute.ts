// routes/paymentRoutes.ts
import { Router } from "express";
import { processPayment } from "../controllers/patmentControllers";

const router = Router();

// POST /api/payment
router.post("/", processPayment);

export default router;