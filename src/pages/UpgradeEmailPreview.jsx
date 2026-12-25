import { useState } from "react";
import { Mail, CheckCircle, Crown, Eye } from "lucide-react";

const PROFILE_KEY = "consultantProfile_1";

const plans = [
  {
    name: "Standard Member",
    min: 0,
    max: 0,
    price: "$0/month",
  },
  {
    name: "Verified Consultant",
    min: 1,
    max: 5,
    price: "$29/month or $290/year",
  },
  {
    name: "Premium Consultant",
    min: 6,
    max: 25,
    price: "$59/month or $590/year",
  },
  {
    name: "Exclusive Partner",
    min: 26,
    max: Infinity,
    price: "$149/month or $1,490/year",
  },
];

function getProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function UpgradeEmailPreview() {
  const profile = getProfile();

  const [completedProjects, setCompletedProjects] = useState(
    Number(profile.completedProjects || 0)
  );

  const [emailPreview, setEmailPreview] = useState(true);

  const eligiblePlan = [...plans]
    .reverse()
    .find((plan) => completedProjects >= plan.min);


  const consultantName =
    profile.name ||
    profile.fullName ||
    profile.username ||
    "Consultant";

  const showUpgrade = eligiblePlan && eligiblePlan.min > 0;

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f3f6fa",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
      color: "#16324f",
    },
    container: {
      maxWidth: "850px",
      margin: "auto",
    },
    heading: {
      textAlign: "center",
      marginBottom: "30px",
    },
    panel: {
      background: "#fff",
      borderRadius: "14px",
      padding: "25px",
      marginBottom: "22px",
      boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
    },
    button: {
      background: "#159a9c",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      padding: "12px 18px",
      cursor: "pointer",
      fontWeight: "600",
    },
    email: {
      background: "#fff",
      border: "1px solid #e1e8ef",
      borderRadius: "12px",
      overflow: "hidden",
      marginTop: "20px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.heading}>
          <Mail size={38} color="#159a9c" />
          <h1>Automatic Upgrade Email</h1>
          <p>Membership eligibility email preview</p>
        </div>

        <div style={styles.panel}>
          <h2>Test Upgrade Eligibility</h2>

          <p>
            Consultant: <strong>{consultantName}</strong>
          </p>

          <label>
            Completed Projects
          </label>

          <input
            type="number"
            min="0"
            value={completedProjects}
            onChange={(e) =>
              setCompletedProjects(
                Math.max(0, Number(e.target.value) || 0)
              )
            }
            style={{
              display: "block",
              width: "100%",
              padding: "12px",
              margin: "10px 0 18px",
              border: "1px solid #ccd6df",
              borderRadius: "8px",
              boxSizing: "border-box",
            }}
          />

          <p>
            Eligible Plan: <strong>{eligiblePlan.name}</strong>
          </p>

          <p>
            Plan Price: <strong>{eligiblePlan.price}</strong>
          </p>

          {showUpgrade ? (
            <p style={{ color: "#159a9c", fontWeight: "600" }}>
              <CheckCircle size={17} style={{ verticalAlign: "middle" }} />
              {" "}Upgrade eligibility detected.
            </p>
          ) : (
            <p>Standard Member: no paid upgrade email yet.</p>
          )}

          <button
            style={styles.button}
            onClick={() => setEmailPreview(true)}
          >
            <Eye size={16} style={{ verticalAlign: "middle" }} />
            {" "}Preview Email
          </button>
        </div>

        {emailPreview && showUpgrade && (
          <div style={styles.panel}>
            <h2>
              <Mail size={20} style={{ verticalAlign: "middle" }} />
              {" "}Email Preview
            </h2>

            <div style={styles.email}>
              <div
                style={{
                  background: "#16324f",
                  color: "#fff",
                  padding: "22px",
                  textAlign: "center",
                }}
              >
                <Crown size={30} />
                <h2>TechConnect</h2>
                <p>Congratulations on your progress!</p>
              </div>

              <div style={{ padding: "28px", lineHeight: 1.7 }}>
                <p>To: {profile.email || "consultant@example.com"}</p>
                <p>
                  <strong>Subject: Congratulations! You're eligible
                    for a membership upgrade.</strong>
                </p>

                <hr />

                <h2>Hello {consultantName},</h2>

                <p>
                  Congratulations! Your hard work has paid off.
                  Based on your {completedProjects} completed projects,
                  you are now eligible for the
                  <strong> {eligiblePlan.name}</strong> membership.
                </p>

                <div
                  style={{
                    background: "#f0f8f8",
                    padding: "18px",
                    borderRadius: "10px",
                    margin: "20px 0",
                  }}
                >
                  <h3>{eligiblePlan.name}</h3>
                  <p>Membership Price: {eligiblePlan.price}</p>
                  <p>Completed Projects: {completedProjects}</p>
                </div>

                <p>
                  Upgrade your membership to unlock the benefits
                  available with your new membership tier.
                </p>

                <div style={{ textAlign: "center", margin: "25px 0" }}>
                  <button
                    style={styles.button}
                    onClick={() =>
                      (window.location.href = "/membership-management")
                    }
                  >
                    Upgrade Now
                  </button>
                </div>

                <p>Best regards,<br />TechConnect Team</p>
              </div>
            </div>

            <p
              style={{
                color: "#a36b16",
                background: "#fff8e8",
                padding: "12px",
                borderRadius: "8px",
                fontSize: "13px",
                marginTop: "18px",
              }}
            >
              Demo email preview only. This page does not send an
              actual email. Real automatic email delivery requires
              a backend and email service.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
