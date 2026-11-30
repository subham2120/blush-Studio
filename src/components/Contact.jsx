
import React from "react";
import "./Contact.css";

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your appointment request has been submitted!");

    e.target.reset();
  };

  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <h2>Get In Touch</h2>
        <p>
          Book your appointment and experience our beauty services.
        </p>
      </div>

      <div className="contact-container">

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <select defaultValue="" required>
            <option value="" disabled>Select Service</option>
            <option value="Hair Styling">Hair Styling</option>
            <option value="Skin Care">Skin Care</option>
            <option value="Makeup">Makeup</option>
          </select>

          <input
            type="date"
            required
          />

          <button type="submit">
            Book Appointment
          </button>

        </form>

        <div className="contact-details">

          <div className="contact-item">
            <h3>Our Address</h3>
            <p>Your Salon Address, Kolkata</p>
          </div>

          <div className="contact-item">
            <h3>Call Us</h3>
            <p>+91 XXXXX XXXXX</p>
          </div>

          <div className="contact-item">
            <h3>Email Us</h3>
            <p>hello@blushstudio.com</p>
          </div>

          <div className="contact-item">
            <h3>Working Hours</h3>
            <p>Monday - Saturday: 10 AM - 8 PM</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;
