import React from "react";
import "./Destination.css";

const Destination= () => {
  const items = [
    {
      name: "Istanbul",
      image: "https://www.hotelgift.com/media/wp/HG/2022/08/blue-mosque-Turkey-where-to-stay-in-istanbul.webp",
    },
    {
      name: "London",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/London_Skyline_%28125508655%29.jpeg/640px-London_Skyline_%28125508655%29.jpeg",
    },
    {
      name: "Dubai",
      image: "https://outofyourcomfortzone.net/wp-content/uploads/2021/01/Dubai-2.jpg",
    },
    {
      name: "Spain",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk0d8HSYq2clEt9kTV-suOxwFsQCP0US4KhYXfAfVbTT1kPIbS21a-i5g7ga9m5Dcqkzs&usqp=CAU",
    },
    {
        name: "Bangkok",
        image: "https://media.istockphoto.com/id/488691871/photo/wat-arun-temple-bangkok-thailand.jpg?s=612x612&w=0&k=20&c=igPMPI54oS-5D6R_10o4BrYY2wgEoWSqEid5G6dN89o=",
      },
      {
        name: "Maldives",
        image: "https://t3.ftcdn.net/jpg/05/94/09/34/360_F_594093491_tbpPAArGaaCAsmDra7yibvGCoYfEJF5p.jpg",
      },
      {
        name: "Singapore",
        image: "https://media.istockphoto.com/id/483672437/photo/merlion.jpg?s=612x612&w=0&k=20&c=P_buDj2h6ydR-sVFO5nkGyTFehRVECKGvWXrdi50lVg=",
      },
      {
        name: "New York",
        image: "https://i.pinimg.com/736x/e2/41/4b/e2414b2ed489f033305a64a0ef9123c9.jpg",
      },
      {
        name: "Sydney",
        image: "https://images4.alphacoders.com/238/thumb-1920-238858.jpg",
      },
      {
        name: "Bora Bora",
        image: "https://images.nativeplanet.com/img/2022/08/3309905-1660116769.jpg",
      },
      {
        name: "Switzerland",
        image: "https://c4.wallpaperflare.com/wallpaper/1006/87/624/zermatt-valley-switzerland-wallpaper-preview.jpg",
      },
      {
        name: "Rome",
        image: "https://c4.wallpaperflare.com/wallpaper/362/450/454/rome-wallpaper-preview.jpg",
      },
  ];

  return (
    <div className="images-container">
      <h1 className="title">Top Destinations to visit</h1>
      <div className="images-grid">
        {items.map((item, index) => (
          <div className="image-card" key={index}>
            <img src={item.image} alt={item.name} className="image" />
            <h2 className="image-name">{item.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destination;
