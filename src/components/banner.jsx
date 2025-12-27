import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";


export default function Banner() {
  return (
    <section className="hero-section">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="images/hero-fallback.jpg"
      >
        <source
          src="images/0_Office_Building_Architecture_1920x1080.mp4"
          type="video/mp4"
        />
        Your browser does not support background video.
      </video>

      <div className="container">
        <div className="row align-items-center">
          {/* LEFT */}
          <div className="hero-section-left col-lg-6">
            <div
              className="hero-left-content"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-once="true"
            >
              <h1 className="modb-main-h1">
                Where Innovation Meets Sustainability
              </h1>

              <p>
                Dynamic energy solutions that adapt to your building&apos;s unique
                needs. From energy efficiency to low-carbon design, we model a
                brighter, greener future.
              </p>

              <div
                className="hero-left-cta"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <a href="#">Know More</a>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-section-right col-lg-6">
            {/* <img src="images/hero-banner-img.webp" alt="Hero Image" /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
