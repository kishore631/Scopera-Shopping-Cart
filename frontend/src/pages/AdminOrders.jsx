import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/adminOrders.css";

const API = "http://localhost:5000/api/admin/orders";

function AdminOrders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  /* ================= PROTECT ADMIN ================= */
  useEffect(() => {
    if (!token || role !== "admin") {
      alert("Admin access only");
      window.location.href = "/";
    }
  }, [token, role]);

  /* ================= LOAD ORDERS ================= */
  const loadOrders = async () => {
    try {
      setLoading(true);

      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setOrders(res.data);

    } catch (err) {
      console.log(err);
      alert("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && role === "admin") {
      loadOrders();
    }
  }, []);

  /* ================= UPDATE STATUS ================= */
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `${API}/status/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      loadOrders();
    } catch (err) {
      alert("Status update failed");
    }
  };

  /* ================= DELETE ORDER ================= */
  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    try {
      await axios.delete(`${API}/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      loadOrders();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="admin-orders">

      <h1>Order Management</h1>

      {loading ? (
        <h3>Loading orders...</h3>
      ) : orders.length === 0 ? (
        <h3>No orders found</h3>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td>
                    {order.userId
                       ? `${order.userId.firstName} ${order.userId.lastName}`
                       : "N/A"}
                </td>
                <td>{order.userId?.email || "N/A"}</td>
                <td>₹{order.total}</td>
                <td>{order.paymentStatus}</td>
                <td>{order.status}</td>

                <td>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order._id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteOrder(order._id)}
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
  );
}

export default AdminOrders;