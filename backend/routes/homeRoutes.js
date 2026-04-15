import express from "express";
import Banner from "../models/Banner.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {

    const banners = await Banner.find();
    const categories = await Category.find();

    const featured = await Product.find().sort({ rating: -1 }).limit(10);
    const trending = await Product.find().sort({ createdAt: -1 }).limit(10);
    const budget = await Product.find({ price: { $lt: 5000 } }).limit(10);
    const premium = await Product.find({ price: { $gt: 50000 } }).limit(10);

    res.json({
      banners,
      categories,
      sections: {
        featured,
        trending,
        budget,
        premium
      }
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: err.message });
  }
});

export default router;