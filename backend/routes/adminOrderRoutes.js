import express from "express";
import Order from "../models/Order.js";
import auth from "../middleware/authMiddleware.js";
import admin from "../middleware/adminMiddleware.js";

const router = express.Router();

/* ================= GET ALL ORDERS ================= */
router.get("/", auth, admin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "firstName lastName email")
      .sort({ date: -1 });

    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: err.message });
  }
});

/* ================= UPDATE ORDER STATUS ================= */
router.put("/status/:id", auth, admin, async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: "Status update failed" });
  }
});

/* ================= DELETE ORDER (Optional) ================= */
router.delete("/delete/:id", auth, admin, async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ msg: "Order deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Delete failed" });
  }
});

export default router;