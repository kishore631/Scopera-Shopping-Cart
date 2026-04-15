const Product = require("../models/Product");
const Category = require("../models/Category");
const Banner = require("../models/Banner");

exports.getHomeData = async (req, res) => {
  try {

    /* BANNERS */
    const banners = await Banner.find().limit(5);

    /* CATEGORIES */
    const categories = await Category.find().limit(8);

    /* PRODUCTS */
    const allProducts = await Product.find();

    const featured = allProducts.slice(0, 8);
    const trending = [...allProducts].sort((a,b)=>b.rating-a.rating).slice(0,8);
    const budget = [...allProducts].sort((a,b)=>a.price-b.price).slice(0,8);
    const premium = [...allProducts].sort((a,b)=>b.price-a.price).slice(0,8);

    res.json({
      banners,
      categories,
      sections:{
        featured,
        trending,
        budget,
        premium
      }
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};