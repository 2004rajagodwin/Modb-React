import React from "react";

export default function ContactUs() {
  return (
    <>
      <section className="contact-first-mo-section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="contact-first-mo-section-left" data-aos="fade-right">
                <h6 className="contact-first-mo-section-left-h6">
                  <span className="contact-first-mo-section-left-sp">
                    <i className="bi bi-dot"></i>
                  </span>
                  Contact details
                </h6>
              </div>
            </div>

            <div className="col-md-6">
              <div className="contact-first-mo-section-right" data-aos="fade-left">
                <h3 className="contact-first-mo-section-right-h3">
                  Let’s connect and create something amazing together
                </h3>
              </div>
            </div>
          </div>

          <section className="second-div-contact-div" data-aos="fade-up">
            <div className="container">
              <div className="row justify-content-center">

                {/* Office Location */}
                <div className="col-md-4">
                  <div className="mo-contact-item mo-contact-item-one">
                    <div className="abso-img-con-divvv">
                      <img className="abso-img-con" src="images/cureve.webp" alt="" />
                    </div>
                    <div className="mo-contact-icon">
                      <i className="fa-solid fa-location-dot"></i>
                    </div>
                    <h5 className="mo-contact-title">Office Location</h5>
                    <p className="mo-contact-sub">You are most welcome to visit office</p>
                    <hr className="mo-contact-line" />
                    <p className="mo-contact-info">
                      410 Sandtown, California<br />94001, USA
                    </p>
                  </div>
                </div>

                {/* Call Us */}
                <div className="col-md-4">
                  <div className="mo-contact-item mo-contact-item-two">
                    <div className="abso-img-con-divvv">
                      <img className="abso-img-con" src="images/cureve.webp" alt="" />
                    </div>
                    <div className="mo-contact-icon">
                      <i className="fa-solid fa-phone"></i>
                    </div>
                    <h5 className="mo-contact-title">Call Us Directly</h5>
                    <p className="mo-contact-sub">Keeping you always better connected</p>
                    <hr className="mo-contact-line" />
                    <p className="mo-contact-info">
                      888 1234-5678<br />888 1234-5679
                    </p>
                  </div>
                </div>

                {/* Mail Us */}
                <div className="col-md-4">
                  <div className="mo-contact-item mo-contact-item-three">
                    <div className="abso-img-con-divvv">
                      <img className="abso-img-con" src="images/cureve.webp" alt="" />
                    </div>
                    <div className="mo-contact-icon">
                      <i className="fa-solid fa-envelope"></i>
                    </div>
                    <h5 className="mo-contact-title">Drop Us A Mail</h5>
                    <p className="mo-contact-sub">
                      Drop us a mail we will answer you asap.
                    </p>
                    <hr className="mo-contact-line" />
                    <p className="mo-contact-info">
                      info@example.com<br />sales@example.com
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Contact Form */}
      <section className="mod-contact-formsection">
        <div className="container">
          <div className="big-container-white">
            <div className="row align-items-center">

              <div className="col-md-6">
                <div className="mod-contact-formsection-left" data-aos="fade-right">
                  <img
                    src="images/contact-girl.png"
                    alt="Consultation"
                    className="mod-contact-formsection-left-img mod-contact-left-img"
                  />
                </div>
              </div>

              <div className="col-md-6">
                <div className="mod-contact-formsection-right" data-aos="fade-left">
                  <form className="mod-contact-form">
                    <div className="row">

                      <div className="col-md-6 mb-3">
                        <label className="mod-label">Enter your name</label>
                        <input type="text" name="name" className="mod-input" />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="mod-label">Email address</label>
                        <input type="email" name="email" className="mod-input" />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="mod-label">Phone number</label>
                        <input type="text" name="phone" className="mod-input" />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="mod-label">Subject</label>
                        <input type="text" name="subject" className="mod-input" />
                      </div>

                      <div className="col-12 mb-3">
                        <label className="mod-label">Message</label>
                        <textarea className="mod-textarea" rows="4"></textarea>
                      </div>

                      <div className="col-12">
                        <button type="submit" className="mod-submit-btn">
                          Get A Free Consultation
                        </button>
                      </div>

                    </div>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
