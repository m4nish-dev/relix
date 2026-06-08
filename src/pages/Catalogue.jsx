import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import "../styles/catalogue.css";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";
import hero5 from "../assets/images/hero5.jpg";

function Catalogue() {
  const products = [
    {
      name: "Modern Luxury Sofa",
      price: "₹49,999",
      image: hero1,
    },
    {
      name: "Premium Lounge Chair",
      price: "₹22,999",
      image: hero2,
    },
    {
      name: "Designer Dining Set",
      price: "₹65,999",
      image: hero3,
    },
    {
      name: "Minimalist Bedroom Suite",
      price: "₹89,999",
      image: hero4,
    },
    {
      name: "Elegant Lighting Collection",
      price: "₹15,999",
      image: hero5,
    },
    {
      name: "Luxury Coffee Table",
      price: "₹18,999",
      image: hero1,
    },
  ];

  return (
    <>
      <Navbar />

      <section className="catalogue-page">

        <span className="catalogue-label">
          Catalogue
        </span>

        <h1 className="catalogue-heading">
          Luxury Furniture Collection
        </h1>

        <p className="catalogue-subtitle">
          Discover premium furniture and interior
          pieces curated for modern luxury living.
        </p>

        <div className="catalogue-filters">
          <button className="active">All</button>
          <button>Living Room</button>
          <button>Bedroom</button>
          <button>Dining</button>
          <button>Lighting</button>
        </div>

        <div className="catalogue-grid">

          {products.map((product, index) => (
            <div className="product-card" key={index}>

              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <div className="product-content">

                <h3>{product.name}</h3>

                <p>{product.price}</p>

                <button>
                  View Collection →
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      <Newsletter />
      <Footer />
    </>
  );
}

export default Catalogue;