import { Link } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function Header() {
  return (
   <div>
      {/* Top Header */}
    <section className='tee'>
      
        <div className="treffer-header-top d-flex justify-content-end align-items-center">
        <div className="triffer-top-hea-icon me-3">
          <i className="fa fa-envelope me-1 text-danger"></i>
          info@treffertech.com
        </div>
        <div className="triffer-top-hea-icon">
          <i className="fa fa-phone me-1 text-danger"></i>
          +91 82209 73297
        </div>
      </div>
     
    </section>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg treffer-header-main">
        <div className="container">
          
          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img
              src="modb-logo.webp"
              alt="Treffer Logo"
              className="treffer-logo"
            />
          </Link>

          {/* Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#trefferNavbar"
            aria-controls="trefferNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu */}
          <div
            className="collapse navbar-collapse justify-content-center"
            id="trefferNavbar"
          >
            <ul className="navbar-nav treffer-navbar-nav d-flex align-items-center">

              {/* Dropdown */}
              {/* <li className="nav-item dropdown treffer-dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Company
                  <i className="fa-solid fa-chevron-down treffer-dropdown-icon ms-1"></i>
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/about">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/team">
                      Team
                    </Link>
                  </li>
                </ul>
              </li> */}

              
              <li className="nav-item-triffer">
                <Link className="nav-link" to="/">
                Home
                </Link>
              </li>

              <li className="nav-item-triffer">
                <Link className="nav-link" to="/about">
                 About Us
                </Link>
              </li>

              <li className="nav-item-triffer">
                <Link className="nav-link" to="/">
                  Business Models
                </Link>
              </li>

              <li className="nav-item-triffer">
                <Link className="nav-link" to="/">
                  Success Stories
                </Link>
              </li>

              <li className="nav-item-triffer">
                <Link className="nav-link" to="/">
                  Blogs
                </Link>
              </li>

              <li className="nav-item-triffer">
                <div className="triffer-navbutton">
                  <Link
                    className="treffer-about-button-5 ms-lg-3 mt-lg-0 mt-2"
                    to="/contactus"
                  >
                    Contact Us
                  </Link>
                </div>
              </li>

            </ul>
          </div>
        </div>
      </nav>
   </div>
  );
}
