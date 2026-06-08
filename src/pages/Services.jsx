import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import "../styles/services.css";

import service1 from "../assets/images/services/service1.jpg";
import service2 from "../assets/images/services/service2.jpg";
import service3 from "../assets/images/services/service3.jpg";
import service4 from "../assets/images/services/service4.jpg";
import service5 from "../assets/images/services/service5.jpg";
import service6 from "../assets/images/services/service6.jpg";
import service7 from "../assets/images/services/service7.jpg";
import service8 from "../assets/images/services/service8.jpg";
import service9 from "../assets/images/services/service9.jpg";
import service10 from "../assets/images/services/service10.jpg";

function Services() {
  const services = [
    {
      title: "Residential Interior Design",
      image: service1,
    },
    {
      title: "Commercial Interior Design",
      image: service2,
    },
    {
      title: "Office Space Planning",
      image: service3,
    },
    {
      title: "Luxury Interior Design",
      image: service4,
    },
    {
      title: "Furniture & Decor Selection",
      image: service5,
    },
    {
      title: "Space Optimization",
      image: service6,
    },
    {
      title: "Lighting Design",
      image: service7,
    },
    {
      title: "Kitchen & Bath Remodeling",
      image: service8,
    },
    {
      title: "Custom Wall Treatments",
      image: service9,
    },
    {
      title: "Outdoor & Patio Design",
      image: service10,
    },
    {
      title: "Minimalist Interiors",
      image: service3,
    },
    {
      title: "3D Visualization & Rendering",
      image: service6,
    },
  ];

  return (
    <>
      <Navbar />

      <section className="services-page">
        <span className="services-label">
          Our Services
        </span>

        <h1 className="services-heading">
          Transforming Spaces with Style
        </h1>

        <p className="services-subtitle">
          Explore our expert interior design services tailored to your needs.
        </p>

        <div className="services-cards">
          {services.map((service, index) => (
            <div className="service-box" key={index}>
              <h3>{service.title}</h3>

              <img
                src={service.image}
                alt={service.title}
              />
            </div>
          ))}
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}

export default Services;