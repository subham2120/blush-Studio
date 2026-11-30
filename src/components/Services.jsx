
import React from "react";
import "./Services.css";

const servicesData = [
  {
    id: 1,
    title: "Hair Styling",
    description: "Professional hair care",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
  },
  {
    id: 2,
    title: "Skin Care",
    description: "Relaxing facial treatments",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600",
  },
  {
    id: 3,
    title: "Makeup",
    description: "Beauty and makeup service",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600",
  },
];

const Services = () => {
  return (
    <section className="services" id="services">

      <div className="services-heading">
        <h2>Our Beauty Services</h2>
        <p>Discover our range of beauty treatments.</p>
      </div>

      <div className="services-container">
        {servicesData.map((service) => (
          <div className="service-card" key={service.id}>

            <div className="service-image">
              <img src={service.image} alt={service.title} />
            </div>

            <div className="service-info">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Services;
