import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import "../styles/blog.css";

import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";
import hero4 from "../assets/images/hero4.jpg";
import hero5 from "../assets/images/hero5.jpg";

function Blog() {
  const blogs = [
    {
      title: "Top Interior Trends for 2026",
      image: hero1,
      date: "June 08, 2026",
    },
    {
      title: "Creating Luxury Spaces on a Budget",
      image: hero2,
      date: "June 02, 2026",
    },
    {
      title: "How Lighting Changes Everything",
      image: hero3,
      date: "May 28, 2026",
    },
    {
      title: "Minimalism Done Right",
      image: hero4,
      date: "May 21, 2026",
    },
    {
      title: "Designing the Perfect Bedroom",
      image: hero5,
      date: "May 15, 2026",
    },
    {
      title: "Modern Kitchens That Inspire",
      image: hero1,
      date: "May 10, 2026",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="blog-page">

        <span className="blog-label">
          Blog
        </span>

        <h1 className="blog-heading">
          Design Inspiration & Ideas
        </h1>

        <p className="blog-subtitle">
          Latest trends, expert tips and timeless
          inspiration for beautiful living spaces.
        </p>

        <div className="featured-blog">
          <img src={hero4} alt="" />

          <div className="featured-content">
            <span>FEATURED ARTICLE</span>

            <h2>
              Transforming Spaces with Timeless Elegance
            </h2>

            <button>
              Read Article →
            </button>
          </div>
        </div>

        <div className="blog-grid">

          {blogs.map((blog, index) => (
            <div className="blog-card" key={index}>

              <img
                src={blog.image}
                alt={blog.title}
              />

              <div className="blog-card-content">

                <span>{blog.date}</span>

                <h3>{blog.title}</h3>

                <p>
                  Discover practical ideas and
                  professional insights that help
                  create beautiful interiors.
                </p>

                <button>
                  Read More →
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

export default Blog;