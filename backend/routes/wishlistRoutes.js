const express = require("express");
const router = express.Router();
const Wishlist = require("../models/Wishlist");
const auth = require("../middleware/authMiddleware");

/* GET USER WISHLIST */
router.get("/", auth, async (req, res) => {
  const items = await Wishlist.find({ userId: req.userId });
  res.json(items);
});

/* TOGGLE WISHLIST */
router.post("/toggle", auth, async (req, res) => {

  const { productId, name, price, image } = req.body;

  const existing = await Wishlist.findOne({
    userId: req.userId,
    productId
  });

  if (existing) {
    await existing.deleteOne();
    return res.json({ removed: true });
  }

  await Wishlist.create({
    userId: req.userId,
    productId,
    name,
    price,
    image
  });

  res.json({ added: true });
});

module.exports = router;