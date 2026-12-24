
import { useState, useEffect } from "react";
import {
  Crown,
  ShieldCheck,
  CalendarDays,
  CheckCircle,
  Clock,
  ArrowUpCircle,
  AlertCircle,
} from "lucide-react";

import "./MembershipManagement.css";

const PROFILE_KEY = "consultantProfile_1";
const MEMBERSHIP_KEY = "consultantMembership_1";

const plans = [
  {
    name: "Standard Member",
    monthly: 0,
    yearly: 0,
    min: 0,
    max: 0,
  },
  {
    name: "Verified Consultant",
    monthly: 29,
    yearly: 290,
    min: 1,
    max: 5,
  },
  {
    name: "Premium Consultant",
    monthly: 59,
    yearly: 590,
    min: 6,
    max: 25,
  },
  {
    name: "Exclusive Partner",
    monthly: 149,
    yearly: 1490,
    min: 26,
    max: Infinity,
  },
];

function getEligiblePlan(count) {
  return (
    [...plans].reverse().find((plan) => count >= plan.min) ||
    plans[0]
  );
}

function addMonths(date, months) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

function getInitialMembership() {
  try {
    const savedMembership = JSON.parse(
      localStorage.getItem(MEMBERSHIP_KEY) || "null"
    );

    if (savedMembership) {
      if (
        savedMembership.expiryDate &&
        new Date(savedMembership.expiryDate).getTime() <= Date.now() &&
        savedMembership.plan !== "Standard Member"
      ) {
        return {
          plan: "Standard Member",
          status: "Active",
          startDate: new Date().toISOString(),
          expiryDate: null,
          billing: "free",
        };
      }

      return savedMembership;
    }
  } catch (error) {
    console.error("Membership loading error:", error);
  }

  return {
    plan: "Standard Member",
    status: "Active",
    startDate: new Date().toISOString(),
    expiryDate: null,
    billing: "free",
  };
}

function MembershipManagement() {
  const [completedProjects] = useState(() => {
    try {
      const profile = JSON.parse(
        localStorage.getItem(PROFILE_KEY) || "{}"
      );

      return Number(profile.completedProjects || 0);
    } catch {
      return 0;
    }
  });

  const [membership, setMembership] = useState(
    getInitialMembership
  );

  const [billing, setBilling] = useState("monthly");

  // Save membership whenever it changes
  useEffect(() => {
    localStorage.setItem(
      MEMBERSHIP_KEY,
      JSON.stringify(membership)
    );
  }, [membership]);

  const currentPlan =
    plans.find((plan) => plan.name === membership.plan) ||
    plans[0];

  const eligiblePlan = getEligiblePlan(completedProjects);

  const canUpgrade =
    eligiblePlan.min > currentPlan.min;

  const activateUpgrade = () => {
    if (!canUpgrade) return;

    const months = billing === "yearly" ? 12 : 1;

    const start = new Date();
    const expiry = addMonths(start, months);

    const updatedMembership = {
      plan: eligiblePlan.name,
      status: "Active",
      startDate: start.toISOString(),
      expiryDate: expiry.toISOString(),
      billing,
    };

    setMembership(updatedMembership);

    alert(
      `Demo upgrade successful! Your ${eligiblePlan.name} membership is now active.`
    );
  };

  const formatDate = (date) => {
    if (!date) return "Not applicable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="membership-management">

      {/* Header */}
      <div className="membership-heading">
        <div>
          <span className="membership-eyebrow">
            CONSULTANT ACCOUNT
          </span>

          <h1>Membership Management</h1>

          <p>
            Manage your membership, upgrades and subscription.
          </p>
        </div>

        <div className="membership-heading-icon">
          <Crown size={30} />
        </div>
      </div>

      {/* Overview Cards */}
      <div className="membership-overview">

        <div className="membership-info-card">
          <div className="membership-card-icon">
            <Crown />
          </div>

          <span>Current Membership</span>

          <h2>{membership.plan}</h2>

          <small className="active-status">
            <CheckCircle size={14} />
            {membership.status}
          </small>
        </div>

        <div className="membership-info-card">
          <div className="membership-card-icon">
            <CheckCircle />
          </div>

          <span>Completed Projects</span>

          <h2>{completedProjects}</h2>

          <small>Admin-approved projects only</small>
        </div>

        <div className="membership-info-card">
          <div className="membership-card-icon">
            <ShieldCheck />
          </div>

          <span>Eligible Membership</span>

          <h2>{eligiblePlan.name}</h2>

          <small>Based on completed projects</small>
        </div>

      </div>

      {/* Upgrade Section */}
      <section className="membership-section">

        <div className="section-heading">
          <div>
            <h2>Upgrade Your Membership</h2>

            <p>
              Your eligibility is determined by admin-approved
              completed projects.
            </p>
          </div>

          <ArrowUpCircle size={27} />
        </div>

        {canUpgrade ? (
          <div className="upgrade-box">

            <div>
              <span className="upgrade-label">
                UPGRADE AVAILABLE
              </span>

              <h3>{eligiblePlan.name}</h3>

              <p>
                Congratulations! You are eligible for this
                membership based on your completed projects.
              </p>
            </div>

            <div className="upgrade-action">

              <div className="billing-toggle">

                <button
                  className={
                    billing === "monthly" ? "selected" : ""
                  }
                  onClick={() => setBilling("monthly")}
                >
                  Monthly
                </button>

                <button
                  className={
                    billing === "yearly" ? "selected" : ""
                  }
                  onClick={() => setBilling("yearly")}
                >
                  Yearly
                </button>

              </div>

              <h2>
                $
                {billing === "monthly"
                  ? eligiblePlan.monthly
                  : eligiblePlan.yearly}

                <small>
                  / {billing === "monthly" ? "month" : "year"}
                </small>
              </h2>

              <button
                className="upgrade-button"
                onClick={activateUpgrade}
              >
                Simulate Payment & Upgrade
              </button>

              <small className="demo-note">
                Demo only – no real payment is processed.
              </small>

            </div>
          </div>
        ) : (
          <div className="no-upgrade-box">

            <CheckCircle size={22} />

            <div>
              <h3>
                You are on your eligible membership.
              </h3>

              <p>
                Complete more projects and get admin approval
                to become eligible for the next tier.
              </p>
            </div>

          </div>
        )}

      </section>

      {/* Subscription Details */}
      <section className="membership-section">

        <div className="section-heading">
          <div>
            <h2>Subscription Details</h2>

            <p>
              Your current membership dates and status.
            </p>
          </div>

          <CalendarDays size={27} />
        </div>

        <div className="subscription-details">

          <div>
            <span>Membership Plan</span>
            <strong>{membership.plan}</strong>
          </div>

          <div>
            <span>Subscription Start Date</span>
            <strong>
              {formatDate(membership.startDate)}
            </strong>
          </div>

          <div>
            <span>Expiry / Renewal Date</span>
            <strong>
              {formatDate(membership.expiryDate)}
            </strong>
          </div>

          <div>
            <span>Billing Cycle</span>
            <strong>
              {membership.billing === "free"
                ? "Free"
                : membership.billing}
            </strong>
          </div>

          <div>
            <span>Subscription Status</span>

            <strong className="active-status">
              <CheckCircle size={15} />
              {membership.status}
            </strong>
          </div>

        </div>

        {membership.expiryDate ? (
          <div className="expiry-note">
            <Clock size={19} />

            <p>
              Your membership is valid until{" "}
              <strong>
                {formatDate(membership.expiryDate)}
              </strong>.
              If it expires without renewal, your account
              will move to Standard Member.
            </p>
          </div>
        ) : (
          <div className="expiry-note">
            <AlertCircle size={19} />

            <p>
              Standard Member is a free plan and does not
              have a subscription expiry date.
            </p>
          </div>
        )}

      </section>

    </div>
  );
}

export default MembershipManagement;
