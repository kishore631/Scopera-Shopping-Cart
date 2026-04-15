const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { getProductById } = require("../controllers/productController");

/* FILTERABLE PRODUCTS API */
router.get("/", async (req, res) => {
  try {
    let { search, category, minPrice, maxPrice, sort } = req.query;

    let query = {};

    /* SEARCH */
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    /* CATEGORY */
    if (category) {
      query.category = category;
    }

    /* PRICE RANGE */
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    /* SORT */
    let sortOption = {};
    if (sort === "low") sortOption.price = 1;
    if (sort === "high") sortOption.price = -1;
    if (sort === "rating") sortOption.rating = -1;
    if (sort === "new") sortOption.updatedAt = -1;

    const products = await Product.find(query).sort(sortOption);

    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* SINGLE PRODUCT */
router.get("/:id", getProductById);

module.exports = router;