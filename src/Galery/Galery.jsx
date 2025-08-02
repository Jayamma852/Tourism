import React from "react";
import "./Galery.css";

const Galery= () => {
  const images = [
    { id: 1, src: "https://via.placeholder.com/300", alt: "Image 1" },
    { id: 2, src: "https://via.placeholder.com/300", alt: "Image 2" },
    { id: 3, src: "https://via.placeholder.com/300", alt: "Image 3" },
    { id: 4, src: "https://via.placeholder.com/300", alt: "Image 4" },
    { id: 5, src: "https://via.placeholder.com/300", alt: "Image 5" },
    { id: 6, src: "https://via.placeholder.com/300", alt: "Image 6" },
  ];

  return (
    <div className="image-grid-container">
      <h1 className="grid-title">Image Grid</h1>
      <div className="image-grid">
        {images.map((image) => (
          <div key={image.id} className="image-item">
            <img src={image.src} alt={image.alt} className="image" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Galery;
