
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <h2>Blush Studio</h2>
          <p>Feel Beautiful, Feel Confident.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-services">
          <h3>Our Services</h3>
          <p>Hair Styling</p>
          <p>Skin Care</p>
          <p>Makeup</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Blush Studio. All Rights Reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
