// AboutPage.js
import React from 'react';
import './About.css'; // Import the CSS file

const About = () => {
  return (
    <div className="about-page-container">
      <div className="about-content">
        <h1>About Us</h1>
        <p>
          Welcome to Wanderlust Adventures! We specialize in curating unforgettable
          travel experiences for explorers around the globe. Our mission is to connect
          you with the world’s most breathtaking destinations and immerse you in
          diverse cultures, landscapes, and traditions.
        </p>
        <p>
          Whether you’re looking for serene beaches, thrilling adventures, or
          cultural expeditions, we’ve got you covered. Our dedicated team ensures
          every journey is tailored to your preferences, offering a seamless travel
          experience from start to finish.
        </p>
        <p>Let us inspire your next adventure!</p>
      </div>
      <div className="about-image">
        <img
          src="https://img.freepik.com/free-photo/beautiful-girl-standing-boat-looking-mountains-ratchaprapha-dam-khao-sok-national-park-surat-thani-province-thailand_335224-849.jpg" // Replace with your travel-themed image URL
          alt="Travel and Tourism"
        />
      </div>
    </div>
  );
};

export default About;
