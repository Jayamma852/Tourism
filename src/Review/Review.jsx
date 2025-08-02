import React, { useState } from "react";
import "./Review.css";

function Review() {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    rating: 0,
    comment: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: URL.createObjectURL(file) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.rating || !formData.comment) {
      alert("All fields are required.");
      return;
    }
    setReviews([...reviews, formData]);
    setFormData({ name: "", rating: 0, comment: "", image: null });
    alert("Review submitted successfully!");
  };

  return (
    <div className="review-page">
      <h1>Travel Destination Reviews</h1>

      {/* Review Form */}
      <form onSubmit={handleSubmit} className="review-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <div className="rating">
          <label>Rating: </label>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              className={formData.rating >= star ? "star filled" : "star"}
              onClick={() => setFormData({ ...formData, rating: star })}
            >
              ★
            </button>
          ))}
        </div>

        <textarea
          name="comment"
          placeholder="Write your review..."
          value={formData.comment}
          onChange={handleChange}
          required
        />

        <input type="file" onChange={handleImageChange} accept="image/*" />
        <button type="submit">Submit Review</button>
      </form>

      {/* Display Reviews */}
      <div className="reviews">
        <h2>User Reviews</h2>
        {reviews.map((review, index) => (
          <div className="review" key={index}>
            <h3>{review.name}</h3>
            <div className="stars">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </div>
            <p>{review.comment}</p>
            {review.image && <img src={review.image} alt="Review" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Review;
