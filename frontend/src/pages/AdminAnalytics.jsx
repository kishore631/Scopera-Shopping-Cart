import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts";
import "../styles/adminAnalytics.css";

const API = "http://localhost:5000/api/admin/orders";
const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"];

function AdminAnalytics() {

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

  /* ===== TOTALS ===== */

  const totalRevenue = useMemo(() =>
    orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0),
    [orders]
  );

  const totalOrders = orders.length;

  const deliveredOrders = orders.filter(
    o => o.status === "Delivered"
  ).length;

  /* ===== MONTHLY DATA ===== */

  const monthlyMap = {};

  orders.forEach(order => {
    const date = new Date(order.createdAt);
    const month = date.toLocaleString("default", { month: "short" });

    if (!monthlyMap[month]) {
      monthlyMap[month] = { month, revenue: 0, orders: 0 };
    }

    monthlyMap[month].revenue += order.totalAmount || 0;
    monthlyMap[month].orders += 1;
  });

  const chartData = Object.values(monthlyMap);

  /* ===== STATUS PIE ===== */

  const statusData = [
    { name: "Pending", value: orders.filter(o => o.status === "Pending").length },
    { name: "Processing", value: orders.filter(o => o.status === "Processing").length },
    { name: "Delivered", value: orders.filter(o => o.status === "Delivered").length },
    { name: "Cancelled", value: orders.filter(o => o.status === "Cancelled").length }
  ];

  /* ===== GROWTH CALCULATION ===== */

  const now = new Date();
  const currentMonth = now.getMonth();
  const lastMonth = currentMonth - 1;

  const thisMonthRevenue = orders
    .filter(o => new Date(o.createdAt).getMonth() === currentMonth)
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const lastMonthRevenue = orders
    .filter(o => new Date(o.createdAt).getMonth() === lastMonth)
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const growth =
    lastMonthRevenue === 0
      ? 100
      : ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1);

  return (
    <div className="analytics-container">

      <h1>Analytics Dashboard</h1>

      {/* ===== SUMMARY CARDS ===== */}

      <div className="analytics-cards">

        <div className="analytics-card">
          <h2>₹{totalRevenue.toLocaleString()}</h2>
          <p>Total Revenue</p>
        </div>

        <div className="analytics-card">
          <h2>{totalOrders}</h2>
          <p>Total Orders</p>
        </div>

        <div className="analytics-card">
          <h2>{deliveredOrders}</h2>
          <p>Delivered Orders</p>
        </div>

        <div className="analytics-card growth-card">
          <h2>{growth}%</h2>
          <p>Monthly Growth</p>
        </div>

      </div>

      {/* ===== CHART GRID ===== */}

      <div className="charts-grid">

        <div className="chart-box">
          <h3>Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Monthly Orders</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Order Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={statusData} dataKey="value" outerRadius={100} label>
                {statusData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}

export default AdminAnalytics;