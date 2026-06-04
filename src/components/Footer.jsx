import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer-overlay">
        <div className="footer-card">

          <div className="footer-grid">

            <div className="footer-about">
              <h2>Relix</h2>

              <p>
                Transforming spaces with elegance and functionality.
                Explore our services, get inspired by our blog,
                and connect with us to create your dream interiors.
              </p>
            </div>

            <div>
              <h4>Services</h4>

              <ul>
                <li>Interior Design</li>
                <li>Custom Furniture</li>
                <li>3D Visualization</li>
                <li>Space Planning</li>
                <li>Project Management</li>
              </ul>
            </div>

            <div>
              <h4>Company</h4>

              <ul>
                <li>About Us</li>
                <li>Portfolio</li>
                <li>Testimonials</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h4>Resources</h4>

              <ul>
                <li>Blog</li>
                <li>Design Trends</li>
                <li>FAQs</li>
                <li>Support</li>
              </ul>
            </div>

            <div>
              <h4>Social</h4>

              <ul>
                <li>Instagram</li>
                <li>Twitter</li>
                <li>LinkedIn</li>
                <li>YouTube</li>
              </ul>
            </div>

          </div>

          <div className="footer-bottom">
            <p>©2025 Relix. All rights reserved.</p>

            <div className="social-icons">
              <span>○</span>
              <span>○</span>
              <span>○</span>
              <span>○</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;