import { useState } from "react";
import "../styles/adminReviews.css";

function AdminReviews() {

  // Dummy reviews (later connect to backend)
  const [reviews, setReviews] = useState([
    {
      id: 1,
      product: "Mobile",
      user: "Kishore",
      rating: 5,
      comment: "Excellent product! Highly recommended."
    },
    {
      id: 2,
      product: "Laptop",
      user: "Ravi",
      rating: 4,
      comment: "Good performance but battery could be better."
    },
    {
      id: 3,
      product: "Shoes",
      user: "Anjali",
      rating: 3,
      comment: "Average quality for the price."
    }
  ]);

  const deleteReview = (id) => {
    setReviews(reviews.filter(r => r.id !== id));
  };

  return (
    <div className="reviews-container">

      <h1>Customer Reviews</h1>

      <div className="reviews-table-wrapper">
        <table className="reviews-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>User</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {reviews.map(review => (
              <tr key={review.id}>
                <td>{review.product}</td>
                <td>{review.user}</td>
                <td>
                  {"⭐".repeat(review.rating)}
                </td>
                <td>{review.comment}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteReview(review.id)}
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

export default AdminReviews;