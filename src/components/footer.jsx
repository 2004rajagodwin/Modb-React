import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <footer className="main-footer">
        <div className="container">
          <div className="row footer-row">

            <div className="col-lg-4 col-md-6 footer-col-1">
              <div
                className="footer-logo"
                data-aos="zoom-in-up"
                data-aos-duration="1000"
                data-aos-once="true"
              >
                <img src="images/footer-logo.webp" alt="MOD B Logo" />
              </div>

              <div className="footer-description">
                <p data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
                  Dynamic energy solutions that adapt to your building's unique
                  needs. From energy efficiency to low-carbon design, we model a
                  brighter, greener future.
                </p>
              </div>
            </div>

            <div className="col-lg-2 col-md-6 footer-col-2">
              <div className="footer-quick-links">
                <h4>Quick Links</h4>
                <ul>
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/About">About Us</Link></li>
                  <li><Link to="#">Services</Link></li>
                  <li><a to="#">Case Studies</a></li>
                  <li><a to="#">Resources</a></li>
                  <li><Link to="/contactus">Contact Us</Link></li>
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 footer-col-3">
              <div className="footer-location">
                <h4>Call us</h4>
                <p>
                  <strong>Phone:</strong>{" "}
                  <a href="tel:+966508626857">+966 50 862 6857</a>
                </p>

                <h4>Get In Touch</h4>
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:info@modbenergy.com">
                    info@modbenergy.com
                  </a>
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 footer-col-4">
              <div
                className="footer-social"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-once="true"
              >
                <h4>Our Location</h4>
                <div className="location-info">
                  <p>
                    Astrolabs, Jumeirah lake towers,<br />
                    Dubai<br />
                  </p>

                  <h4>Follow us on</h4>

                  <div className="social-icons">
                    <a href="#" className="social-icon-link">
                      <div className="social-icon-circle">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </div>
                    </a>

                    <a href="#" className="social-icon-link">
                      <div className="social-icon-circle">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
                        </svg>
                      </div>
                    </a>
                    {/* other icons unchanged */}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="copy-right-main-div">
          <div className="container">
            <div className="copy-right-div">
              <p className="copy-txt">
                Copyright © 2025 MODB. All Rights Reserved
              </p>

              <div className="dsn-div">
                <span className="dsn-txt">Web Design &amp; Development by</span>{" "}
                <a
                  href="https://avanexa.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="com-name"
                >
                  Avanexa
                </a>
              </div>
            </div>
          </div>
        </div>

      </footer>
    </>
  );
}
