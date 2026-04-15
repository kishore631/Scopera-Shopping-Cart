const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const auth = require("../middleware/authMiddleware");
const Product = require("../models/Product");

/* GET USER CART */
router.get("/", auth, async (req, res) => {
  try {
    const items = await Cart.find({ userId: req.userId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/* ADD ITEM */
router.post("/add", auth, async (req, res) => {
  try {

    const { productId } = req.body;

    const product = await Product.findById(productId);

    if (!product)
      return res.status(404).json({ msg: "Product not found" });

    if (product.stock <= 0)
      return res.status(400).json({ msg: "Out of stock" });

    let item = await Cart.findOne({
      userId: req.userId,
      productId: productId
    });

    if (item) {
      if (item.quantity + 1 > product.stock)
        return res.status(400).json({ msg: "Only limited stock available" });

      item.quantity += 1;
      await item.save();

    } else {

      item = await Cart.create({
        userId: req.userId,
        productId,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    res.json(item);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});
/* CLEAR CART — MUST BE FIRST */
router.delete("/clear", auth, async (req, res) => {
  try {
    await Cart.deleteMany({ userId: req.userId });
    res.json({ msg: "Cart cleared" });
  } catch {
    res.status(500).json({ msg: "Error clearing cart" });
  }
});

/* DELETE SINGLE ITEM */
router.delete("/:id", auth, async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ msg: "Item removed" });
  } catch {
    res.status(500).json({ msg: "Error removing item" });
  }
});

module.exports = router;
