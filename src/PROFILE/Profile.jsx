import React from "react";
import "./Profile.css";

const Profile = () => {
  const members = [
    {
      name: "Ch.Chandrika Tirumula",
      role: "Marketing Manager",
      description: "Chandrika is a visionary leader with a passion for travel and innovation.",
      image: "https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg", // Replace with actual image URLs
    },
    {
      name: "K.Jayamma",
      role: "Travel Expert",
      description: "Jaya specializes in curating unique travel experiences for clients.",
      image: "https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg", // Replace with actual image URLs
    },
    {
      name: "Haseena",
      role: "Toure guide",
      description: "Haseena is a best toure guide with a knack for storytelling and branding.",
      image: "https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg", // Replace with actual image URLs
    },
  ];

  return (
    <div className="profile-page">
      <h1 className="profile-title">Meet Our Team</h1>
      <div className="profile-container">
        {members.map((member, index) => (
          <div className="profile-card" key={index}>
            <div className="profile-image">
              <img src={member.image} alt={member.name} />
            </div>
            <h2 className="profile-name">{member.name}</h2>
            <h3 className="profile-role">{member.role}</h3>
            <p className="profile-description">{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
