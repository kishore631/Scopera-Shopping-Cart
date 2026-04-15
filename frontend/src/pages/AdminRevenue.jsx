import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import "../styles/adminRevenue.css";

const API = "http://localhost:5000/api/admin/orders";

function AdminRevenue() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* ===== Revenue Calculations ===== */

  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  }, [orders]);

  const totalTransactions = orders.length;

  const monthlyData = useMemo(() => {
    const map = {};

    orders.forEach(order => {
      const month = new Date(order.createdAt)
        .toLocaleString("default", { month: "short" });

      if (!map[month]) {
        map[month] = { month, revenue: 0 };
      }

      map[month].revenue += order.totalAmount || 0;
    });

    return Object.values(map);
  }, [orders]);

  return (
    <div className="revenue-container">

      <div className="revenue-header">
        <h1>Revenue Overview</h1>
      </div>

      {/* ===== SUMMARY CARDS ===== */}
      <div className="revenue-cards">

        <div className="revenue-card">
          <h2>₹{totalRevenue.toLocaleString()}</h2>
          <p>Total Revenue</p>
        </div>

        <div className="revenue-card">
          <h2>{totalTransactions}</h2>
          <p>Total Transactions</p>
        </div>

      </div>

      {/* ===== REVENUE CHART ===== */}
      <div className="revenue-chart-box">
        <h3>Monthly Revenue Trend</h3>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default AdminRevenue;