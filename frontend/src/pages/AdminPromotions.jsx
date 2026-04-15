import { useState } from "react";
import "../styles/adminPromotions.css";

function AdminPromotions() {

  const [promotions, setPromotions] = useState([]);
  const [title, setTitle] = useState("");
  const [discount, setDiscount] = useState("");

  const addPromotion = () => {
    if (!title || !discount) return;

    const newPromo = {
      id: Date.now(),
      title,
      discount,
      active: true
    };

    setPromotions([...promotions, newPromo]);

    setTitle("");
    setDiscount("");
  };

  const toggleActive = (id) => {
    setPromotions(
      promotions.map(p =>
        p.id === id ? { ...p, active: !p.active } : p
      )
    );
  };

  const deletePromotion = (id) => {
    setPromotions(promotions.filter(p => p.id !== id));
  };

  return (
    <div className="promotion-container">

      <h1>Promotion Campaigns</h1>

      {/* ===== CREATE PROMO ===== */}
      <div className="promo-form">
        <input
          type="text"
          placeholder="Campaign Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Discount %"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
        />

        <button onClick={addPromotion}>
          Create Promotion
        </button>
      </div>

      {/* ===== PROMOTION TABLE ===== */}
      <div className="promo-table-wrapper">
        <table className="promo-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Discount</th>
              <th>Status</th>
              <th>Toggle</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {promotions.map(p => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.discount}%</td>

                <td>
                  <span className={p.active ? "badge green" : "badge red"}>
                    {p.active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td>
                  <button
                    className="toggle-btn"
                    onClick={() => toggleActive(p.id)}
                  >
                    {p.active ? "Disable" : "Enable"}
                  </button>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deletePromotion(p.id)}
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

export default AdminPromotions;