const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");

/* ================= PLACE ORDER ================= */
router.post("/place", auth, async (req, res) => {
  try {

    if (typeof req.body !== "object")
      return res.status(400).json({ msg: "Invalid request body" });

    const { address } = req.body;

    if (!address || address.trim() === "")
      return res.status(400).json({ msg: "Address required" });

    const cartItems = await Cart.find({ userId: req.userId });

    if (!cartItems.length)
      return res.status(400).json({ msg: "Cart is empty" });

    /* ----------- CHECK & REDUCE STOCK ----------- */
    for (const item of cartItems) {

      const product = await Product.findById(item.productId);

      if (!product)
        return res.status(400).json({ msg: `${item.name} not found` });

      if (product.stock < item.quantity)
        return res.status(400).json({ msg: `${item.name} out of stock` });

      product.stock -= item.quantity;
      await product.save();
    }

    /* ----------- CALCULATE TOTAL ----------- */
    let total = 0;
    cartItems.forEach(item => {
      total += item.price * item.quantity;
    });

    /* ----------- CREATE ORDER ----------- */
    const newOrder = new Order({
      userId: req.userId,
      items: cartItems.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total,
      address,
      status: "Pending",
      date: new Date()
    });

    await newOrder.save();

    /* ----------- CLEAR CART ----------- */
    await Cart.deleteMany({ userId: req.userId });

    res.json({ success: true, order: newOrder });

  } catch (err) {
    console.log("ORDER ERROR:", err.message);
    res.status(500).json({ msg: "Order failed" });
  }
});

/* ================= GET ORDERS ================= */
router.get("/", auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.userId }).sort({ date: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching orders" });
  }
});

module.exports = router;