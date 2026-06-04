import "./newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-box">

        <div className="newsletter-left">
          <h2>Join our weekly newsletter</h2>

          <p>
            Stay up to date with the latest news,
            announcements, and articles.
          </p>
        </div>

        <div className="newsletter-right">
          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>
            Subscribe
          </button>
        </div>

      </div>
    </section>
  );
}

export default Newsletter;