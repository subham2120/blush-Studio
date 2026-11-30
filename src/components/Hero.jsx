
import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <h1>
          Feel Beautiful,<br />
          <span>Feel Confident.</span>
        </h1>

        <p>
          Discover beauty services designed just for you.
        </p>

        <a href="#contact" className="hero-btn">
          Book Appointment
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900"
          alt="Beauty and skincare"
        />
      </div>

    </section>
  );
};

export default Hero;
