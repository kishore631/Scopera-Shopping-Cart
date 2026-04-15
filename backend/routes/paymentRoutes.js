import express from "express";
import { createOrder, verifyPayment } from "../controllers/paymentController.js";

const router = express.Router();

/* SEND KEY TO FRONTEND */
router.get("/get-key", (req, res) => {
  res.json({ key: process.env.RAZORPAY_KEY_ID });
});

/* CREATE ORDER */
router.post("/create-order", createOrder);

/* VERIFY PAYMENT */
router.post("/verify", verifyPayment);

export default router;