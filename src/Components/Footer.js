import React from "react";

import { BsTwitter } from "react-icons/bs";
import { SiLinkedin } from "react-icons/si";
import { BsYoutube } from "react-icons/bs";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import Logo from "../Assets/SahakaryaLOGO-removebg-preview.png";
const Footer = () => {
  return (
    <div style={{backgroundColor:'#ffff'}}>
    <div className="container" >
    <div className="footer-wrapper">
      <div className="footer-section-one">
      <div className="nav-logo-container">
        <img style={{width:156}} src={Logo} alt="" />
      </div>
        <div className="footer-icons">
          {/* <BsTwitter /> */}
          <a href="https://www.linkedin.com/company/sahakarya-foundation/" target="_blank" rel="noopener noreferrer">
            <SiLinkedin />
          </a>
          <a href="https://www.youtube.com/@%E0%A4%B8%E0%A4%B9%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A4%E0%A4%BF%E0%A4%B7%E0%A5%8D%E0%A4%A0%E0%A4%BE%E0%A4%A8" target="_blank" rel="noopener noreferrer">
            <BsYoutube />
          </a>
          <a href="https://www.instagram.com/sahakarya__pratishthan?xtok=MXF0dHBicXMzdG4wag==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          
        </div>
      </div>
      <div className="footer-section-two">
        <div className="footer-section-columns">
          <a href="/about"><span>About Us</span></a>
          <span>Our Vision and Mission</span>
          <span>Certified Ngo</span>
          <a href="/team"><span>Team</span></a>
          <span>Terms & Conditions</span>
          <span>Privacy Policy</span>
        </div>
        <div className="footer-section-columns">
          <span>Our Work</span>
          <span>Education</span>
          <span>Health</span>
          <span>Tree Plantation</span>
          <span>Water For Wildlife</span>
          <span>Donate Food</span>
          <span>Extra Activity</span>
        </div>
        <div className="footer-section-columns">
          <span>Get In Touch</span>
          <span>Contact Us</span>
          <span>News Section</span>
        </div>
      </div>

      {/* Divider Line */}
      <hr className="footer-divider" />

      {/* Address Section */}
      <div className="footer-address">
        <p>Plot Number 46, Krushi Colony, Aadarsh Nagar, Deopur, Dhule, Maharashtra 424005</p>
        <p>Email: info@sahkaryapratisthan.org</p>
        <p>Phone: 09404476136</p>
      </div>
    </div>
    </div>
    </div>
  );
};

export default Footer;
