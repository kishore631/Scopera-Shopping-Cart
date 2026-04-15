import { useEffect, useState } from "react";
import { getHomeData, addToCart } from "../api/api";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

const FRONTEND_URL = "http://localhost:5173";
const BACKEND_URL = "http://localhost:5000";

/* IMAGE FIX */
function safeImage(path) {
  if (!path) return "/Products/Camera.jpg";
  if (path.startsWith("/uploads")) return BACKEND_URL + path;

  let file = path.split("/").pop();
  return `${FRONTEND_URL}/Products/${file}`;
}

function Home() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadHome();
  }, []);

  const loadHome = async () => {
    const res = await getHomeData();
    setData(res);
  };

  const handleAdd = async (e, product) => {
    e.stopPropagation();
    await addToCart(product);
    alert("Added to cart 🛒");
  };

  if (!data) return <h2 className="loading">Loading...</h2>;

  /* PRODUCT ROW */
  const ProductRow = ({ title, items }) => (
    <div className="row-section">
      <h2>{title}</h2>

      <div className="row-scroll">
        {items.map((p) => (
          <div
            key={p._id}
            className="product-card"
            onClick={() => navigate(`/product/${p._id}`)}
          >
            <img src={safeImage(p.image)} alt={p.name} />

            <h4>{p.name}</h4>
            <p className="price">₹{p.price}</p>

            <button onClick={(e) => handleAdd(e, p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="home">

      {/* ---------------- HERO BANNERS ---------------- */}
      <div className="banner">
        {data.banners.map((b) => (
          <img key={b._id} src={safeImage(b.image)} alt="banner" />
        ))}
      </div>

      {/* ---------------- CATEGORIES ---------------- */}
      <h2 className="category-title">Shop by Category</h2>
      <div className="categories">
        {data.categories.map((c) => (
          <div
            key={c._id}
            className="category-card"
            onClick={() => navigate(`/products?category=${c.name}`)}
          >
            <img src={safeImage(c.image)} alt={c.name} />
            <p>{c.name}</p>
          </div>
        ))}
      </div>

      {/* ---------------- SECTIONS ---------------- */}
      <ProductRow title="🔥 Featured Deals" items={data.sections.featured} />
      <ProductRow title="📈 Trending Now" items={data.sections.trending} />
      <ProductRow title="💰 Budget Picks" items={data.sections.budget} />
      <ProductRow title="💎 Premium Picks" items={data.sections.premium} />

    </div>
  );
}

export default Home;