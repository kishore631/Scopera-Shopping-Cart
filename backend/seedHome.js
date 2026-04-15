import mongoose from "mongoose";
import dotenv from "dotenv";
import Banner from "./models/Banner.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

/* CLEAR OLD */
await Banner.deleteMany();
await Category.deleteMany();

/* BANNERS */
await Banner.insertMany([
  {
    title: "Big Sale",
    image: "/uploads/banner1.jpg",
    link: "/products"
  },
  {
    title: "Electronics Offer",
    image: "/uploads/banner2.jpg",
    link: "/products"
  }
]);

/* CATEGORIES */
await Category.insertMany([
  { name: "Mobiles", image: "/uploads/cat_mobile.jpg", slug: "mobiles" },
  { name: "Laptops", image: "/uploads/cat_laptop.jpg", slug: "laptops" },
  { name: "Shoes", image: "/uploads/cat_shoes.jpg", slug: "shoes" }
]);

/* MAKE SOME PRODUCTS FEATURED */
await Product.updateMany({}, { isFeatured: true, isTrending: true });

console.log("Home data seeded ✅");
process.exit();