import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";

const Navbar = () => {

  const navRef = useRef();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("navbar-dark");
      } else {
        navRef.current.classList.remove("navbar-dark");
      }
    });
  }, []);
  const navigate = useNavigate(); 

  return (
    <div ref={navRef} className="navbar">
      <div className="navbar-left">
        <h1 className="logo" onClick={() => navigate("/")}>REELFLIX</h1> 
        <ul>
          <li onClick={() => navigate("/")}>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
          
          <li onClick={() => navigate("/login")} style={{ cursor: "pointer", color: "#ff0000", fontWeight: "bold" }}>
            <li className="k">LOGIN</li>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        <img src={search_icon} alt="" className="icons" />
        <p>Children</p>
        <img src={bell_icon} alt="" className="icons" />
        <div className="navbar-profile">
          <img src={profile_img} alt="" className="profile" />
          <img src={caret_icon} alt="" />
          <div className="dropdown">
            <p onClick={() => navigate("/login")}>Sign Out Of ReelFlix</p> 
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;