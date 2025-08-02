import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import "./Navbar.css";
import {
  FaHome,
  FaInfoCircle,
  FaPlane,
  FaBoxOpen,
  FaUserPlus,
  FaEnvelope,
  
  
  FaUser,
  FaCamera,
  
  FaMapMarkerAlt,
  
} from "react-icons/fa";




function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <div className="nav">
        <div className="nav-container">
          <div className="menu">
            
            <ul>
              
                            <li><FaHome/>
                <Link to="/Home">Home</Link>
              </li>
              <li><FaPlane />
                <Link to="/Packages">Tours</Link>
              </li>
              <li><FaBoxOpen />
                <Link to="/Tourism">Packages</Link>
              </li>
              <li><FaInfoCircle />
                <Link to="/About">About</Link>
              </li>
              <li><FaEnvelope />
                <Link to="/Contact">Contact</Link>
              </li>
              <li><FaUserPlus />
                <Link to="/RegisterPage">Register</Link>
              </li>
             
            </ul>
          </div>

          <div className="search-and-toggle">
            <input
              type="text"
              placeholder="Search..."
              className="search-bar"
            />
            <button className="toggle-sidebar-btn" onClick={toggleSidebar}>
              <FaBars />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={toggleSidebar}>
          
        </button>
        <ul>
              
              {/* <li><FaMapMarkerAlt />
                <Link to="/Destination" onClick={toggleSidebar}>Destinations</Link>
              </li> */}

              <li><FaMapMarkerAlt />
                <Link to="/LoginForm" onClick={toggleSidebar}>Login</Link>
              </li>

               <li><FaMapMarkerAlt />
                <Link to="/CrudOpe" onClick={toggleSidebar}>Dashboard</Link>
              </li>
               
              {/* <li><FaCamera />
                <Link to="/Galery" onClick={toggleSidebar}>Gallery</Link>
              </li> */}
              <li><FaUser />
                <Link to="/Profile" onClick={toggleSidebar}>Profile</Link>
              </li>
              <li>
                <Link to="/Review" onClick={toggleSidebar}>Review</Link>
              </li>
              
            </ul>
      </div>
    </>
  );
}

export default Navbar;
