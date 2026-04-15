const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const Product = require("../models/Product");

/* GET ALL PRODUCTS (ADMIN) */
router.get("/products", auth, admin, async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

/* UPDATE STOCK */
router.put("/stock/:id", auth, admin, async (req, res) => {
  const { stock } = req.body;

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { stock },
    { new: true }
  );

  res.json(product);
});

module.exports = router;