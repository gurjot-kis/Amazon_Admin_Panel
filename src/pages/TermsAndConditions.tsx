import { Link } from "react-router-dom";
import "../styles/TermsAndConditions.css";

const TermsAndConditions = () => {
  return (
    <div className="em-terms-wrapper">
      {/* Public Top Navigation */}
      <header className="em-terms-navbar">
        <div className="em-terms-container em-terms-nav-inner">
          <Link to="/about-us" className="em-terms-brand">
            <div className="em-terms-logo-badge">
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
            <span className="em-terms-brand-name">
              <span className="em-terms-brand-blue">Ever</span>Mart
            </span>
          </Link>

          <nav className="em-terms-nav-links">
            <Link to="/about-us" className="em-terms-link">
              About Us
            </Link>
            <Link to="/contact-us" className="em-terms-link">
              Contact Us
            </Link>
            <Link to="/privacy-policy" className="em-terms-link">
              Privacy
            </Link>
            <Link to="/login" className="em-terms-btn-primary">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="em-terms-hero">
        <div className="em-terms-container">
          <span className="em-terms-pill">Legal Agreement</span>
          <h1 className="em-terms-hero-title">Terms &amp; Conditions</h1>
          <p className="em-terms-hero-subtitle">
            Please read these Terms and Conditions carefully before subscribing
            to or using the EverMart store management platform operated by
            Krishna Innovative Software Pvt. Ltd.
          </p>
          <p className="em-terms-updated">Last Updated: December 2026</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="em-terms-container em-terms-main">
        <article className="em-terms-card">
          <section className="em-terms-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              These Terms &amp; Conditions (&ldquo;Terms&rdquo;) constitute a
              legally binding agreement between you (&ldquo;Merchant&rdquo;,
              &ldquo;Admin&rdquo;, &ldquo;Vendor&rdquo;, or &ldquo;User&rdquo;)
              and <strong>Krishna Innovative Software Pvt. Ltd.</strong>{" "}
              (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;), governing your access to and use of the{" "}
              <strong>EverMart</strong> web application, Admin Dashboard, Vendor
              Dashboard, and related store digitalization services
              (collectively, the &ldquo;Platform&rdquo;).
            </p>
            <p>
              By creating an account, purchasing a subscription plan, or
              accessing any dashboard on EverMart, you acknowledge that you have
              read, understood, and agree to be bound by these Terms.
            </p>
          </section>

          <section className="em-terms-section">
            <h2>2. Scope of Service</h2>
            <p>
              EverMart is a Software-as-a-Service (SaaS) e-commerce store
              management solution designed to help offline retail and wholesale
              businesses digitalize their operations online. Under an active
              subscription, the Company provides:
            </p>
            <ul>
              <li>
                <strong>Store Admin Dashboard:</strong> Tools for subscribed
                store owners to configure store settings, manage product
                catalogs, monitor orders, configure delivery parameters, and
                view store analytics.
              </li>
              <li>
                <strong>Vendor Creation &amp; Vendor Dashboard:</strong>{" "}
                Capability for Store Admins to create and manage sub-vendor
                accounts, granting each vendor isolated dashboard access to list
                products and fulfill assigned orders.
              </li>
              <li>
                <strong>Cloud Hosting &amp; Maintenance:</strong> Ongoing
                platform availability, security updates, and technical support
                in accordance with your subscribed plan.
              </li>
            </ul>
          </section>

          <section className="em-terms-section">
            <h2>3. Account Registration &amp; Role Responsibilities</h2>
            <ul>
              <li>
                <strong>Accurate Information:</strong> You agree to provide
                valid business, contact, and tax/KYC details during registration
                and keep them updated.
              </li>
              <li>
                <strong>Credential Security:</strong> Admins and Vendors are
                strictly responsible for safeguarding their login credentials
                and all activities occurring under their respective dashboard
                accounts.
              </li>
              <li>
                <strong>Admin Oversight of Vendors:</strong> Store Admins who
                create Vendor accounts are responsible for verifying their
                onboarded vendors and ensuring that all vendors comply with
                these Terms and applicable laws.
              </li>
            </ul>
          </section>

          <section className="em-terms-section">
            <h2>4. Subscriptions, Fees &amp; Payments</h2>
            <p>
              Access to the EverMart platform requires an active paid
              subscription plan selected at the time of onboarding or renewal.
            </p>
            <ul>
              <li>
                <strong>Billing Cycle:</strong> Subscription fees are billed in
                advance on a monthly, quarterly, or annual basis depending on
                your chosen plan.
              </li>
              <li>
                <strong>Payment Processing:</strong> All subscription payments
                are processed securely through authorized third-party payment
                gateways (such as Razorpay). Applicable taxes, including Goods
                and Services Tax (GST), will be charged as per Indian tax
                regulations.
              </li>
              <li>
                <strong>Non-Payment &amp; Suspension:</strong> Failure to renew
                a subscription upon expiration may result in temporary
                suspension of Admin and Vendor dashboard access until
                outstanding dues are cleared.
              </li>
              <li>
                <strong>Cancellations &amp; Refunds:</strong> Subscription
                cancellations and refund eligibility are governed by our{" "}
                <Link to="/refund-policy">
                  Cancellation &amp; Refund Policy
                </Link>
                .
              </li>
            </ul>
          </section>

          <section className="em-terms-section">
            <h2>5. Merchant Content &amp; Prohibited Activities</h2>
            <p>
              Merchants and Vendors retain full ownership of the product
              listings, images, pricing, and store data uploaded to their
              dashboards. However, you agree not to use EverMart to:
            </p>
            <ul>
              <li>
                Sell counterfeit, illegal, restricted, or hazardous goods
                prohibited under Indian law.
              </li>
              <li>
                Infringe upon third-party trademarks, copyrights, or
                intellectual property rights.
              </li>
              <li>
                Attempt to reverse-engineer, disrupt, scrape, or compromise the
                security and infrastructure of the EverMart platform.
              </li>
            </ul>
            <p>
              Krishna Innovative Software Pvt. Ltd. acts solely as a technology
              service provider and is not a party to transactions conducted
              between Store Admins, Vendors, and their end retail customers.
            </p>
          </section>

          <section className="em-terms-section">
            <h2>6. Intellectual Property Rights</h2>
            <p>
              All software source code, dashboard interfaces, designs, logos,
              trademarks, and documentation associated with{" "}
              <strong>EverMart</strong> are the exclusive intellectual property
              of <strong>Krishna Innovative Software Pvt. Ltd.</strong> Your
              subscription grants a limited, non-exclusive, non-transferable
              license to use the Platform during your active subscription term.
            </p>
          </section>

          <section className="em-terms-section">
            <h2>7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Krishna
              Innovative Software Pvt. Ltd. shall not be liable for any
              indirect, incidental, special, or consequential damages—including
              loss of revenue, business interruption, or data loss arising from
              third-party network outages or unauthorized account access. Our
              total aggregate liability under any claim shall not exceed the
              subscription fees paid by you during the three (3) months
              preceding the event giving rise to the claim.
            </p>
          </section>

          <section className="em-terms-section">
            <h2>8. Termination</h2>
            <p>
              We reserve the right to suspend or terminate any Admin or Vendor
              account that violates these Terms, engages in fraudulent activity,
              or misuses the Platform. Upon termination, your right to access
              the dashboards ceases immediately.
            </p>
          </section>

          <section className="em-terms-section">
            <h2>9. Governing Law &amp; Dispute Resolution</h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of India. Any disputes arising out of or relating to
              these Terms or the use of EverMart shall be subject to the
              exclusive jurisdiction of the competent courts in{" "}
              <strong>
                Sahibzada Ajit Singh Nagar (Mohali), Punjab, India
              </strong>
              .
            </p>
          </section>

          <section className="em-terms-section em-terms-contact-box">
            <h2>10. Contact Information</h2>
            <p>
              If you have any questions regarding these Terms &amp; Conditions,
              please contact us at:
            </p>
            <div className="em-terms-contact-details">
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
      <footer className="em-terms-footer">
        <div className="em-terms-container em-terms-footer-inner">
          <p className="em-terms-copyright">
            &copy; {new Date().getFullYear()} Krishna Innovative Software Pvt.
            Ltd. All rights reserved.
          </p>
          <div className="em-terms-footer-links">
            <Link to="/about-us">About Us</Link>
            <Link to="/contact-us">Contact Us</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/refund-policy">Cancellation &amp; Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TermsAndConditions;
