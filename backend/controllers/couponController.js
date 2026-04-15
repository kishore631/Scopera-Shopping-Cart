import Coupon from "../models/Coupon.js";

/* ================= ADMIN CREATE ================= */
export const createCoupon = async (req, res) => {
  try {
    const {
      code,
      discountType,
      discountValue,
      minOrderAmount,
      expiryDate,
    } = req.body;

    if (!code || !discountType || !discountValue || !expiryDate) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const existing = await Coupon.findOne({ code });

    if (existing) {
      return res.status(400).json({ msg: "Coupon already exists" });
    }

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discountType,
      discountValue,
      minOrderAmount: minOrderAmount || 0,
      expiryDate,
      usageLimit: 100,
      usedCount: 0,
      isActive: true,
    });

    res.status(201).json(coupon);

  } catch (err) {
    console.log("CREATE COUPON ERROR:", err.message);
    res.status(500).json({ msg: err.message });
  }
};

/* ================= GET ALL ================= */
export const getCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* ================= DELETE ================= */
export const deleteCoupon = async (req, res) => {
  try {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* ================= TOGGLE ================= */
export const toggleCouponStatus = async (req, res) => {
  try {
    const coupon = await Coupon.findById(req.params.id);

    if (!coupon)
      return res.status(404).json({ msg: "Not found" });

    coupon.isActive = !coupon.isActive;
    await coupon.save();

    res.json(coupon);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

/* ================= APPLY ================= */
export const applyCoupon = async (req, res) => {
  try {
    const { code, cartTotal } = req.body;

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
    });

    if (!coupon)
      return res.status(400).json({ msg: "Invalid coupon" });

    if (!coupon.isActive)
      return res.status(400).json({ msg: "Inactive coupon" });

    if (coupon.expiryDate < new Date())
      return res.status(400).json({ msg: "Expired coupon" });

    if (cartTotal < coupon.minOrderAmount)
      return res.status(400).json({
        msg: `Minimum order ₹${coupon.minOrderAmount}`,
      });

    if (coupon.usedCount >= coupon.usageLimit)
      return res.status(400).json({
        msg: "Usage limit reached",
      });

    let discount =
      coupon.discountType === "percentage"
        ? (cartTotal * coupon.discountValue) / 100
        : coupon.discountValue;

    res.json({
      discount,
      couponId: coupon._id,
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};