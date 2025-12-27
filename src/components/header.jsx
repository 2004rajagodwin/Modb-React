import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [reaNewNavMenuOpen, setReaNewNavMenuOpen] = useState(false);
  const [reaNewNavDropdownOpen, setReaNewNavDropdownOpen] = useState(false);

  const reaNewNavItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/About' },
    { label: 'Services', href: '#' },
    { label: 'Solutions', href: '#' },
  
    { label: 'Contact', href: '/contactus' },
  ];

  return (

    <header className="rea-new-nav-wrapper">
      <nav className="rea-new-nav-container">
        <div className="container-fluid px-4">
          <div className="row align-items-center">
            
            {/* Logo Section - Left */}
            <div className="col-md-3 col-lg-2">
              <div className="rea-new-nav-logo-section">
                <a href="#" className="rea-new-nav-logo-link">
                 <img className='im-mo' src="images/modb-logo.webp" alt="" />
                </a>
              </div>
            </div>

            {/* Desktop Navigation - Center */}
            <div className="col-md-6 col-lg-7 d-none d-md-block">
              <div className="rea-new-nav-desktop-section">
                {/* Main Navigation Links */}
                <ul className="rea-new-nav-links-list">
                  {reaNewNavItems.map((item, index) => (
                    <li key={index} className="rea-new-nav-item-wrapper">
                      <Link to={item.href} className="rea-new-nav-link">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions Section - Right */}
            <div className="col-md-3 col-lg-3 d-none d-md-block">
              <div className="rea-new-nav-actions-section">
                <div className="rea-new-nav-user-actions d-flex justify-content-end align-items-center">
                  <button className="rea-new-nav-cta-button ms-3">
                    <span className="rea-new-nav-cta-text">Get Started</span>
                    <svg className="rea-new-nav-cta-icon" viewBox="0 0 24 24">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button - Right on mobile */}
            <div className="col-6 d-md-none text-end">
              <div className="rea-new-nav-mobile-toggle">
                <button 
                  className="rea-new-nav-mobile-btn"
                  onClick={() => setReaNewNavMenuOpen(!reaNewNavMenuOpen)}
                >
                  <div className="rea-new-nav-mobile-icon">
                    {reaNewNavMenuOpen ? (
                      <>
                        <span className="rea-new-nav-mobile-line rea-new-nav-mobile-line-close-1"></span>
                        <span className="rea-new-nav-mobile-line rea-new-nav-mobile-line-close-2"></span>
                      </>
                    ) : (
                      <>
                        <span className="rea-new-nav-mobile-line"></span>
                        <span className="rea-new-nav-mobile-line rea-new-nav-mobile-line-middle"></span>
                        <span className="rea-new-nav-mobile-line"></span>
                      </>
                    )}
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`rea-new-nav-mobile-menu ${reaNewNavMenuOpen ? 'rea-new-nav-mobile-menu-open' : ''}`}>
        <div className="container-fluid px-4">
          <div className="row">
            <div className="col-12">
              
              {/* Mobile Search */}
              <div className="rea-new-nav-mobile-search mb-4">
                <input
                  type="text"
                  placeholder="Search..."
                  className="rea-new-nav-mobile-search-input w-100"
                />
              </div>

              {/* Mobile Navigation Links */}
              <div className="rea-new-nav-mobile-links mb-4">
                {reaNewNavItems.map((item, index) => (
                  <div key={index} className="rea-new-nav-mobile-link-wrapper mb-2">
                    <a
                      href={item.href}
                      className="rea-new-nav-mobile-link d-flex justify-content-between align-items-center"
                    >
                      <span className="rea-new-nav-mobile-link-text">{item.label}</span>
                      <svg className="rea-new-nav-mobile-link-arrow" viewBox="0 0 24 24">
                        <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/>
                      </svg>
                    </a>
                  </div>
                ))}
              </div>

              {/* Mobile User Actions */}
              <div className="rea-new-nav-mobile-actions">
                <div className="rea-new-nav-mobile-user d-flex align-items-center mb-4">
                  <div className="rea-new-nav-mobile-user-avatar flex-shrink-0 me-3">
                    <span className="rea-new-nav-mobile-user-initials">JD</span>
                  </div>
                  <div className="rea-new-nav-mobile-user-details flex-grow-1">
                    <span className="rea-new-nav-mobile-user-name d-block">John Doe</span>
                    <span className="rea-new-nav-mobile-user-email d-block">john@example.com</span>
                  </div>
                </div>

                <div className="rea-new-nav-mobile-buttons">
                  <button className="rea-new-nav-mobile-action-btn rea-new-nav-mobile-notifications d-flex justify-content-between align-items-center w-100 mb-3">
                    <div className="d-flex align-items-center">
                      <svg className="rea-new-nav-mobile-action-icon me-2" viewBox="0 0 24 24">
                        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
                      </svg>
                      Notifications
                    </div>
                    <span className="rea-new-nav-mobile-notification-count">3</span>
                  </button>

                  <button className="rea-new-nav-mobile-action-btn rea-new-nav-mobile-cart d-flex justify-content-between align-items-center w-100 mb-3">
                    <div className="d-flex align-items-center">
                      <svg className="rea-new-nav-mobile-action-icon me-2" viewBox="0 0 24 24">
                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                      </svg>
                      Cart
                    </div>
                    <span className="rea-new-nav-mobile-cart-count">5</span>
                  </button>

                  <button className="rea-new-nav-mobile-cta d-flex justify-content-between align-items-center w-100">
                    Get Started Free
                    <svg className="rea-new-nav-mobile-cta-icon" viewBox="0 0 24 24">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}