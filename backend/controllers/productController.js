const Product = require("../models/Product");
const mongoose = require("mongoose");

/* GET ALL PRODUCTS */
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

/* GET SINGLE PRODUCT (SAFE) */
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    // 🔥 IMPORTANT FIX — prevent crash
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ msg: "Product not found" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json(product);

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
