
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  X,
  Crown,
  Zap,
  BriefcaseBusiness,
  ArrowRight,
  Star,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MembershipPlans.css";

const consultantPlans = [
  {
    name: "Free",
    price: "0",
    description: "Start building your consulting profile.",
    icon: BriefcaseBusiness,
    features: [
      "Create consultant profile",
      "Appear in consultant directory",
      "Add up to 3 portfolio projects",
      "Basic profile visibility",
      "Receive client inquiries",
    ],
    unavailable: ["Featured profile listing", "Advanced profile analytics"],
    popular: false,
  },
  {
    name: "Professional",
    price: "19",
    description: "Grow your visibility and attract more clients.",
    icon: Zap,
    features: [
      "Everything in Free",
      "Unlimited portfolio projects",
      "Featured consultant listing",
      "Priority profile visibility",
      "Advanced profile analytics",
      "Priority support",
    ],
    unavailable: [],
    popular: true,
  },
  {
    name: "Premium",
    price: "39",
    description: "Get maximum exposure and professional growth.",
    icon: Crown,
    features: [
      "Everything in Professional",
      "Premium profile badge",
      "Top directory placement",
      "Unlimited client inquiries",
      "Enhanced profile customization",
      "Dedicated support",
    ],
    unavailable: [],
    popular: false,
  },
];

const clientPlans = [
  {
    name: "Starter",
    price: "0",
    description: "Find consultants for your projects.",
    icon: BriefcaseBusiness,
    features: [
      "Browse consultant directory",
      "View consultant profiles",
      "Post up to 2 projects",
      "Basic consultant search",
      "Contact consultants",
    ],
    unavailable: ["Priority support", "Advanced consultant filtering"],
    popular: false,
  },
  {
    name: "Business",
    price: "29",
    description: "Manage projects and find the right expertise.",
    icon: Zap,
    features: [
      "Everything in Starter",
      "Post up to 10 projects",
      "Advanced consultant filtering",
      "Manage project inquiries",
      "Priority support",
      "Booking management",
    ],
    unavailable: [],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "79",
    description: "A complete solution for growing businesses.",
    icon: Crown,
    features: [
      "Everything in Business",
      "Unlimited project postings",
      "Advanced project management",
      "Priority consultant matching",
      "Dedicated account support",
      "Custom business solutions",
    ],
    unavailable: [],
    popular: false,
  },
];

function MembershipPlans() {
  const [accountType, setAccountType] = useState("consultant");

  const plans =
    accountType === "consultant" ? consultantPlans : clientPlans;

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
            Choose a membership that matches your goals. Whether you are
            a consultant growing your career or a business finding talent,
            we have a plan for you.
          </p>

          <div className="membership-switch">
            <button
              className={accountType === "consultant" ? "selected" : ""}
              onClick={() => setAccountType("consultant")}
            >
              For Consultants
            </button>

            <button
              className={accountType === "client" ? "selected" : ""}
              onClick={() => setAccountType("client")}
            >
              For Clients
            </button>
          </div>
        </section>

        <section className="membership-plans-section">
          <div className="membership-plans-heading">
            <h2>
              {accountType === "consultant"
                ? "Grow your consulting career"
                : "Find the expertise you need"}
            </h2>
            <p>Simple pricing. Powerful opportunities.</p>
          </div>

          <div className="membership-grid">
            {plans.map((plan) => {
              const Icon = plan.icon;

              return (
                <article
                  className={`membership-card ${
                    plan.popular ? "popular-plan" : ""
                  }`}
                  key={plan.name}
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

                  <h3>{plan.name}</h3>
                  <p className="membership-description">
                    {plan.description}
                  </p>

                  <div className="membership-price">
                    <span>$</span>
                    <strong>{plan.price}</strong>
                    <small>/ month</small>
                  </div>

                  <Link
                    to="/auth"
                    className={`membership-button ${
                      plan.popular ? "primary-plan-button" : ""
                    }`}
                  >
                    Get Started <ArrowRight size={17} />
                  </Link>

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

        <section className="membership-bottom">
          <div>
            <h2>Not sure which plan to choose?</h2>
            <p>
              Start with a free account and upgrade whenever you are ready.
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
