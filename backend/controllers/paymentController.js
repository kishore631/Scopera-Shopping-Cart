import Razorpay from "razorpay";
import crypto from "crypto";

/* 🔐 create instance ONLY when needed */
const getRazorpayInstance = () => {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

/* ================= CREATE ORDER ================= */
export const createOrder = async (req, res) => {
  try {
    const razorpay = getRazorpayInstance();

    const { amount } = req.body;

    const options = {
      amount: amount * 100, // rupees → paise
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);

    console.log("Razorpay Order Created:", order.id);

    res.json(order);
  } catch (err) {
    console.log("Create Order Error:", err);
    res.status(500).json({ error: "Failed to create order" });
  }
};

/* ================= VERIFY PAYMENT ================= */
export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === razorpay_signature) {
      console.log("Payment VERIFIED");
      return res.json({ success: true });
    }

    console.log("Signature mismatch ❌");
    res.status(400).json({ success: false });
  } catch (err) {
    console.log("VERIFY ERROR:", err);
    res.status(500).json({ success: false });
  }
};