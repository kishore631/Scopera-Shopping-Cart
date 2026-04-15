const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Coupon = require("../models/Coupon");
const Product = require("../models/Product");

exports.placeOrder = async (req, res) => {
  try {

    const cartItems = await Cart.find({ userId: req.userId });

    if (cartItems.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    let subtotal = 0;
    let orderItems = [];

    for (let cartItem of cartItems) {

      // 🔥 FETCH REAL PRODUCT FROM DB
      const product = await Product.findById(cartItem.productId);

      if (!product) continue;

      const itemTotal = product.price * cartItem.quantity;
      subtotal += itemTotal;

      orderItems.push({
        name: product.name,
        price: product.price,
        quantity: cartItem.quantity,
        image: product.image,
        productId: product._id
      });
    }

    /* ================= APPLY COUPON ================= */
    let discountAmount = 0;
    let appliedCoupon = null;

    if (req.body.couponId) {
      const coupon = await Coupon.findById(req.body.couponId);

      if (
        coupon &&
        coupon.isActive &&
        coupon.expiryDate > new Date() &&
        coupon.usedCount < coupon.usageLimit
      ) {
        discountAmount =
          coupon.discountType === "percentage"
            ? (subtotal * coupon.discountValue) / 100
            : coupon.discountValue;

        appliedCoupon = coupon._id;

        coupon.usedCount += 1;
        await coupon.save();
      }
    }

    /* ================= TAX & SHIPPING ================= */
    const tax = subtotal * 0.18;
    const shippingFee = subtotal > 1000 ? 0 : 50;

    let total = subtotal + tax + shippingFee - discountAmount;
    if (total < 0) total = 0;

    /* ================= CREATE ORDER ================= */
    const order = await Order.create({
      userId: req.userId,
      items: orderItems,
      subtotal,
      tax,
      shippingFee,
      discountAmount,
      total,
      coupon: appliedCoupon,
      address: req.body.address,
      expectedDelivery: new Date(
        Date.now() + 5 * 24 * 60 * 60 * 1000
      ),
    });

    /* ================= CLEAR CART ================= */
    await Cart.deleteMany({ userId: req.userId });

    res.json({ success: true, order });

  } catch (err) {
    console.log("ORDER ERROR:", err.message);
    res.status(500).json({ msg: err.message });
  }
};