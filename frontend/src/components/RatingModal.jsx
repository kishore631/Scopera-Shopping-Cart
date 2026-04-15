import "../styles/ratingModal.css";

function RatingModal({ ratingData, onClose }) {

  const total = ratingData.reduce((sum, r) => sum + r.count, 0);

  const average =
    ratingData.reduce((sum, r) => sum + r.star * r.count, 0) / total;

  return (
    <div className="rating-overlay" onClick={onClose}>
      <div className="rating-modal" onClick={(e) => e.stopPropagation()}>

        {/* CLOSE BUTTON */}
        <button className="rating-close" onClick={onClose}>✕</button>

        <h1 className="rating-score">{average.toFixed(1)}</h1>

        <div className="stars">
          {"★".repeat(Math.round(average))}
          {"☆".repeat(5 - Math.round(average))}
        </div>

        <p className="rating-count">{total} ratings</p>

        <div className="rating-bars">
          {ratingData
            .sort((a, b) => b.star - a.star)
            .map((r) => {
              const percent = ((r.count / total) * 100).toFixed(0);

              return (
                <div key={r.star} className="bar-row">
                  <span>{r.star} ★</span>

                  <div className="bar">
                    <div
                      className="fill"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <span>{percent}%</span>
                </div>
              );
            })}
        </div>

      </div>
    </div>
  );
}

export default RatingModal;
