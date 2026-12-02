
import React from "react";
import '../App.css';

const Home = () => {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-eyebrow">
            DISCOVER SOMETHING NEW
          </span>

          <h1>
            Find products
            <br />
            you'll <span>love.</span>
          </h1>

          <p className="hero-description">
            Explore a curated collection of quality products
            designed to make everyday life better.
          </p>

          <a href="/products" className="hero-button">
            Explore Products
            <span aria-hidden="true">→</span>
          </a>

          <div className="hero-note">
            Quality products. Thoughtful choices.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-decoration decoration-one"></div>
          <div className="visual-decoration decoration-two"></div>

          <div className="visual-card">
            <div className="visual-card-label">
              <span>OUR COLLECTION</span>
              <span>01 / 03</span>
            </div>

            <div className="visual-placeholder">
              <span>✦</span>
            </div>

            <div className="visual-card-footer">
              <div>
                <strong>Curated for you</strong>
                <p>Discover your next favorite</p>
              </div>
              <span className="visual-arrow">↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-benefits">
        <div>
          <span className="benefit-number">01</span>
          <h3>Quality First</h3>
          <p>Products selected with care and attention.</p>
        </div>

        <div>
          <span className="benefit-number">02</span>
          <h3>Easy Shopping</h3>
          <p>A simple and enjoyable shopping experience.</p>
        </div>

        <div>
          <span className="benefit-number">03</span>
          <h3>Made for You</h3>
          <p>Find products that fit your lifestyle.</p>
        </div>
      </section>
    </main>
  );
};

export default Home;
