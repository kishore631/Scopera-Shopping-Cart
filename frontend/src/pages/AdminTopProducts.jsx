import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import "../styles/adminTopProducts.css";

const API = "http://localhost:5000/api/admin/orders";

function AdminTopProducts() {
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

  /* ===== Calculate Product Sales ===== */

  const productData = useMemo(() => {
    const map = {};

    orders.forEach(order => {
      order.items?.forEach(item => {
        if (!map[item.name]) {
          map[item.name] = {
            name: item.name,
            quantity: 0,
            revenue: 0
          };
        }

        map[item.name].quantity += item.quantity;
        map[item.name].revenue += item.price * item.quantity;
      });
    });

    return Object.values(map)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 10);
  }, [orders]);

  return (
    <div className="top-products-container">

      <div className="top-header">
        <h1>Top Selling Products</h1>
      </div>

      {/* ===== BAR CHART ===== */}
      <div className="chart-box">
        <h3>Top Products by Quantity Sold</h3>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={productData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantity" fill="#22c55e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ===== TABLE ===== */}
      <div className="products-table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Quantity Sold</th>
              <th>Total Revenue</th>
            </tr>
          </thead>

          <tbody>
            {productData.map((product, index) => (
              <tr key={product.name}>
                <td>{index + 1}</td>
                <td>{product.name}</td>
                <td>{product.quantity}</td>
                <td>₹{product.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default AdminTopProducts;