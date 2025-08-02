import { useState } from "react";

import "./Tourism.css";

function Tourism() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isBookingFormVisible, setBookingFormVisible] = useState(false);

  const handleBookNowClick = (category) => {
    setSelectedCategory(category);
    setBookingFormVisible(true); // Show the booking form
  };

  

  const handleCloseForm = () => {
    setBookingFormVisible(false); // Hide the booking form
    setSelectedCategory(""); // Reset the selected category
  };

  const handlePayment = (e) => {
    e.preventDefault(); // Prevent default form submission
    // Redirect to a payment gateway or open a payment app
    window.open("https://example-payment-gateway.com", "_blank");
  };

  return (
    <>
      <div className="cards-list">
        <div className="card">
          <div className="card_image">
            <img
              src="https://media.istockphoto.com/id/547436912/photo/bungee-jumping.jpg?s=612x612&w=0&k=20&c=yGAdtv_o5h9uzsLhHFxU9al_H-3EzgSCuqRiJ9Hq08A="
              alt="Adventure"
            />
          </div>
          <div className="card_title title-white">
            <p>Adventure</p>
          </div>
          <button
            onClick={() => handleBookNowClick("Adventure")}
            className="book-now-button"
          >
            Book Now
          </button>
        </div>

        <div className="card">
          <div className="card_image">
            <img
              src="https://visitturkey.in/wp-content/uploads/2024/07/business-tourism-in-turkey.webp"
              alt="Business"
            />
          </div>
          <div className="card_title title-black">
            <p>Business</p>
          </div>
          <button
            onClick={() => handleBookNowClick("Business")}
            className="book-now-button"
          >
            Book Now
          </button>
        </div>

        <div className="card">
          <div className="card_image">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR3KWMeIitVfoeuPTJI3vJN_AKoRqak37a_gHdr3vdUY4Olv24ZBr9ZTcsnxxDCRzM3Ys&usqp=CAU"
              alt="Temples"
            />
          </div>
          <div className="card_title title-black">
            <p>Temples</p>
          </div>
          <button
            onClick={() => handleBookNowClick("Temples")}
            className="book-now-button"
          >
            Book Now
          </button>
        </div>
      </div>

      <div className="cards-list">
        <div className="card">
          <div className="card_image">
            <img
              src="https://www.offersinbengaluru.com/wp-content/uploads/2022/06/kerala-Honeymoon-Holidays-offers-in-bangalore.jpg"
              alt="Honeymoon"
            />
          </div>
          <div className="card_title title-white">
            <p>Honeymoon</p>
          </div>
          <button
            onClick={() => handleBookNowClick("Honeymoon")}
            className="book-now-button"
          >
            Book Now
          </button>
        </div>

        <div className="card">
          <div className="card_image">
            <img
              src="https://4.imimg.com/data4/LN/IV/MY-1899379/international-tour-packages.jpg"
              alt="Holiday"
            />
          </div>
          <div className="card_title">
            <p>Holiday</p>
          </div>
          <button
            onClick={() => handleBookNowClick("Holiday")}
            className="book-now-button"
          >
            Book Now
          </button>
        </div>

        <div className="card">
          <div className="card_image">
            <img
              src="https://vs-adventuretravel.com/wp-content/uploads/2022/03/family-cover.jpg"
              alt="Family"
            />
          </div>
          <div className="card_title title-black">
            <p>Family</p>
          </div>
          <button
            onClick={() => handleBookNowClick("Family")}
            className="book-now-button"
          >
            Book Now
          </button>
        </div>
      </div>

      {isBookingFormVisible && (
        <div className="booking-form-overlay">
          <div className="booking-form">
            <h2>Book Your Trip</h2>
            <p>
              You are booking a trip for: <strong>{selectedCategory}</strong>
            </p>
            <form onSubmit={handlePayment}>
              <label>
                Name:
                <input type="text" placeholder="Enter your name" required />
              </label>
              <label>
                Email:
                <input type="email" placeholder="Enter your email" required />
              </label>
              <label>
                Date:
                <input type="date" required />
              </label>
              <button type="submit" className="submit-button">
                Submit & Pay
              </button>
              <button
                type="button"
                className="close-button"
                onClick={handleCloseForm}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Tourism;
