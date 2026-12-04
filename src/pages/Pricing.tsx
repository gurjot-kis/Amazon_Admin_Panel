import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Pricing.css";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState("monthly"); // 'monthly' | 'annual'

  const plans = [
    {
      name: "Starter Store",
      tagline:
        "Ideal for single offline retail shops going online for the first time.",
      monthlyPrice: 999,
      annualPrice: 9990,
      popular: false,
      features: [
        "1 Dedicated Store Admin Dashboard",
        "Up to 2 Vendor Accounts & Dashboards",
        "Up to 500 Active Product Listings",
        "Order, Inventory & Delivery Zone Management",
        "Basic Sales & Revenue Reports",
        "Standard Email & Ticket Support",
      ],
    },
    {
      name: "Growth Multi-Vendor",
      tagline:
        "Built for growing stores managing multiple suppliers and product lines.",
      monthlyPrice: 2499,
      annualPrice: 24990,
      popular: true,
      features: [
        "1 Dedicated Store Admin Dashboard",
        "Up to 10 Vendor Accounts & Dashboards",
        "Up to 5,000 Active Product Listings",
        "Coupon, Discount & Wallet Management",
        "Geospatial Store Setup & Delivery Time Estimates",
        "Priority Email & Phone Support",
      ],
    },
    {
      name: "Enterprise Scale",
      tagline:
        "Complete control for high-volume retail chains and multi-vendor marketplaces.",
      monthlyPrice: 4999,
      annualPrice: 49990,
      popular: false,
      features: [
        "1 Dedicated Store Admin Dashboard",
        "Unlimited Vendor Accounts & Dashboards",
        "Unlimited Product & Variant Listings",
        "Advanced Store Analytics & Custom Banners",
        "Dedicated Onboarding & Account Assistance",
        "24/7 Priority Technical Support",
      ],
    },
  ];

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat("en-IN").format(amount);
  };

  return (
    <div className="em-pricing-wrapper">
      {/* Public Top Navigation */}
      <header className="em-pricing-navbar">
        <div className="em-pricing-container em-pricing-nav-inner">
          <Link to="/about-us" className="em-pricing-brand">
            <div className="em-pricing-logo-badge">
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
            <span className="em-pricing-brand-name">
              <span className="em-pricing-brand-blue">Ever</span>Mart
            </span>
          </Link>

          <nav className="em-pricing-nav-links">
            <Link to="/about-us" className="em-pricing-link">
              About Us
            </Link>
            <Link to="/contact-us" className="em-pricing-link">
              Contact Us
            </Link>
            <Link to="/terms-and-conditions" className="em-pricing-link">
              Terms
            </Link>
            <Link to="/login" className="em-pricing-btn-primary">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="em-pricing-hero">
        <div className="em-pricing-container">
          <span className="em-pricing-pill">
            Transparent SaaS Subscriptions
          </span>
          <h1 className="em-pricing-hero-title">
            Simple, Predictable Pricing for Your Store
          </h1>
          <p className="em-pricing-hero-subtitle">
            Digitalize your offline store with dedicated Admin and Vendor
            dashboards. Zero setup fees, zero hidden charges—pay only for your
            chosen subscription plan.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="em-pricing-toggle-wrap">
            <button
              type="button"
              className={`em-pricing-toggle-btn ${
                billingCycle === "monthly" ? "is-active" : ""
              }`}
              onClick={() => setBillingCycle("monthly")}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              className={`em-pricing-toggle-btn ${
                billingCycle === "annual" ? "is-active" : ""
              }`}
              onClick={() => setBillingCycle("annual")}
            >
              Annual Billing{" "}
              <span className="em-pricing-save-badge">Save 2 Months</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="em-pricing-container em-pricing-main">
        {/* Pricing Plans Grid */}
        <div className="em-pricing-grid">
          {plans.map((plan) => {
            const activePrice =
              billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;

            return (
              <div
                key={plan.name}
                className={`em-pricing-plan-card ${
                  plan.popular ? "is-popular" : ""
                }`}
              >
                {plan.popular && (
                  <div className="em-pricing-popular-tag">Most Popular</div>
                )}

                <div className="em-pricing-plan-header">
                  <h2>{plan.name}</h2>
                  <p className="em-pricing-plan-tagline">{plan.tagline}</p>
                </div>

                <div className="em-pricing-price-block">
                  <div className="em-pricing-price-row">
                    <span className="em-pricing-currency">&#8377;</span>
                    <span className="em-pricing-amount">
                      {formatINR(activePrice)}
                    </span>
                    <span className="em-pricing-period">
                      / {billingCycle === "monthly" ? "month" : "year"}
                    </span>
                  </div>
                  <p className="em-pricing-tax-note">
                    + 18% GST applicable as per Indian tax laws
                  </p>
                </div>

                <ul className="em-pricing-features-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="em-pricing-check">&#10003;</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="em-pricing-plan-footer">
                  <Link
                    to="/login"
                    className={
                      plan.popular
                        ? "em-pricing-plan-btn-primary"
                        : "em-pricing-plan-btn-outline"
                    }
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Billing & Subscription Disclosure Card (Required for Razorpay Verification) */}
        <section className="em-pricing-disclosure-card">
          <h2>Subscription &amp; Billing Disclosures</h2>
          <div className="em-pricing-disclosure-grid">
            <div className="em-pricing-disclosure-item">
              <h3>Instant Dashboard Activation</h3>
              <p>
                Upon successful subscription payment, your Store Admin Dashboard
                is activated immediately, allowing you to configure your store
                and create Vendor accounts right away.
              </p>
            </div>

            <div className="em-pricing-disclosure-item">
              <h3>Taxes &amp; Invoicing</h3>
              <p>
                All listed prices are in Indian Rupees (INR) and exclude 18%
                Goods and Services Tax (GST). A valid GST tax invoice is issued
                by <strong>Krishna Innovative Software Pvt. Ltd.</strong> for
                every payment.
              </p>
            </div>

            <div className="em-pricing-disclosure-item">
              <h3>Upgrades &amp; Renewals</h3>
              <p>
                Store Admins can upgrade to a higher tier at any time to unlock
                additional vendor seats and product limits. Cancellations and
                refunds are governed by our{" "}
                <Link to="/refund-policy">
                  Cancellation &amp; Refund Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="em-pricing-footer">
        <div className="em-pricing-container em-pricing-footer-inner">
          <p className="em-pricing-copyright">
            &copy; {new Date().getFullYear()} Krishna Innovative Software Pvt.
            Ltd. All rights reserved.
          </p>
          <div className="em-pricing-footer-links">
            <Link to="/about-us">About Us</Link>
            <Link to="/contact-us">Contact Us</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/refund-policy">Cancellation &amp; Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Pricing;
