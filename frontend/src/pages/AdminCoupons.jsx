import { useEffect, useState } from "react";
import {
  getAdminCoupons,
  createCoupon,
  deleteCoupon,
  toggleCouponStatus,
} from "../api/api";
import "../styles/adminCoupons.css";

function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);

  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState("percentage");
  const [discountValue, setDiscountValue] = useState("");
  const [minOrderAmount, setMinOrderAmount] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  /* ================= FETCH COUPONS ================= */
  const fetchCoupons = async () => {
    try {
      const data = await getAdminCoupons();
      setCoupons(data);
    } catch (error) {
      console.error("Failed to fetch coupons:", error);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  /* ================= ADD COUPON ================= */
  const addCoupon = async () => {
    try {
      await createCoupon({
        code,
        discountType,
        discountValue,
        minOrderAmount,
        expiryDate,
      });

      fetchCoupons();

      setCode("");
      setDiscountValue("");
      setMinOrderAmount("");
      setExpiryDate("");
    } catch (error) {
      alert(error.message);
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    try {
      await deleteCoupon(id);
      fetchCoupons();
    } catch (error) {
      console.error(error);
    }
  };

  /* ================= TOGGLE ================= */
  const handleToggle = async (id) => {
    try {
      await toggleCouponStatus(id);
      fetchCoupons();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="coupon-container">
      <h1>Coupon Management</h1>

      <div className="coupon-form">
        <input
          type="text"
          placeholder="Coupon Code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />

        <select
          value={discountType}
          onChange={(e) => setDiscountType(e.target.value)}
        >
          <option value="percentage">Percentage</option>
          <option value="flat">Flat</option>
        </select>

        <input
          type="number"
          placeholder="Discount Value"
          value={discountValue}
          onChange={(e) => setDiscountValue(e.target.value)}
        />

        <input
          type="number"
          placeholder="Minimum Order Amount"
          value={minOrderAmount}
          onChange={(e) => setMinOrderAmount(e.target.value)}
        />

        <input
          type="date"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
        />

        <button onClick={addCoupon}>Add Coupon</button>
      </div>

      <div className="coupon-table-wrapper">
        <table className="coupon-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Type</th>
              <th>Value</th>
              <th>Min Order</th>
              <th>Used</th>
              <th>Expiry</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {coupons.map((c) => (
              <tr key={c._id}>
                <td>{c.code}</td>
                <td>{c.discountType}</td>

                <td>
                  {c.discountType === "percentage"
                    ? `${c.discountValue}%`
                    : `₹${c.discountValue}`}
                </td>

                <td>₹{c.minOrderAmount}</td>

                <td>
                  {c.usedCount} / {c.usageLimit}
                </td>

                <td>
                  {c.expiryDate
                    ? new Date(c.expiryDate).toLocaleDateString()
                    : "-"}
                </td>

                <td>
                  <span
                    className={
                      c.isActive ? "status-active" : "status-inactive"
                    }
                  >
                    {c.isActive ? "Active" : "Inactive"}
                  </span>
                </td>

                <td>
                  <button onClick={() => handleToggle(c._id)}>
                    Toggle
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(c._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminCoupons;