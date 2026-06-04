import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import "../styles/home.css";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";
import hero5 from "../assets/images/hero5.jpg";

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-top">
          <div className="hero-content">
            <h1>INSPIRED LIVING</h1>

            <p>
              Transform your spaces with elegance and functionality.
              Explore our services, get inspired by our designs,
              and create your dream interiors today!
            </p>
          </div>

          <div className="hero-buttons">
            <button className="primary-btn">
              Get Started
            </button>

            <button className="secondary-btn">
              View Catalogue
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="stats">
          <div className="stat-item">
            <h2>82k+</h2>
            <p>Happy Clients</p>
          </div>

          <div className="stat-item">
            <h2>78k+</h2>
            <p>Premium Products</p>
          </div>

          <div className="stat-item">
            <h2>868k+</h2>
            <p>Projects Completed</p>
          </div>

          <div className="stat-item">
            <h2>150k+</h2>
            <p>Design Consultations</p>
          </div>
        </div>

        {/* HERO GALLERY */}
        <div className="hero-gallery">
          <div className="gallery-card black-card">
            <h2>
              Style.
              <br />
              Elegance.
              <br />
              Space.
            </h2>
          </div>

          <div className="gallery-card large-card">
            <img src={hero1} alt="" />
          </div>

          <div className="gallery-card">
            <img src={hero2} alt="" />
          </div>

          <div className="gallery-card">
            <img src={hero3} alt="" />
          </div>

          <div className="gallery-card">
            <img src={hero4} alt="" />
          </div>

          <div className="gallery-card arrow-card">
            <span>↗</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section">
        <h2 className="services-title">
          Our Services
        </h2>

        <div className="services-grid">

          <div className="service-card">
            <div className="service-icon">💡</div>

            <div>
              <h3>Lighting Design</h3>
              <p>
                Achieve the perfect balance of ambient,
                task and accent lighting for a functional atmosphere.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-icon">🛋️</div>

            <div>
              <h3>Interior Design</h3>
              <p>
                From concept to completion, we oversee every
                detail to bring your vision to life efficiently.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-icon">🌳</div>

            <div>
              <h3>Outdoor Design</h3>
              <p>
                Celebrate the changing seasons with our
                seasonal outdoor decor services.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio-section">

        <h2 className="portfolio-title">
          Explore Our Proudly Work
        </h2>

        <div className="portfolio-grid">

          {/* COLUMN 1 */}
          <div className="portfolio-column">

            <div className="portfolio-card small">
              <img src={hero1} alt="" />

              <div className="portfolio-overlay">
                <span>Timeless Aesthetics</span>
                <button>↗</button>
              </div>
            </div>

            <div className="portfolio-card large">
              <img src={hero2} alt="" />

              <div className="portfolio-overlay">
                <span>Curated Elegance</span>
                <button>↗</button>
              </div>
            </div>

          </div>

          {/* COLUMN 2 */}
          <div className="portfolio-column">

            <div className="portfolio-card tall">
              <img src={hero3} alt="" />

              <div className="portfolio-overlay">
                <span>Elevated Living</span>
                <button>↗</button>
              </div>
            </div>

            <div className="portfolio-card medium">
              <img src={hero4} alt="" />

              <div className="portfolio-overlay">
                <span>Designed to Inspire</span>
                <button>↗</button>
              </div>
            </div>

          </div>

          {/* COLUMN 3 */}
          <div className="portfolio-column">

            <div className="portfolio-card small">
              <img src={hero5} alt="" />

              <div className="portfolio-overlay">
                <span>Modern Harmony</span>
                <button>↗</button>
              </div>
            </div>

            <div className="portfolio-card large">
              <img src={hero1} alt="" />

              <div className="portfolio-overlay">
                <span>Sophisticated Spaces</span>
                <button>↗</button>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* TESTIMONIALS */}
      <section className="testimonial-section">

        <h2 className="testimonial-title">
          What Our Customers
          <br />
          Say
        </h2>

        <div className="testimonial-grid">

          <div className="testimonial-card">
            <p>
              Absolutely love the transformation! The team truly
              understood my style and created a space that feels
              elegant yet cozy. Highly professional and detail-oriented.
              Would definitely recommend!
            </p>

            <div className="testimonial-user">
              <img src={hero1} alt="" />

              <div>
                <h4>Aisha Sharma</h4>
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p>
              Their creativity and attention to detail exceeded my
              expectations. The process was seamless, and the final
              result is simply stunning. My home finally feels complete!
            </p>

            <div className="testimonial-user">
              <img src={hero2} alt="" />

              <div>
                <h4>Rohan Patel</h4>
                <span>Delhi, India</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <p>
              Exceptional design and execution! The team made the
              entire experience stress-free. Every detail was thoughtfully
              planned and my space looks incredible.
            </p>

            <div className="testimonial-user">
              <img src={hero3} alt="" />

              <div>
                <h4>Priya Menon</h4>
                <span>Bangalore, India</span>
              </div>
            </div>
          </div>

        </div>

        <div className="testimonial-dots">
          <span></span>
          <span></span>
          <span className="active"></span>
          <span></span>
          <span></span>
        </div>

      </section>

      {/* NEWSLETTER */}
      <Newsletter />

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default Home;