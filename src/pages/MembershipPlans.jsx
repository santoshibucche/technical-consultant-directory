
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Check,
  X,
  Crown,
  Zap,
  BriefcaseBusiness,
  ArrowRight,
  Star,
  ShieldCheck,
  Award,
  Building2,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MembershipPlans.css";

const API_URL = "http://localhost:8080/api/payments";

const consultantPlans = [
  {
    id: "standard",
    name: "Standard Member",
    badge: "Standard",
    price: 0,
    yearlyPrice: 0,
    description: "Start your consulting journey.",
    icon: BriefcaseBusiness,
    projects: "0 completed projects",
    features: [
      "Create professional profile",
      "Edit consultant profile",
      "Appear in consultant directory",
      "Add portfolio projects",
      "Consultant dashboard access",
      "Initial homepage featuring",
      "$25 per client lead",
    ],
    unavailable: [
      "Direct messaging",
      "Priority search placement",
      "Unlimited lead access",
    ],
    popular: false,
  },
  {
    id: "verified",
    name: "Verified Consultant",
    badge: "Verified",
    price: 29,
    yearlyPrice: 290,
    description: "Build trust and improve your visibility.",
    icon: ShieldCheck,
    projects: "1–5 completed projects",
    features: [
      "Everything in Standard",
      "Verified membership badge",
      "Higher search placement",
      "Higher Get Matched placement",
      "$5 per client lead",
      "Paid membership benefits",
    ],
    unavailable: ["Direct messaging", "Unlimited lead access"],
    popular: false,
  },
  {
    id: "premium",
    name: "Premium Consultant",
    badge: "Premium",
    price: 59,
    yearlyPrice: 590,
    description: "Get premium visibility and client access.",
    icon: Crown,
    projects: "6–25 completed projects",
    features: [
      "Everything in Verified",
      "Premium membership badge",
      "Priority search placement",
      "Direct client messaging",
      "Premium Get Matched placement",
      "$5 per client lead",
    ],
    unavailable: [
      "Unlimited lead access",
      "Free homepage featuring",
    ],
    popular: true,
  },
  {
    id: "exclusive",
    name: "Exclusive Partner",
    badge: "Exclusive Partner",
    price: 149,
    yearlyPrice: 1490,
    description: "Unlock the highest membership benefits.",
    icon: Award,
    projects: "26 or more completed projects",
    features: [
      "Everything in Premium",
      "Exclusive Partner badge",
      "Highest search placement",
      "Highest Get Matched placement",
      "Chatbot recommendations",
      "Direct client messaging",
      "Unlimited client lead access",
      "No per-lead viewing charges",
      "Free homepage featuring",
    ],
    unavailable: [],
    popular: false,
  },
];

const clientPlans = [
  {
    id: "client-free",
    name: "Client Free",
    badge: "Client",
    price: 0,
    yearlyPrice: 0,
    description: "Start discovering professional consultants.",
    icon: BriefcaseBusiness,
    features: [
      "Browse consultant directory",
      "View public consultant profiles",
      "Basic consultant discovery",
    ],
    unavailable: [
      "Premium business features",
      "Enterprise support",
    ],
    popular: false,
  },
  {
    id: "client-verified",
    name: "Client Verified",
    badge: "Verified Client",
    price: 9,
    yearlyPrice: 90,
    description: "Get started with a verified client account.",
    icon: ShieldCheck,
    features: [
      "Everything in Client Free",
      "Verified Client membership badge",
      "Paid client membership",
    ],
    unavailable: ["Enterprise support"],
    popular: false,
  },
  {
    id: "client-business",
    name: "Client Business",
    badge: "Business Client",
    price: 29,
    yearlyPrice: 290,
    description: "Support your growing business needs.",
    icon: Zap,
    features: [
      "Everything in Client Verified",
      "Business Client membership badge",
      "Business membership level",
    ],
    unavailable: ["Enterprise support"],
    popular: true,
  },
  {
    id: "client-enterprise",
    name: "Client Enterprise",
    badge: "Enterprise Client",
    price: 79,
    yearlyPrice: 790,
    description: "For businesses requiring enterprise-level access.",
    icon: Building2,
    features: [
      "Everything in Client Business",
      "Enterprise Client membership badge",
      "Highest client membership level",
    ],
    unavailable: [],
    popular: false,
  },
];

function MembershipPlans() {
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState("consultant");
  const [billing, setBilling] = useState("monthly");
  const [loadingPlan, setLoadingPlan] = useState("");
  const [error, setError] = useState("");

  const plans =
    accountType === "consultant"
      ? consultantPlans
      : clientPlans;

  const formatPrice = (plan) => {
    const price =
      billing === "yearly" ? plan.yearlyPrice : plan.price;

    return price === 0 ? "Free" : `$${price}`;
  };

  const period = billing === "yearly" ? "/ year" : "/ month";

  const getCurrentUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("techconnectCurrentUser") || "null"
      );
    } catch {
      return null;
    }
  };

  const handlePlanCheckout = async (plan) => {
    setError("");

    const currentUser = getCurrentUser();

    if (!currentUser) {
      navigate("/auth");
      return;
    }

    if (currentUser.role?.toLowerCase() !== accountType) {
      alert(
        `Please login with a ${accountType} account to purchase this plan.`
      );
      return;
    }

    if (plan.price === 0) {
      alert("This is a free plan. No payment is required.");
      navigate(
        accountType === "consultant"
          ? "/consultant-dashboard"
          : "/client-dashboard"
      );
      return;
    }

    setLoadingPlan(plan.id);

    try {
      const response = await fetch(`${API_URL}/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          memberId: currentUser.id,
          memberType: accountType.toUpperCase(),
          planId: plan.id,
          billingCycle: billing,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Unable to create checkout session."
        );
      }

      if (!data.checkoutUrl) {
        throw new Error("Checkout URL was not returned by the server.");
      }

      window.location.assign(data.checkoutUrl);
    } catch (err) {
      setError(err.message || "Payment could not be started.");
      setLoadingPlan("");
    }
  };

  const handleFeaturingCheckout = async () => {
    setError("");

    const currentUser = getCurrentUser();

    if (!currentUser) {
      navigate("/auth");
      return;
    }

    if (currentUser.role?.toLowerCase() !== "consultant") {
      alert("Please login with a consultant account.");
      return;
    }

    setLoadingPlan("featuring");

    try {
      const response = await fetch(
        `${API_URL}/homepage-featuring-checkout`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            consultantId: currentUser.id,
            billingCycle: billing,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Unable to start featuring checkout."
        );
      }

      if (!data.checkoutUrl) {
        throw new Error("Checkout URL was not returned by the server.");
      }

      window.location.href = data.checkoutUrl;
    } catch (err) {
      setError(err.message || "Featuring payment could not be started.");
      setLoadingPlan("");
    }
  };

  return (
    <>
      <Header />

      <main className="membership-page">
        <section className="membership-hero">
          <span className="membership-eyebrow">
            MEMBERSHIP & PRICING
          </span>

          <h1>
            The right plan for
            <span> your next big move.</span>
          </h1>

          <p>
            Choose the membership that matches your goals.
            Explore all eight Tech Connect membership plans.
          </p>

          <div className="membership-switch">
            <button
              className={accountType === "consultant" ? "selected" : ""}
              onClick={() => {
                setAccountType("consultant");
                setError("");
              }}
            >
              For Consultants
            </button>

            <button
              className={accountType === "client" ? "selected" : ""}
              onClick={() => {
                setAccountType("client");
                setError("");
              }}
            >
              For Clients
            </button>
          </div>

          <div className="membership-billing-switch">
            <button
              className={billing === "monthly" ? "selected" : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>

            <button
              className={billing === "yearly" ? "selected" : ""}
              onClick={() => setBilling("yearly")}
            >
              Yearly
              <span>Save 2 months</span>
            </button>
          </div>
        </section>

        {error && (
          <div role="alert" className="membership-error">
            {error}
          </div>
        )}

        <section className="membership-plans-section">
          <div className="membership-plans-heading">
            <h2>
              {accountType === "consultant"
                ? "Consultant Membership Plans"
                : "Client Membership Plans"}
            </h2>

            <p>
              {accountType === "consultant"
                ? "Choose your level of professional growth."
                : "Choose the right membership for your business."}
            </p>
          </div>

          <div className="membership-grid">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const priceText = formatPrice(plan);

              return (
                <article
                  className={`membership-card ${
                    plan.popular ? "popular-plan" : ""
                  }`}
                  key={plan.id}
                >
                  {plan.popular && (
                    <div className="popular-label">
                      <Star size={14} fill="currentColor" />
                      MOST POPULAR
                    </div>
                  )}

                  <div className="membership-icon">
                    <Icon size={23} />
                  </div>

                  <div
                    className={`membership-badge membership-badge-${plan.id}`}
                  >
                    {plan.badge}
                  </div>

                  <h3>{plan.name}</h3>

                  <p className="membership-description">
                    {plan.description}
                  </p>

                  <div className="membership-price">
                    <strong>{priceText}</strong>

                    {priceText !== "Free" && (
                      <small>{period}</small>
                    )}
                  </div>

                  {plan.projects && (
                    <p className="membership-project-rule">
                      {plan.projects}
                    </p>
                  )}

                  <button
                    type="button"
                    className={`membership-button ${
                      plan.popular ? "primary-plan-button" : ""
                    }`}
                    onClick={() => handlePlanCheckout(plan)}
                    disabled={loadingPlan !== ""}
                  >
                    {loadingPlan === plan.id
                      ? "Redirecting..."
                      : "Get Started"}
                    {loadingPlan !== plan.id && (
                      <ArrowRight size={17} />
                    )}
                  </button>

                  <div className="membership-divider" />

                  <h4>What's included</h4>

                  <ul className="membership-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check size={17} />
                        <span>{feature}</span>
                      </li>
                    ))}

                    {plan.unavailable.map((feature) => (
                      <li className="unavailable" key={feature}>
                        <X size={17} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {accountType === "consultant" && (
          <section className="membership-addon">
            <div className="membership-addon-content">
              <span className="membership-eyebrow">
                OPTIONAL PROMOTION
              </span>

              <h2>Homepage Featured Listing</h2>

              <p>
                Get additional visibility by featuring your consultant
                profile on the homepage. Available separately with
                any consultant membership.
              </p>

              <div className="membership-addon-price">
                <strong>$50</strong>
                <span>{billing === "yearly" ? "/ year" : "/ month"}</span>
              </div>

              <ul className="membership-features">
                <li>
                  <Check size={17} />
                  <span>Appear in Featured Consultants section</span>
                </li>
                <li>
                  <Check size={17} />
                  <span>Homepage visibility</span>
                </li>
                <li>
                  <Check size={17} />
                  <span>Automatic expiry after subscription period</span>
                </li>
                <li>
                  <Check size={17} />
                  <span>Independent of your membership plan</span>
                </li>
              </ul>

              <button
                type="button"
                className="membership-button primary-plan-button"
                onClick={handleFeaturingCheckout}
                disabled={loadingPlan !== ""}
              >
                {loadingPlan === "featuring"
                  ? "Redirecting..."
                  : "Get Featured"}
                {loadingPlan !== "featuring" && (
                  <ArrowRight size={17} />
                )}
              </button>

              <p className="membership-addon-note">
                Featured Listing is an optional add-on and does not
                replace your existing membership.
              </p>
            </div>
          </section>
        )}

        <section className="membership-comparison">
          <div className="membership-plans-heading">
            <h2>Membership Comparison</h2>
            <p>Compare the main benefits of each membership.</p>
          </div>

          <div className="membership-table-wrapper">
            <table className="membership-table">
              <thead>
                <tr>
                  <th>Membership</th>
                  <th>Price</th>
                  <th>Badge</th>
                  {accountType === "consultant" && (
                    <>
                      <th>Completed Projects</th>
                      <th>Lead Charge</th>
                      <th>Direct Messaging</th>
                    </>
                  )}
                </tr>
              </thead>

              <tbody>
                {plans.map((plan) => (
                  <tr key={plan.id}>
                    <td>{plan.name}</td>
                    <td>{formatPrice(plan)}</td>
                    <td>
                      <span
                        className={`membership-badge membership-badge-${plan.id}`}
                      >
                        {plan.badge}
                      </span>
                    </td>

                    {accountType === "consultant" && (
                      <>
                        <td>{plan.projects}</td>
                        <td>
                          {plan.id === "standard"
                            ? "$25"
                            : plan.id === "exclusive"
                              ? "Free"
                              : "$5"}
                        </td>
                        <td>
                          {plan.id === "premium" ||
                          plan.id === "exclusive"
                            ? "Allowed"
                            : "Not allowed"}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="membership-bottom">
          <div>
            <h2>Not sure which plan to choose?</h2>
            <p>
              Start with the appropriate membership and explore
              your upgrade options.
            </p>
          </div>

          <Link to="/contact" className="membership-contact">
            Contact Us <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default MembershipPlans;
