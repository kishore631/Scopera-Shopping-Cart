import express from "express";
import {
  createCoupon,
  getCoupons,
  deleteCoupon,
  toggleCouponStatus,
  applyCoupon,
} from "../controllers/couponController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

/* ADMIN */
router.post("/admin/coupons", authMiddleware, adminMiddleware, createCoupon);
router.get("/admin/coupons", authMiddleware, adminMiddleware, getCoupons);
router.delete("/admin/coupons/:id", authMiddleware, adminMiddleware, deleteCoupon);
router.put("/admin/coupons/toggle/:id", authMiddleware, adminMiddleware, toggleCouponStatus);

/* USER */
router.post("/coupons/apply", authMiddleware, applyCoupon);

export default router;