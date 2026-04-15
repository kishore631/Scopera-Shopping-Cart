import { useEffect, useState } from "react";
import { getProducts, addToCart, toggleWishlist, getWishlist } from "../api/api";
import { useNavigate, useSearchParams } from "react-router-dom";
import "../styles/products.css";

const FRONTEND_URL = "http://localhost:5173";
const BACKEND_URL = "http://localhost:5000";

/* ---------- IMAGE FIX ---------- */
function getImage(path) {
  if (!path) return "/Products/Camera.jpg";

  if (path.startsWith("/uploads"))
    return BACKEND_URL + path;

  let file = path.split("/").pop();
  return `${FRONTEND_URL}/Products/${file}`;
}

/* ---------- RATING STARS ---------- */
function Stars({ rating = 0 }) {
  return (
    <div className="stars">
      {"★".repeat(Math.round(rating))}
      {"☆".repeat(5 - Math.round(rating))}
      <span className="rating-number">({rating?.toFixed(1) || 0})</span>
    </div>
  );
}

function Products() {

  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  /* 🔐 ROLE */
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  /* LOAD PRODUCTS */
  useEffect(() => {
    loadProducts();
    loadWishlist();
  }, [searchParams]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const filters = Object.fromEntries([...searchParams]);
      const data = await getProducts(filters);
      setProducts(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  /* LOAD WISHLIST */
  const loadWishlist = async () => {
    try {
      if (!token) return;
      const data = await getWishlist();
      setWishlist(data.map(i => i.productId));
    } catch {}
  };

  /* UPDATE URL PARAM */
  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (!value) params.delete(key);
    else params.set(key, value);
    setSearchParams(params);
  };

  /* ADD TO CART */
  const handleAdd = async (product) => {
    if (!token) {
      localStorage.setItem("redirectAfterLogin", "/products");
      return navigate("/login");
    }

    try {
      await addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      alert(err.message);
    }
  };

  /* TOGGLE WISHLIST */
  const handleWishlist = async (product) => {
    if (!token) return navigate("/login");

    await toggleWishlist({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image
    });

    setWishlist(prev =>
      prev.includes(product._id)
        ? prev.filter(id => id !== product._id)
        : [...prev, product._id]
    );
  };

  return (
    <div className="products-page">

      <h2 className="page-title">All Products</h2>

      {/* FILTER BAR */}
      <div className="filters">

        <input
          type="text"
          placeholder="🔍 Search products..."
          value={searchParams.get("search") || ""}
          onChange={(e) => updateParam("search", e.target.value)}
        />

        <select
          value={searchParams.get("category") || ""}
          onChange={(e) => updateParam("category", e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Clothing">Clothing</option>
          <option value="Furniture">Furniture</option>
          <option value="Appliances">Appliances</option>
          <option value="Sports">Sports</option>
        </select>

        <select
          value={
            searchParams.get("minPrice")
              ? `${searchParams.get("minPrice")}-${searchParams.get("maxPrice")}`
              : ""
          }
          onChange={(e) => {
            const val = e.target.value;
            if (!val) {
              updateParam("minPrice", "");
              updateParam("maxPrice", "");
            } else {
              const [min, max] = val.split("-");
              updateParam("minPrice", min);
              updateParam("maxPrice", max);
            }
          }}
        >
          <option value="">All Prices</option>
          <option value="0-2000">Below ₹2000</option>
          <option value="2000-10000">₹2000 - ₹10000</option>
          <option value="10000-50000">₹10000 - ₹50000</option>
          <option value="50000-100000">₹50000+</option>
        </select>

        <select
          value={searchParams.get("sort") || ""}
          onChange={(e) => updateParam("sort", e.target.value)}
        >
          <option value="">Default</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
          <option value="rating">Top Rated</option>
          <option value="new">Newest</option>
        </select>

      </div>

      {/* PRODUCTS */}

      {loading ? (
        <h3 className="loading">Loading products...</h3>
      ) : products.length === 0 ? (
        <h3 className="no-products">No products found</h3>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card">

              {/* ❤️ HEART */}
              <div
                className={`heart ${wishlist.includes(product._id) ? "active" : ""}`}
                onClick={() => handleWishlist(product)}
              >
                ♥
              </div>

              {/* 🔐 ADMIN BADGE */}
              {role === "admin" && (
                <div className="admin-badge">ADMIN</div>
              )}

              {/* OUT OF STOCK */}
              {product.stock === 0 && (
                <div className="out-stock">Out of Stock</div>
              )}

              <img
                src={getImage(product.image)}
                alt={product.name}
                onClick={() => navigate(`/product/${product._id}`)}
              />

              <h3>{product.name}</h3>

              <Stars rating={product.rating} />

              <p className="price">₹{product.price}</p>

              {/* ROLE BASED BUTTON */}
              {role === "admin" ? (
                <button
                  className="admin-btn"
                  onClick={() => navigate("/admin")}
                >
                  Manage Stock
                </button>
              ) : (
                <button
                  disabled={product.stock === 0}
                  onClick={() => handleAdd(product)}
                >
                  {product.stock === 0 ? "Unavailable" : "Add to Cart"}
                </button>
              )}

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Products;