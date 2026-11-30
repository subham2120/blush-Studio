
import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900"
          alt="Beautiful beauty salon interior"
        />
      </div>

      <div className="about-content">
        <h2>Beauty Is Our Passion</h2>

        <p>
          At Blush Studio, we believe every person deserves
          to feel beautiful and confident. We provide
          personalized beauty treatments designed to help
          you look and feel your best.
        </p>

        <a href="#contact" className="about-btn">
          Know More
        </a>
      </div>

    </section>
  );
};

export default About;
