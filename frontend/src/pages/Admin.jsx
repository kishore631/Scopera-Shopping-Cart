import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const API = "http://localhost:5000/api/admin/product";

function Admin() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 ADD THIS (SIDEBAR STATE)
  const [open, setOpen] = useState(false);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  /* ================= PROTECT ADMIN ================= */
  useEffect(() => {
    if (!token || role !== "admin") {
      alert("Admin access only");
      navigate("/");
    }
  }, [token, role, navigate]);

  /* ================= LOAD PRODUCTS ================= */
  const loadProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/products`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setProducts(res.data);

    } catch (err) {
      alert("Failed to load products");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && role === "admin") {
      loadProducts();
    }
  }, []);

  /* ================= UPDATE STOCK ================= */
  const updateStock = async (id, stock) => {
    if (stock < 0) return;

    try {
      await axios.put(
        `${API}/stock/${id}`,
        { stock: Number(stock) },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      loadProducts();
    } catch (err) {
      alert("Stock update failed");
    }
  };

  /* ================= DELETE PRODUCT ================= */
  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(`${API}/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      loadProducts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  /* ================= CALCULATIONS ================= */
  const totalInventoryValue = useMemo(() => {
    return products.reduce((sum, p) => sum + p.price, 0);
  }, [products]);

  const outOfStock = useMemo(() => {
    return products.filter(p => p.stock === 0).length;
  }, [products]);

  return (
    <div className="admin-layout">

      {/* ===== SIDEBAR ===== */}
      <aside className={`sidebar ${open ? "active" : ""}`}>

        <div className="sidebar-logo">
          <h2>Scopera Admin</h2>
        </div>

        <div className="sidebar-section">
          <p className="section-title">CORE</p>

          <button onClick={() => navigate("/admin")}>📊 Dashboard</button>
          <button onClick={() => navigate("/admin/products")}>📦 Products</button>
          <button onClick={() => navigate("/admin/add")}>➕ Add Product</button>
          <button onClick={() => navigate("/admin/orders")}>🛒 Orders</button>
          <button onClick={() => navigate("/admin/customers")}>👥 Customers</button>
        </div>

        <div className="sidebar-section">
          <p className="section-title">ANALYTICS</p>

          <button onClick={() => navigate("/admin/analytics")}>📈 Analytics</button>
          <button onClick={() => navigate("/admin/revenue")}>💰 Revenue</button>
          <button onClick={() => navigate("/admin/top-products")}>🏆 Top Products</button>
          <button onClick={() => navigate("/admin/reports")}>📊 Reports</button>
        </div>

        <div className="sidebar-section">
          <p className="section-title">MARKETING</p>

          <button onClick={() => navigate("/admin/coupons")}>🎟 Coupons</button>
          <button onClick={() => navigate("/admin/promotions")}>📢 Promotions</button>
          <button onClick={() => navigate("/admin/reviews")}>⭐ Reviews</button>
        </div>

        <div className="sidebar-section">
          <p className="section-title">SETTINGS</p>

          <button onClick={() => navigate("/admin/settings")}>⚙ Settings</button>
          <button onClick={() => navigate("/admin/profile")}>👤 Admin Profile</button>
          <button onClick={() => navigate("/admin/roles")}>🔐 Roles</button>
        </div>

      </aside>

      {/* 🔥 OVERLAY */}
      {open && (
        <div className="sidebar-overlay" onClick={() => setOpen(false)} />
      )}

      {/* ===== MAIN ===== */}
      <main className="admin-main">

        {/* 🔥 TOPBAR */}
        <div className="admin-topbar">

          {/* 🔥 MENU BUTTON */}
          <button className="menu-btn" onClick={() => setOpen(true)}>
            ☰
          </button>

          <h1>Admin Dashboard</h1>

          <div>
            <button
              className="primary-btn"
              onClick={() => navigate("/admin/add")}
            >
              + Add Product
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/admin/orders")}
            >
              Manage Orders
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="dashboard-cards">
          <div className="card">
            <h2>{products.length}</h2>
            <p>Total Products</p>
          </div>

          <div className="card">
            <h2>{outOfStock}</h2>
            <p>Out of Stock</p>
          </div>

          <div className="card">
            <h2>₹{totalInventoryValue}</h2>
            <p>Total Inventory Value</p>
          </div>
        </div>

        {/* TABLE */}
        <div className="admin-table-wrapper">
          {loading ? (
            <h3>Loading products...</h3>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map(p => (
                  <tr key={p._id}>
                    <td>
                      <img
                        src={`http://localhost:5000${p.image}`}
                        alt={p.name}
                        className="product-img"
                      />
                    </td>

                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>₹{p.price}</td>
                    <td>{p.rating} ⭐</td>

                    <td>
                      <input
                        type="number"
                        value={p.stock}
                        onChange={(e) =>
                          updateStock(p._id, e.target.value)
                        }
                      />
                    </td>

                    <td>
                      {p.stock === 0 ? (
                        <span className="badge red">Out of Stock</span>
                      ) : (
                        <span className="badge green">Available</span>
                      )}
                    </td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/admin/edit/${p._id}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteProduct(p._id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </main>
    </div>
  );
}

export default Admin;