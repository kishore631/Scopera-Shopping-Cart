import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/adminReports.css";

const API = "http://localhost:5000/api/admin/orders";

function AdminReports() {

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

  /* ===== DOWNLOAD ORDERS CSV ===== */

  const downloadOrdersCSV = () => {

    const headers = [
      "Order ID",
      "Customer Email",
      "Total Amount",
      "Status",
      "Date"
    ];

    const rows = orders.map(o => [
      o._id,
      o.user?.email || "N/A",
      o.totalAmount,
      o.status,
      new Date(o.createdAt).toLocaleDateString()
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      headers.join(",") + "\n" +
      rows.map(r => r.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");

    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "orders_report.csv");

    document.body.appendChild(link);
    link.click();
  };

  /* ===== DOWNLOAD REVENUE SUMMARY ===== */

  const downloadRevenueSummary = () => {

    const totalRevenue = orders.reduce(
      (sum, o) => sum + (o.totalAmount || 0),
      0
    );

    const delivered = orders.filter(
      o => o.status === "Delivered"
    ).length;

    const content =
      "Revenue Summary Report\n\n" +
      "Total Orders: " + orders.length + "\n" +
      "Delivered Orders: " + delivered + "\n" +
      "Total Revenue: ₹" + totalRevenue;

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "revenue_summary.txt";

    link.click();
  };

  return (
    <div className="reports-container">

      <h1>Reports & Exports</h1>

      <div className="reports-grid">

        <div className="report-card">
          <h3>Orders Report</h3>
          <p>Download complete orders report in CSV format.</p>
          <button onClick={downloadOrdersCSV}>
            📥 Download Orders CSV
          </button>
        </div>

        <div className="report-card">
          <h3>Revenue Summary</h3>
          <p>Download revenue and delivery summary report.</p>
          <button onClick={downloadRevenueSummary}>
            📊 Download Revenue Report
          </button>
        </div>

      </div>

    </div>
  );
}

export default AdminReports;