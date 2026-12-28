import { Link } from "react-router-dom";
import "../styles/PrivacyPolicy.css";
// import speedyLogo from "../assets/speedy_logo.png";

const PrivacyPolicy = () => {
  return (
    <div className="em-privacy-wrapper">
      {/* Public Top Navigation */}
      <header className="em-privacy-navbar">
        <div className="em-privacy-container em-privacy-nav-inner">
          <Link to="/about-us" className="em-privacy-brand">
            {/* <div className="em-privacy-logo-badge"> */}
              {/* <svg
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
              </svg> */}
                {/* <img
                    src={speedyLogo}
                    alt="Speedyy Logo"
                    className="em-privacy-logo"
                  /> */}
            {/* </div> */}
            <span className="em-privacy-brand-name">
              <span className="em-privacy-brand-blue">Speedyy</span>
            </span>
          </Link>

          <nav className="em-privacy-nav-links">
            <Link to="/about-us" className="em-privacy-link">
              About Us
            </Link>
            <Link to="/contact-us" className="em-privacy-link">
              Contact Us
            </Link>
            <Link to="/terms-and-conditions" className="em-privacy-link">
              Terms
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="em-privacy-hero">
        <div className="em-privacy-container">
          <span className="em-privacy-pill">
            Data Protection &amp; Compliance
          </span>
          <h1 className="em-privacy-hero-title">Privacy Policy</h1>
          <p className="em-privacy-hero-subtitle">
            This Privacy Policy explains how Krishna Innovative Software Pvt.
            Ltd. collects, uses, stores, and protects information on the
            Speedyy store management platform.
          </p>
          <p className="em-privacy-updated">Last Updated: December 2026</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="em-privacy-container em-privacy-main">
        <article className="em-privacy-card">
          <section className="em-privacy-section">
            <h2>1. Overview &amp; Scope</h2>
            <p>
              <strong>Krishna Innovative Software Pvt. Ltd.</strong>{" "}
              (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;) operates <strong>Speedyy</strong>, a
              subscription-based e-commerce store management platform enabling
              merchants to digitalize their offline stores with dedicated Admin
              and Vendor dashboards.
            </p>
            <p>
              We respect your privacy and are committed to safeguarding personal
              and business information processed through our platform in
              accordance with applicable Indian laws, including the Information
              Technology Act, 2000, and the Digital Personal Data Protection
              Act, 2023.
            </p>
          </section>

          <section className="em-privacy-section">
            <h2>2. Information We Collect</h2>
            <p>
              Depending on your role and interaction with Speedyy, we may
              collect the following categories of information:
            </p>
            <ul>
              <li>
                <strong>Account &amp; Business Details:</strong> Full name,
                business or store name, email address, phone number,
                billing/registered address, GST/tax details, and role
                credentials (Admin or Vendor).
              </li>
              <li>
                <strong>Store &amp; Operational Data:</strong> Product listings,
                pricing, inventory records, vendor profiles created by Store
                Admins, order statuses, and store configuration settings.
              </li>
              <li>
                <strong>Subscription &amp; Payment Metadata:</strong>{" "}
                Subscription plan selection, billing history, invoice status,
                and payment transaction references. Full card numbers, UPI PINs,
                or net-banking credentials are handled directly by our PCI-DSS
                compliant payment gateway partners (such as Razorpay) and are
                not stored on our servers.
              </li>
              <li>
                <strong>Technical &amp; Usage Logs:</strong> IP address, browser
                type, device information, session timestamps, and
                error/diagnostic logs used to maintain platform security and
                reliability.
              </li>
            </ul>
          </section>

          <section className="em-privacy-section">
            <h2>3. How We Use Collected Information</h2>
            <p>
              We use collected information strictly for legitimate business
              operations:
            </p>
            <ul>
              <li>
                Provisioning and maintaining Admin and Vendor dashboard accounts
                and store digitalization services.
              </li>
              <li>
                Processing subscription activations, renewals, invoices, and
                support requests.
              </li>
              <li>
                Authenticating users, preventing fraud or unauthorized access,
                and enforcing platform security.
              </li>
              <li>
                Improving dashboard performance, reliability, and user
                experience.
              </li>
              <li>
                Complying with legal, accounting, tax, and regulatory
                obligations.
              </li>
            </ul>
          </section>

          <section className="em-privacy-section">
            <h2>4. Data Sharing &amp; Third-Party Service Providers</h2>
            <p>
              We do not sell or rent personal data to third parties. Information
              may be shared only in the following circumstances:
            </p>
            <ul>
              <li>
                <strong>Payment &amp; Infrastructure Partners:</strong> With
                trusted service providers such as payment processors (e.g.,
                Razorpay), cloud hosting providers, and communication services
                strictly as required to deliver the Platform.
              </li>
              <li>
                <strong>Store Admin &amp; Vendor Hierarchy:</strong> Data
                entered within a store workspace is accessible according to role
                permissions configured by the Store Admin and Platform rules.
              </li>
              <li>
                <strong>Legal &amp; Compliance Requirements:</strong> When
                required by applicable law, court order, or
                government/regulatory authority.
              </li>
            </ul>
          </section>

          <section className="em-privacy-section">
            <h2>5. Data Security &amp; Retention</h2>
            <p>
              We implement reasonable administrative, technical, and physical
              safeguards—such as access controls, encrypted transport
              (HTTPS/TLS), and authenticated sessions—to protect data against
              unauthorized access, alteration, or disclosure.
            </p>
            <p>
              We retain account and transaction information for as long as your
              subscription remains active or as needed to provide services,
              resolve disputes, and satisfy statutory accounting and legal
              retention periods.
            </p>
          </section>

          <section className="em-privacy-section">
            <h2>6. Cookies &amp; Local Storage</h2>
            <p>
              Speedyy uses essential browser cookies, session storage, or local
              storage to keep authenticated sessions active, remember interface
              preferences, and ensure smooth navigation across public and
              dashboard routes. Disabling essential storage may affect login or
              dashboard functionality.
            </p>
          </section>

          <section className="em-privacy-section">
            <h2>7. Your Rights &amp; Choices</h2>
            <p>
              Subject to applicable law and subscription obligations, you may
              request to review, update, or correct your account details, or
              contact us with questions regarding your data or account closure
              by reaching out to our support team.
            </p>
          </section>

          <section className="em-privacy-section">
            <h2>8. Policy Updates</h2>
            <p>
              Krishna Innovative Software Pvt. Ltd. may update this Privacy
              Policy from time to time to reflect service enhancements or legal
              changes. The updated version will be posted on this page with a
              revised &ldquo;Last Updated&rdquo; date.
            </p>
          </section>

          <section className="em-privacy-section em-privacy-contact-box">
            <h2>9. Contact &amp; Grievance Redressal</h2>
            <p>
              For privacy inquiries, data requests, or grievances related to
              Speedyy, please contact:
            </p>
            <div className="em-privacy-contact-details">
              <p>
                <strong>Krishna Innovative Software Pvt. Ltd.</strong>
              </p>
              <p>
                F-146, Phase 8B, Industrial Area, Mohali, Punjab 160059, India
              </p>
              <p>
                Email:{" "}
                <a href="mailto:info@krishnais.com">info@krishnais.com</a> |
                Phone: <a href="tel:+911724676333">+91 (0172) 467-6333</a>
              </p>
            </div>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="em-privacy-footer">
        <div className="em-privacy-container em-privacy-footer-inner">
          <p className="em-privacy-copyright">
            &copy; {new Date().getFullYear()} Krishna Innovative Software Pvt.
            Ltd. All rights reserved.
          </p>
          <div className="em-privacy-footer-links">
            <Link to="/about-us">About Us</Link>
            <Link to="/contact-us">Contact Us</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/refund-policy">Cancellation &amp; Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
