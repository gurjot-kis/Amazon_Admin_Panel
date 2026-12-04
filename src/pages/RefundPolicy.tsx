import { Link } from "react-router-dom";
import "../styles/RefundPolicy.css";

const RefundPolicy = () => {
  return (
    <div className="em-refund-wrapper">
      {/* Public Top Navigation */}
      <header className="em-refund-navbar">
        <div className="em-refund-container em-refund-nav-inner">
          <Link to="/about-us" className="em-refund-brand">
            <div className="em-refund-logo-badge">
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
            <span className="em-refund-brand-name">
              <span className="em-refund-brand-blue">Ever</span>Mart
            </span>
          </Link>

          <nav className="em-refund-nav-links">
            <Link to="/about-us" className="em-refund-link">
              About Us
            </Link>
            <Link to="/contact-us" className="em-refund-link">
              Contact Us
            </Link>
            <Link to="/terms-and-conditions" className="em-refund-link">
              Terms
            </Link>
            <Link to="/login" className="em-refund-btn-primary">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="em-refund-hero">
        <div className="em-refund-container">
          <span className="em-refund-pill">
            Billing &amp; Subscription Policy
          </span>
          <h1 className="em-refund-hero-title">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="em-refund-hero-subtitle">
            Transparent guidelines on subscription cancellations, refund
            eligibility, duplicate payment resolution, and settlement timelines
            for EverMart operated by Krishna Innovative Software Pvt. Ltd.
          </p>
          <p className="em-refund-updated">Last Updated: December 2026</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="em-refund-container em-refund-main">
        <article className="em-refund-card">
          <section className="em-refund-section">
            <h2>1. Overview</h2>
            <p>
              This Cancellation &amp; Refund Policy applies to all subscription
              plans purchased for <strong>EverMart</strong>, a store
              digitalization and management platform owned and operated by{" "}
              <strong>Krishna Innovative Software Pvt. Ltd.</strong>{" "}
              (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;).
            </p>
            <p>
              Because EverMart provides immediate digital access to Admin and
              Vendor dashboards, store setup tools, and cloud hosting upon
              subscription activation, all billing and refund requests are
              handled in accordance with the terms below.
            </p>
          </section>

          <section className="em-refund-section">
            <h2>2. Subscription Cancellation</h2>
            <ul>
              <li>
                <strong>How to Request Cancellation:</strong> A Store Admin may
                request cancellation of an active subscription by emailing{" "}
                <a href="mailto:info@krishnais.com">info@krishnais.com</a> or
                calling <a href="tel:+911724676333">+91 (0172) 467-6333</a> from
                their registered account email address.
              </li>
              <li>
                <strong>Effective Date of Cancellation:</strong> Once cancelled,
                your subscription will not renew for the subsequent billing
                cycle. Unless otherwise specified due to a policy violation,
                dashboard access remains available until the end of the current
                paid billing period.
              </li>
              <li>
                <strong>Vendor Accounts:</strong> Cancelling a Store Admin
                subscription automatically deactivates access to associated
                Vendor accounts created under that store at the end of the
                active billing term.
              </li>
            </ul>
          </section>

          <section className="em-refund-section">
            <h2>3. Refund Eligibility</h2>
            <p>
              Subscription fees paid for active software access are generally
              non-refundable for partial or unused periods once a billing cycle
              has begun. However, a full or partial refund may be approved in
              the following cases:
            </p>
            <ul>
              <li>
                <strong>Duplicate Payment:</strong> You were charged more than
                once for the same subscription order due to a technical or
                payment gateway error.
              </li>
              <li>
                <strong>Failed Activation with Debited Amount:</strong> Your
                payment was deducted, but the subscription plan or dashboard
                access was not provisioned and cannot be resolved within 48
                hours.
              </li>
              <li>
                <strong>Billing Amount Discrepancy:</strong> You were
                overcharged compared to the published plan price and applicable
                taxes at checkout.
              </li>
            </ul>
          </section>

          <section className="em-refund-section">
            <h2>4. Non-Refundable Scenarios</h2>
            <ul>
              <li>
                Unused days remaining in a monthly, quarterly, or annual
                subscription cycle after voluntary cancellation.
              </li>
              <li>
                Subscriptions where the Admin and Vendor dashboards were
                actively used during the billing period.
              </li>
              <li>
                Accounts suspended or terminated due to a breach of our{" "}
                <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>{" "}
                or unlawful activity.
              </li>
            </ul>
          </section>

          <section className="em-refund-section">
            <h2>5. Refund Request &amp; Settlement Timeline</h2>
            <ul>
              <li>
                <strong>Request Window:</strong> Eligible refund claims must be
                submitted within <strong>7 calendar days</strong> of the
                transaction date, along with your registered email address and
                payment/order ID.
              </li>
              <li>
                <strong>Review &amp; Approval:</strong> Our billing team reviews
                and responds to refund requests within{" "}
                <strong>2 to 3 business days</strong>.
              </li>
              <li>
                <strong>Processing Time:</strong> Once approved, refunds are
                initiated back to the original payment method (such as UPI,
                credit/debit card, or net banking via Razorpay) within{" "}
                <strong>5 to 7 business days</strong>. Actual credit reflection
                in your bank or card statement depends on your issuing bank or
                payment provider.
              </li>
            </ul>
          </section>

          <section className="em-refund-section em-refund-contact-box">
            <h2>6. Billing &amp; Refund Support Contact</h2>
            <p>
              For assistance with subscription cancellations, invoices, or
              refund status, please contact:
            </p>
            <div className="em-refund-contact-details">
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
      <footer className="em-refund-footer">
        <div className="em-refund-container em-refund-footer-inner">
          <p className="em-refund-copyright">
            &copy; {new Date().getFullYear()} Krishna Innovative Software Pvt.
            Ltd. All rights reserved.
          </p>
          <div className="em-refund-footer-links">
            <Link to="/about-us">About Us</Link>
            <Link to="/contact-us">Contact Us</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RefundPolicy;
