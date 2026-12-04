import { Link } from "react-router-dom";
import "../styles/AboutUs.css";

const AboutUs = () => {
  return (
    <div className="em-about-wrapper">
      {/* Public Top Navigation */}
      <header className="em-about-navbar">
        <div className="em-about-container em-about-nav-inner">
          <div className="em-about-brand">
            <div className="em-about-logo-badge">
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
            <span className="em-about-brand-name">
              <span className="em-about-brand-blue">Ever</span>Mart
            </span>
          </div>

          <nav className="em-about-nav-links">
            <a href="#how-it-works" className="em-about-link">
              Platform
            </a>
            <a href="#company" className="em-about-link">
              Parent Company
            </a>
            <a href="#contact" className="em-about-link">
              Contact
            </a>
            {/* <Link to="/login" className="em-about-btn-primary">
              Sign In
            </Link> */}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="em-about-hero">
        <div className="em-about-container">
          <span className="em-about-pill">
            A Product by Krishna Innovative Software Pvt. Ltd.
          </span>
          <h1 className="em-about-hero-title">
            Empowering Offline Stores to Scale Online
          </h1>
          <p className="em-about-hero-subtitle">
            EverMart is a subscription-based e-commerce store management
            platform designed to help brick-and-mortar businesses transition
            seamlessly into digital commerce with dedicated Admin and Vendor
            dashboards.
          </p>
        </div>
      </section>

      {/* Main Content Card */}
      <main className="em-about-container em-about-main">
        {/* Section 1: What We Do & Subscription Model */}
        <section id="how-it-works" className="em-about-card">
          <div className="em-about-section-header">
            <h2>Our Store Digitalization Service</h2>
            <p>
              Built for retail entrepreneurs, wholesalers, and multi-vendor
              store owners who want complete control over their online
              storefront without technical overhead.
            </p>
          </div>

          <div className="em-about-grid-3">
            <div className="em-about-feature-box">
              <div className="em-about-icon-box">01</div>
              <h3>Subscription-Based Onboarding</h3>
              <p>
                Merchants subscribe to a transparent, tiered software plan to
                launch and operate their own digital storefront, product
                catalog, and order management system online.
              </p>
            </div>

            <div className="em-about-feature-box">
              <div className="em-about-icon-box">02</div>
              <h3>Centralized Admin Dashboard</h3>
              <p>
                Store owners receive full administrative access to manage store
                settings, inventory categories, pricing, promotions, customer
                orders, and real-time sales analytics.
              </p>
            </div>

            <div className="em-about-feature-box">
              <div className="em-about-icon-box">03</div>
              <h3>Multi-Vendor Management</h3>
              <p>
                Admins can create and onboard individual vendor accounts under
                their store ecosystem—giving each vendor dedicated dashboard
                access to manage their own products and fulfillment.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: About Parent Company (KISWorks) */}
        <section id="company" className="em-about-card">
          <div className="em-about-company-split">
            <div className="em-about-company-info">
              <span className="em-about-eyebrow">OWNED &amp; OPERATED BY</span>
              <h2>Krishna Innovative Software Pvt. Ltd.</h2>
              <p>
                <strong>
                  Krishna Innovative Software Pvt. Ltd. (KISWorks)
                </strong>{" "}
                is an established software product engineering and digital
                transformation company headquartered in Mohali, India. With
                nearly two decades of technology expertise, KIS builds scalable
                web, mobile, and SaaS platforms for businesses worldwide.
              </p>
              <p>
                Our mission is to serve as a trusted technology
                partner—delivering reliable, custom-engineered products that
                help businesses maximize their operational potential and grow
                sustainably in digital markets.
              </p>
              <a
                href="https://www.kisworks.com/about"
                target="_blank"
                rel="noopener noreferrer"
                className="em-about-text-link"
              >
                Learn more about Krishna Innovative Software Pvt. Ltd. &rarr;
              </a>
            </div>

            <div className="em-about-values-panel">
              <h3>Our Core Principles</h3>
              <ul className="em-about-values-list">
                <li>
                  <strong>Trust &amp; Reliability:</strong> Building
                  long-standing partnerships backed by secure infrastructure and
                  high uptime.
                </li>
                <li>
                  <strong>Transparency:</strong> Clear subscription billing,
                  honest communication, and straightforward operational
                  workflows.
                </li>
                <li>
                  <strong>Tech-Driven Growth:</strong> Modern cloud architecture
                  that simplifies inventory, vendor coordination, and order
                  tracking.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> End-to-end assistance from
                  store setup to day-to-day dashboard operations.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Registered Business & Contact Information (Required for Razorpay Verification) */}
        <section
          id="contact"
          className="em-about-card em-about-compliance-card"
        >
          <div className="em-about-compliance-grid">
            <div>
              <h3>Business &amp; Support Details</h3>
              <p className="em-about-muted">
                For subscription inquiries, technical support, or billing
                assistance, reach out to our official team:
              </p>
            </div>

            <div className="em-about-contact-details">
              <div className="em-about-detail-item">
                <span className="em-about-detail-label">Legal Entity Name</span>
                <span className="em-about-detail-value">
                  Krishna Innovative Software Pvt. Ltd.
                </span>
              </div>
              <div className="em-about-detail-item">
                <span className="em-about-detail-label">Registered Office</span>
                <span className="em-about-detail-value">
                  F-146, Industrial Area, Mohali, Punjab, India
                </span>
              </div>
              <div className="em-about-detail-item">
                <span className="em-about-detail-label">Official Email</span>
                <span className="em-about-detail-value">
                  <a href="mailto:info@krishnais.com">info@krishnais.com</a>
                </span>
              </div>
              <div className="em-about-detail-item">
                <span className="em-about-detail-label">Phone Support</span>
                <span className="em-about-detail-value">
                  <a href="tel:+911724676333">+91 (0172) 467-6333</a>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Mandatory Policy Links */}
      <footer className="em-about-footer">
        <div className="em-about-container em-about-footer-inner">
          <p className="em-about-copyright">
            &copy; {new Date().getFullYear()} Krishna Innovative Software Pvt.
            Ltd. All rights reserved.
          </p>
          <div className="em-about-footer-links">
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/refund-policy">Cancellation &amp; Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
