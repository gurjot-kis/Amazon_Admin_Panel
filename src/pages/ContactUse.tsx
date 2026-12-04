import { Link } from "react-router-dom";
import "../styles/ContactUs.css";

const ContactUs = () => {
  return (
    <div className="em-contact-wrapper">
      {/* Public Top Navigation */}
      <header className="em-contact-navbar">
        <div className="em-contact-container em-contact-nav-inner">
          <Link to="/about-us" className="em-contact-brand">
            <div className="em-contact-logo-badge">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
            </div>
            <span className="em-contact-brand-name">
              <span className="em-contact-brand-blue">Ever</span>Mart
            </span>
          </Link>

          <nav className="em-contact-nav-links">
            <Link to="/about-us" className="em-contact-link">
              About Us
            </Link>
            <Link to="/terms-and-conditions" className="em-contact-link">
              Terms
            </Link>
            <Link to="/privacy-policy" className="em-contact-link">
              Privacy
            </Link>
            <Link to="/login" className="em-contact-btn-primary">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="em-contact-hero">
        <div className="em-contact-container">
          <span className="em-contact-pill">
            Customer &amp; Merchant Support
          </span>
          <h1 className="em-contact-hero-title">Contact Us</h1>
          <p className="em-contact-hero-subtitle">
            For questions regarding store subscriptions, Admin &amp; Vendor
            dashboard access, or billing support, reach out to Krishna
            Innovative Software Pvt. Ltd. using our official contact details
            below.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="em-contact-container em-contact-main">
        {/* Direct Contact Channels Grid */}
        <section className="em-contact-card">
          <div className="em-contact-section-header">
            <h2>Official Support &amp; Business Channels</h2>
            <p>
              EverMart is owned and operated by{" "}
              <strong>Krishna Innovative Software Pvt. Ltd.</strong> Our support
              team assists merchants and vendors Monday through Saturday, 10:00
              AM – 6:30 PM IST.
            </p>
          </div>

          <div className="em-contact-cards-grid">
            {/* Email Support */}
            <div className="em-contact-channel-box">
              <div className="em-contact-icon-circle">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3>Email Support</h3>
              <p className="em-contact-channel-desc">
                For subscription queries, technical assistance, and billing
                support:
              </p>
              <a
                href="mailto:info@krishnais.com"
                className="em-contact-channel-link"
              >
                info@krishnais.com
              </a>
            </div>

            {/* Phone Support */}
            <div className="em-contact-channel-box">
              <div className="em-contact-icon-circle">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3>Phone Support</h3>
              <p className="em-contact-channel-desc">
                Speak directly with our support desk during business hours:
              </p>
              <a href="tel:+911724676333" className="em-contact-channel-link">
                +91 (0172) 467-6333
              </a>
            </div>

            {/* Registered Office */}
            <div className="em-contact-channel-box">
              <div className="em-contact-icon-circle">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <h3>Registered Office Address</h3>
              <p className="em-contact-address">
                Krishna Innovative Software Pvt. Ltd.
                <br />
                F-146, Phase 8B, Industrial Area,
                <br />
                Sahibzada Ajit Singh Nagar (Mohali),
                <br />
                Punjab 160059, India
              </p>
            </div>
          </div>
        </section>

        {/* Corporate & Grievance Summary */}
        <section className="em-contact-card em-contact-meta-card">
          <div className="em-contact-meta-grid">
            <div className="em-contact-meta-item">
              <span className="em-contact-meta-label">Legal Entity Name</span>
              <span className="em-contact-meta-value">
                Krishna Innovative Software Pvt. Ltd.
              </span>
            </div>

            <div className="em-contact-meta-item">
              <span className="em-contact-meta-label">Platform Name</span>
              <span className="em-contact-meta-value">
                EverMart (E-Commerce Store Management SaaS)
              </span>
            </div>

            <div className="em-contact-meta-item">
              <span className="em-contact-meta-label">Working Hours</span>
              <span className="em-contact-meta-value">
                Mon – Sat: 10:00 AM – 6:30 PM IST
              </span>
            </div>

            <div className="em-contact-meta-item">
              <span className="em-contact-meta-label">Corporate Website</span>
              <span className="em-contact-meta-value">
                <a
                  href="https://www.kisworks.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.kisworks.com
                </a>
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="em-contact-footer">
        <div className="em-contact-container em-contact-footer-inner">
          <p className="em-contact-copyright">
            &copy; {new Date().getFullYear()} Krishna Innovative Software Pvt.
            Ltd. All rights reserved.
          </p>
          <div className="em-contact-footer-links">
            <Link to="/about-us">About Us</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/refund-policy">Cancellation &amp; Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactUs;
