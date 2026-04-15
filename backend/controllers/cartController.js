const Cart = require("../models/Cart");

/* ADD TO CART */
exports.addToCart = async (req, res) => {
  try {
    const { productId, name, price, image, quantity } = req.body;

    const existing = await Cart.findOne({
      userId: req.userId,
      productId
    });

    if (existing) {
      existing.quantity += 1;
      await existing.save();
      return res.json(existing);
    }

    const item = await Cart.create({
      userId: req.userId,
      productId,
      name,
      price,
      image,
      quantity
    });

    res.json(item);

  } catch (err) {
    console.log("ADD CART ERROR:", err.message);
    res.status(500).json({ msg: err.message });
  }
};


/* GET CART */
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.find({ userId: req.userId });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


/* REMOVE ITEM */
exports.removeItem = async (req, res) => {
  try {
    await Cart.deleteOne({ _id: req.params.id, userId: req.userId });
    res.json({ msg: "Removed" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


/* CLEAR CART */
exports.clearCart = async (req, res) => {
  try {
    await Cart.deleteMany({ userId: req.userId });
    res.json({ msg: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};