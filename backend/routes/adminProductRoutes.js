import express from "express";
import upload from "../middleware/upload.js";
import Product from "../models/Product.js";
import auth from "../middleware/authMiddleware.js";
import admin from "../middleware/adminMiddleware.js";

const router = express.Router();

/* GET PRODUCTS */
router.get("/products", auth, admin, async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch {
    res.status(500).json({ msg: "Failed to load products" });
  }
});

/* ADD PRODUCT */
router.post("/add", auth, admin, upload.single("image"), async (req, res) => {
  try {
    const { name, price, stock, category, rating } = req.body;

    const product = await Product.create({
      name,
      price,
      stock,
      category,
      rating,
      image: req.file ? "/uploads/" + req.file.filename : ""
    });

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: "Add product failed" });
  }
});

/* UPDATE STOCK */
router.put("/stock/:id", auth, admin, async (req, res) => {
  try {
    const { stock } = req.body;

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { stock },
      { new: true }
    );

    res.json(updated);
  } catch {
    res.status(500).json({ msg: "Stock update failed" });
  }
});

/* DELETE PRODUCT */
router.delete("/delete/:id", auth, admin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Product deleted" });
  } catch {
    res.status(500).json({ msg: "Delete failed" });
  }
});

export default router;

/* UPDATE FULL PRODUCT */
router.put("/update/:id", auth, admin, upload.single("image"), async (req, res) => {
  try {

    const { name, price, stock, category, rating } = req.body;

    const updateData = {
      name,
      price,
      stock,
      category,
      rating
    };

    if (req.file) {
      updateData.image = "/uploads/" + req.file.filename;
    }

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ msg: "Update failed" });
  }
});