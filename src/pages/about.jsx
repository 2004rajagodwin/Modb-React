 
 
 export default function About() {

return (
<>

      {/* --- New About Section --- */}
      <section className="new-mo-aboutsection">
        <div className="container">
          <div className="row align-items-center">

            {/* LEFT CONTENT */}
            <div className="col-md-6">
              <div className="new-mo-aboutsection-left">
                <div
                  className="new-mo-aboutsection-left-imdiv"
                  data-aos="zoom-in-up"
                  data-aos-once="true"
                  data-aos-duration="1000"
                >
                  <img
                    className="new-mo-aboutsection-leftim"
                    src="images/Modeling-Brighter-future.webp.webp"
                    alt="Modern Building"
                  />
                </div>

                <h4 className="new-mo-about-experience">
                  20+ <br />
                  <span>YEARS OF EXPERIENCE</span>
                </h4>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="col-md-6">
              <div
                className="new-mo-aboutsection-right"
                data-aos="fade-left"
                data-aos-duration="1000"
                data-aos-once="true"
              >
                <h6 className="new-mo-about-tag">Who We Are</h6>

                <h2 className="new-mo-aboutsection-right-h22">
                  Modeling A Brighter, Greener Future
                </h2>

                <p className="new-mo-aboutsection-right-ptag">
                  We are a multidisciplinary team of engineers, designers, and
                  sustainability experts dedicated to creating energy-efficient,
                  low-carbon buildings. Our approach blends science, design, and
                  technology—from energy modeling and daylight simulation to CFD
                  analysis and retrofit strategies—helping clients achieve
                  comfort, performance, and compliance with global standards.
                </p>

                <div className="new-mo-about-boxes">
                  {/* Vision Box */}
                  <div
                    className="new-mo-about-box"
                    data-aos="zoom-in-down"
                    data-aos-duration="1000"
                    data-aos-once="true"
                  >
                    <div className="ab-fle-icondiv">
                      <img
                        className="ab-fle-icondiv-img"
                        src="images/ab1.webp"
                        alt="Vision Icon"
                      />
                      <h5 className="ab-fle-icondiv-h5">Our Vision</h5>
                    </div>

                    <p className="new-mo-aboutsection-right-ptag-1">
                      We help create sustainable, low-energy buildings using
                      smart design and data-driven solutions.
                    </p>
                  </div>

                  {/* Mission Box */}
                  <div
                    className="new-mo-about-box"
                    data-aos="zoom-in-down"
                    data-aos-duration="1000"
                    data-aos-once="true"
                  >
                    <div className="ab-fle-icondiv">
                      <img
                        className="ab-fle-icondiv-img"
                        src="images/ab2.webp"
                        alt="Mission Icon"
                      />
                      <h5 className="ab-fle-icondiv-h5">Our Mission</h5>
                    </div>

                    <p className="new-mo-aboutsection-right-ptag-1">
                      We help create sustainable, low-energy buildings using
                      smart design and data-driven solutions.
                    </p>
                  </div>
                </div>

                <div className="new-mo-about-cta">
                  <a href="#" className="new-mo-about-btn">
                    Get A Quote
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
</>
)


}