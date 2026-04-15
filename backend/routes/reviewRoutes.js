import express from "express";
import Review from "../models/Review.js";
import Product from "../models/Product.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();


// ADD REVIEW
router.post("/add/:productId", auth, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.create({
      userId: req.userId,
      productId: req.params.productId,
      username: req.username,
      rating,
      comment
    });

    // update product rating
    const reviews = await Review.find({ productId: req.params.productId });

    const avg =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await Product.findByIdAndUpdate(req.params.productId, {
      rating: avg.toFixed(1),
      numReviews: reviews.length
    });

    res.json(review);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


// GET REVIEWS
router.get("/:productId", async (req, res) => {
  const reviews = await Review.find({ productId: req.params.productId })
    .sort({ createdAt: -1 });

  res.json(reviews);
});

export default router;