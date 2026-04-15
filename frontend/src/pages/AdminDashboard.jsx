import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts";
import "../styles/adminDashboard.css";

const API_PRODUCTS = "http://localhost:5000/api/admin/products";
const API_ORDERS = "http://localhost:5000/api/admin/orders";

function AdminDashboard() {

  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");

  /* 🔥 NEW STATE FOR SIDEBAR */
  const [open, setOpen] = useState(false);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const productRes = await axios.get(API_PRODUCTS, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const orderRes = await axios.get(API_ORDERS, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setProducts(productRes.data);
      setOrders(orderRes.data);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= CALCULATIONS ================= */

  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, o) => sum + (o.total || 0), 0);
  }, [orders]);

  const lowStock = useMemo(() => {
    return products.filter(p => p.stock < 5).length;
  }, [products]);

  const pendingOrders = useMemo(() => {
    return orders.filter(o => o.status === "Pending").length;
  }, [orders]);

  /* ================= CHART ================= */

  const chartData = useMemo(() => {
    const monthly = {};

    orders.forEach(order => {
      const date = new Date(order.date);
      const month = date.toLocaleString("default", { month: "short" });

      if (!monthly[month]) monthly[month] = 0;

      monthly[month] += order.total || 0;
    });

    return Object.keys(monthly).map(month => ({
      month,
      revenue: monthly[month]
    }));
  }, [orders]);

  /* ================= FILTER ================= */

  const filteredOrders = useMemo(() => {
    return orders.filter(o =>
      o.userId?.email?.toLowerCase().includes(search.toLowerCase())
    );
  }, [orders, search]);

  return (
    <div className={dark ? "admin-layout dark" : "admin-layout"}>

      {/* 🔥 SIDEBAR */}
      <div className={`sidebar ${open ? "active" : ""}`}>
        <h2>Admin</h2>
        <button>Dashboard</button>
        <button>Products</button>
        <button>Add Product</button>
        <button>Orders</button>
        <button>Customers</button>
        <button>Analytics</button>
      </div>

      {/* 🔥 OVERLAY */}
      {open && (
        <div className="sidebar-overlay" onClick={() => setOpen(false)} />
      )}

      {/* ===== MAIN ===== */}
      <div className="admin-main">

        {/* 🔥 TOPBAR */}
        <div className="admin-topbar">

          {/* MENU BUTTON (MOBILE) */}
          <button className="menu-btn" onClick={() => setOpen(true)}>
            ☰
          </button>

          <h1>Admin Analytics Dashboard</h1>

          <div className="dashboard-controls">
            <input
              type="text"
              placeholder="Search by email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={() => setDark(!dark)}>
              {dark ? "Light" : "Dark"}
            </button>
          </div>
        </div>

        {loading ? (
          <h2>Loading dashboard...</h2>
        ) : (
          <>
            {/* ===== CARDS ===== */}
            <div className="dashboard-cards">

              <div className="card">
                <h2>{products.length}</h2>
                <p>Total Products</p>
              </div>

              <div className="card">
                <h2>{orders.length}</h2>
                <p>Total Orders</p>
              </div>

              <div className="card">
                <h2>₹{totalRevenue}</h2>
                <p>Total Revenue</p>
              </div>

              <div className="card">
                <h2>{lowStock}</h2>
                <p>Low Stock</p>
              </div>

              <div className="card">
                <h2>{pendingOrders}</h2>
                <p>Pending Orders</p>
              </div>

            </div>

            {/* ===== CHART ===== */}
            <div className="chart-section">
              <h3>Monthly Revenue</h3>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#2d7dd2"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* ===== TABLE ===== */}
            <div className="recent-orders">
              <h3>Recent Orders</h3>

              <table>
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Payment</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.slice(0, 5).map(order => (
                    <tr key={order._id}>
                      <td>{order.userId?.email || "N/A"}</td>
                      <td>₹{order.total}</td>
                      <td>
                        <span className={`status ${order.status}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{order.paymentStatus || "Paid"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;