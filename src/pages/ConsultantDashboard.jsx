import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  BriefcaseBusiness,
  Settings,
  LogOut,
  Pencil,
  Save,
  X,
  ExternalLink,
  Star,
  CalendarDays,
  CreditCard,
  Users,
  RefreshCw,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";

const FEATURE_PRICE = 50;
const FEATURE_DURATION_DAYS = 30;
const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("techconnectCurrentUser") || "{}");
  } catch {
    return {};
  }
};

const defaultProfile = {
  fullName: "Alex Morgan",
  professionalTitle: "Full Stack Developer",
  email: "alex@example.com",
  location: "New York, USA",
  technicalSkills: "React, Java, Spring Boot, MySQL",
  programmingLanguages: "Java, JavaScript, Python",
  spokenLanguages: "English, Spanish",
  experience: "3-5 years",
  summary:
    "Experienced developer passionate about building scalable web applications and delivering reliable software solutions.",
  hourlyRate: "50",
  budgetRange: "$25-$50",
  sessionFee30: "25",
  sessionFee60: "50",
  github: "",
  linkedin: "",
  workingHours: "Monday-Friday, 9 AM-5 PM",
  timezone: "America/New_York",
  paidFeaturedUntil: null,
};

function loadProfile(consultantId = 1) {
  try {
    const savedProfile = localStorage.getItem(`consultantProfile_${consultantId}`);

    if (!savedProfile) return defaultProfile;

    const data = JSON.parse(savedProfile);

    return {
      ...defaultProfile,
      ...data,
      technicalSkills: Array.isArray(data.technicalSkills)
        ? data.technicalSkills.join(", ")
        : data.technicalSkills || "",
      programmingLanguages: Array.isArray(data.programmingLanguages)
        ? data.programmingLanguages.join(", ")
        : data.programmingLanguages || "",
      spokenLanguages: Array.isArray(data.spokenLanguages)
        ? data.spokenLanguages.join(", ")
        : data.spokenLanguages || "",
    };
  } catch {
    return defaultProfile;
  }
}

function getFeatureStatus(date) {
  if (!date) return false;
  return new Date(date).getTime() > Date.now();
}

function ConsultantDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(loadProfile);
  const [consultantId, setConsultantId] = useState(null);
  const [consultantLoading, setConsultantLoading] = useState(true);

  const [leads, setLeads] = useState([]);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadsError, setLeadsError] = useState("");

  const paidFeatureActive = getFeatureStatus(profile.paidFeaturedUntil);

  // Consultant ID 1 was downgraded to Standard in the database for this test.
  // Keep this display in sync with the actual membership returned by the backend
  // when a membership API is connected.
  const membership = "Standard";
  const leadAccessPrice =
    membership === "Exclusive" ? 0 :
    membership === "Standard" ? 25 : 5;

  // Resolve the real database consultant ID using the logged-in account email.
  useEffect(() => {
    const currentUser = getCurrentUser();

    const fetchConsultant = async () => {
      if (!currentUser.email) {
        setConsultantLoading(false);
        setLeadsError("Please log in with your consultant account again.");
        return;
      }

      try {
        const response = await fetch(
          `${API_BASE_URL}/consultants/by-email?email=${encodeURIComponent(currentUser.email)}`
        );

        if (!response.ok) {
          throw new Error("This login email is not linked to a database consultant.");
        }

        const consultant = await response.json();
        if (!consultant.id) {
          throw new Error("Consultant database ID was not returned.");
        }

        setConsultantId(consultant.id);
        localStorage.setItem(
          "techconnectCurrentUser",
          JSON.stringify({ ...currentUser, consultantId: consultant.id })
        );
        setProfile(loadProfile(consultant.id));
      } catch (error) {
        setLeadsError(error.message || "Unable to identify consultant.");
      } finally {
        setConsultantLoading(false);
      }
    };

    fetchConsultant();
  }, []);

  useEffect(() => {
    if (activeTab !== "leads" || !consultantId) return;

    const fetchLeads = async () => {
      setLeadsLoading(true);
      setLeadsError("");

      try {
        const response = await fetch(
          `${API_BASE_URL}/consultants/${consultantId}/leads`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch leads. Please try again.");
        }

        const data = await response.json();
        setLeads(Array.isArray(data) ? data : []);
      } catch (error) {
        setLeadsError(error.message);
      } finally {
        setLeadsLoading(false);
      }
    };

    fetchLeads();
  }, [activeTab, consultantId]);

  const handleLeadCheckout = async (assignmentId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/payments/lead-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to start lead payment.");
      }

      if (!data.checkoutUrl) {
        throw new Error("Checkout URL was not returned by the server.");
      }

      window.location.assign(data.checkoutUrl);
    } catch (error) {
      alert(error.message || "Lead payment failed. Please try again.");
    }
  };

  const handleChange = (e) => {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (
      profile.github &&
      !/^https:\/\/github\.com\/[^/]+\/?$/.test(profile.github.trim())
    ) {
      alert("Please enter a valid GitHub profile URL.");
      return;
    }

    if (
      profile.linkedin &&
      !/^https:\/\/www\.linkedin\.com\/in\/[^/]+\/?$/.test(
        profile.linkedin.trim()
      )
    ) {
      alert("Please enter a valid LinkedIn profile URL.");
      return;
    }

    try {
      localStorage.setItem(`consultantProfile_${consultantId || 1}`, JSON.stringify(profile));
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch {
      alert("Unable to save your profile. Please try again.");
    }
  };

  const handlePurchaseFeature = () => {
    if (paidFeatureActive) {
      alert("Your paid featured listing is already active.");
      return;
    }

    const confirmed = window.confirm(
      "Demo Payment\n\nActivate your Featured Listing for $50/month (30 days)?\n\nThis is a simulated payment. No actual money will be charged."
    );

    if (!confirmed) return;

    try {
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + FEATURE_DURATION_DAYS);

      const updatedProfile = {
        ...profile,
        paidFeaturedUntil: expiryDate.toISOString(),
      };

      localStorage.setItem(
        `consultantProfile_${consultantId || 1}`,
        JSON.stringify(updatedProfile)
      );

      const savedConsultants = JSON.parse(
        localStorage.getItem("homepageConsultants") || "[]"
      );

      const updatedConsultants = savedConsultants.map((consultant) => {
        if (
          consultant.email?.trim().toLowerCase() ===
          profile.email?.trim().toLowerCase()
        ) {
          return {
            ...consultant,
            paidFeaturedUntil: expiryDate.toISOString(),
          };
        }

        return consultant;
      });

      const consultantExists = updatedConsultants.some(
        (consultant) =>
          consultant.email?.trim().toLowerCase() ===
          profile.email?.trim().toLowerCase()
      );

      if (!consultantExists) {
        updatedConsultants.push({
          ...updatedProfile,
          id: updatedProfile.id || `consultant-${Date.now()}`,
        });
      }

      localStorage.setItem(
        "homepageConsultants",
        JSON.stringify(updatedConsultants)
      );

      setProfile(updatedProfile);

      alert(
        "Demo payment successful! Your Featured Listing is active for 30 days."
      );
    } catch {
      alert("Unable to activate your featured listing. Please try again.");
    }
  };

  const profileFields = [
    "fullName",
    "professionalTitle",
    "email",
    "location",
    "technicalSkills",
    "programmingLanguages",
    "spokenLanguages",
    "experience",
    "summary",
    "hourlyRate",
    "budgetRange",
    "sessionFee30",
    "sessionFee60",
    "github",
    "linkedin",
    "workingHours",
    "timezone",
  ];

  const isFieldComplete = (field) => {
    const value = String(profile[field] ?? "").trim();

    if (!value) return false;

    if (field === "github") {
      return /^https:\/\/github\.com\/[^/]+\/?$/.test(value);
    }

    if (field === "linkedin") {
      return /^https:\/\/www\.linkedin\.com\/in\/[^/]+\/?$/.test(value);
    }

    return true;
  };

  const completedFields = profileFields.filter(isFieldComplete).length;
  const completion = Math.round(
    (completedFields / profileFields.length) * 100
  );

  const missingFields = profileFields.filter(
    (field) => !isFieldComplete(field)
  );

  const fieldLabels = {
    fullName: "Full Name",
    professionalTitle: "Professional Title",
    email: "Email Address",
    location: "Location",
    technicalSkills: "Technical Skills",
    programmingLanguages: "Programming Languages",
    spokenLanguages: "Languages Spoken",
    experience: "Experience",
    summary: "Professional Summary",
    hourlyRate: "Hourly Rate",
    budgetRange: "Budget Range",
    sessionFee30: "30-Minute Session Fee",
    sessionFee60: "60-Minute Session Fee",
    github: "GitHub URL",
    linkedin: "LinkedIn URL",
    workingHours: "Working Hours",
    timezone: "Timezone",
  };

  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "profile", label: "My Profile", icon: UserRound },
    { id: "leads", label: "My Leads", icon: Users },
    { id: "projects", label: "My Projects", icon: BriefcaseBusiness },
    { id: "featured", label: "Featured Listing", icon: Star },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      <Header />

      <main className="consultant-dashboard">
        <aside className="dashboard-sidebar">
          <div className="dashboard-user">
            <div className="dashboard-avatar">
              {profile.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3>{profile.fullName}</h3>
              <p>Consultant Account</p>
            </div>
          </div>

          <nav className="dashboard-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={activeTab === item.id ? "active" : ""}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsEditing(false);
                  }}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <Link to="/" className="dashboard-logout">
            <LogOut size={18} />
            Back to Website
          </Link>
        </aside>

        <section className="dashboard-main">
          {activeTab === "overview" && (
            <>
              <div className="dashboard-title">
                <div>
                  <span className="auth-tag">CONSULTANT PORTAL</span>
                  <h1>Welcome, {profile.fullName}!</h1>
                  <p>Here's an overview of your consultant account.</p>
                </div>

                <button
                  className="dashboard-edit-btn"
                  onClick={() => setActiveTab("profile")}
                >
                  <Pencil size={17} /> Edit Profile
                </button>
              </div>

              <div className="dashboard-stats">
                <div className="dashboard-stat-card">
                  <span>Profile Completion</span>
                  <h2>{completion}%</h2>
                  <p>Profile details completed</p>
                </div>

                <div className="dashboard-stat-card">
                  <span>Experience</span>
                  <h2>{profile.experience}</h2>
                  <p>Professional experience</p>
                </div>

                <div className="dashboard-stat-card">
                  <span>Hourly Rate</span>
                  <h2>${profile.hourlyRate || "0"}</h2>
                  <p>USD per hour</p>
                </div>
              </div>

              <div className="dashboard-content-card">
                <div className="dashboard-card-heading">
                  <div>
                    <h2>Profile Completion</h2>
                    <p>Keep your profile updated to help clients find you.</p>
                  </div>
                  <strong>{completion}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${completion}%` }}
                  />
                </div>

                <button
                  className="dashboard-text-btn"
                  onClick={() => setActiveTab("profile")}
                >
                  Complete your profile <ExternalLink size={15} />
                </button>

                <div className="profile-missing-fields">
                  <h3>Profile Checklist</h3>

                  {missingFields.length === 0 ? (
                    <p className="profile-complete-message">
                      All profile details are completed!
                    </p>
                  ) : (
                    <>
                      <p>
                        You still have {missingFields.length} fields to complete.
                      </p>
                      <ul>
                        {missingFields.map((field) => (
                          <li key={field}>{fieldLabels[field]}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>

              <div className="dashboard-content-card">
                <h2>Professional Information</h2>
                <div className="dashboard-info">
                  <p><strong>Professional Title:</strong> {profile.professionalTitle}</p>
                  <p><strong>Email:</strong> {profile.email}</p>
                  <p><strong>Location:</strong> {profile.location}</p>
                  <p><strong>Skills:</strong> {profile.technicalSkills}</p>
                  <p><strong>Languages:</strong> {profile.spokenLanguages}</p>
                  <p><strong>Budget Range:</strong> {profile.budgetRange}</p>
                  <p><strong>30-Minute Session:</strong> ${profile.sessionFee30}</p>
                  <p><strong>60-Minute Session:</strong> ${profile.sessionFee60}</p>
                </div>
              </div>

              <div className="dashboard-content-card">
                <h2>Technical Expertise</h2>
                <p>Select categories that match your professional skills.</p>
                <Link to="/categories" className="dashboard-edit-btn">
                  Manage Categories
                </Link>
              </div>
            </>
          )}

          {activeTab === "profile" && (
            <>
              <div className="dashboard-title">
                <div>
                  <span className="auth-tag">PROFILE MANAGEMENT</span>
                  <h1>My Professional Profile</h1>
                  <p>Manage your professional information.</p>
                </div>

                {!isEditing ? (
                  <button
                    className="dashboard-edit-btn"
                    onClick={() => setIsEditing(true)}
                  >
                    <Pencil size={17} /> Edit Profile
                  </button>
                ) : (
                  <button
                    className="dashboard-cancel-btn"
                    onClick={() => {
                      setProfile(loadProfile());
                      setIsEditing(false);
                    }}
                  >
                    <X size={17} /> Cancel
                  </button>
                )}
              </div>

              <form className="dashboard-content-card" onSubmit={handleSave}>
                <div className="dashboard-card-heading">
                  <h2>Personal Information</h2>
                </div>

                <div className="dashboard-form-grid">
                  {[
                    ["fullName", "Full Name"],
                    ["professionalTitle", "Professional Title"],
                    ["email", "Email Address"],
                    ["location", "Location"],
                    ["technicalSkills", "Technical Skills"],
                    ["programmingLanguages", "Programming Languages"],
                    ["spokenLanguages", "Languages Spoken"],
                    ["experience", "Experience"],
                    ["hourlyRate", "Hourly Rate (USD)"],
                    ["budgetRange", "Budget Range"],
                    ["sessionFee30", "30-Minute Session Fee (USD)"],
                    ["sessionFee60", "60-Minute Session Fee (USD)"],
                    ["github", "GitHub URL"],
                    ["linkedin", "LinkedIn URL"],
                    ["workingHours", "Working Hours"],
                    ["timezone", "Timezone"],
                  ].map(([name, label]) => (
                    <div className="dashboard-field" key={name}>
                      <label>{label}</label>
                      <input
                        name={name}
                        value={profile[name] || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        required={!["github", "linkedin"].includes(name)}
                      />
                    </div>
                  ))}
                </div>

                <div className="dashboard-field">
                  <label>Professional Summary</label>
                  <textarea
                    name="summary"
                    value={profile.summary || ""}
                    onChange={handleChange}
                    disabled={!isEditing}
                    rows="5"
                    required
                  />
                </div>

                {isEditing && (
                  <button type="submit" className="dashboard-save-btn">
                    <Save size={17} /> Save Changes
                  </button>
                )}
              </form>
            </>
          )}

          {activeTab === "leads" && (
            <>
              <div className="dashboard-title">
                <div>
                  <span className="auth-tag">LEAD MANAGEMENT</span>
                  <h1>My Leads</h1>
                  <p>View project requests matched with your expertise.</p>
                </div>

                <button
                  className="dashboard-edit-btn"
                  onClick={() => setActiveTab("overview")}
                >
                  <LayoutDashboard size={17} /> Overview
                </button>
              </div>

              <div className="dashboard-content-card">
                <h2>Membership & Lead Pricing</h2>
                <div className="dashboard-info">
                  <p><strong>Current Membership:</strong> {membership}</p>
                  <p>
                    <strong>Lead Access Charge:</strong>{" "}
                    {leadAccessPrice === 0
                      ? "Free — Unlimited Leads"
                      : `$${leadAccessPrice} per lead`}
                  </p>
                  <p>
                    <strong>Contact Access:</strong>{" "}
                    {membership === "Exclusive"
                      ? "Included with membership"
                      : "Pay per lead to unlock"}
                  </p>
                </div>
              </div>

              {consultantLoading && (
                <div className="dashboard-content-card">
                  <p>Connecting your consultant account...</p>
                </div>
              )}

              {leadsLoading && (
                <div className="dashboard-content-card">
                  <p>Loading your leads...</p>
                </div>
              )}

              {leadsError && (
                <div className="dashboard-content-card">
                  <p role="alert">{leadsError}</p>
                  <button
                    className="dashboard-edit-btn"
                    onClick={() => setActiveTab("overview")}
                  >
                    <RefreshCw size={16} /> Go back and reopen My Leads
                  </button>
                </div>
              )}

              {!leadsLoading && !leadsError && (
                <>
                  <div className="dashboard-stats">
                    <div className="dashboard-stat-card">
                      <span>Total Matched Leads</span>
                      <h2>{leads.length}</h2>
                      <p>Requests assigned to you</p>
                    </div>
                    <div className="dashboard-stat-card">
                      <span>New Leads</span>
                      <h2>{leads.filter((lead) => lead.status === "NEW").length}</h2>
                      <p>Awaiting your review</p>
                    </div>
                    <div className="dashboard-stat-card">
                      <span>Unlocked Leads</span>
                      <h2>{leads.filter((lead) => lead.unlocked).length}</h2>
                      <p>Contact access available</p>
                    </div>
                  </div>

                  {leads.length === 0 ? (
                    <div className="dashboard-content-card">
                      <h2>No Leads Yet</h2>
                      <p>
                        You don't have any matched project requests yet.
                        New opportunities will appear here.
                      </p>
                    </div>
                  ) : (
                    leads.map((lead) => (
                      <div
                        className="dashboard-content-card"
                        key={lead.assignmentId}
                      >
                        <div className="dashboard-card-heading">
                          <div>
                            <h2>{lead.requiredSkill || "Project Request"}</h2>
                            <p>{lead.category || "Technical Consulting"}</p>
                          </div>
                          <strong>{lead.status || "NEW"}</strong>
                        </div>

                        <div className="dashboard-info">
                          <p><strong>Location:</strong> {lead.location || "Not specified"}</p>
                          <p>
                            <strong>Budget:</strong>{" "}
                            {lead.minBudget ?? "N/A"} - {lead.maxBudget ?? "N/A"}
                          </p>
                          <p><strong>Access Type:</strong> {lead.accessType || "N/A"}</p>
                          <p>
                            <strong>Contact Access:</strong>{" "}
                            {lead.unlocked ? "Unlocked" : "Locked"}
                          </p>
                          <p>
                            <strong>Project Description:</strong>{" "}
                            {lead.projectDescription || "No description provided"}
                          </p>
                        </div>

                        {!lead.unlocked &&
                          lead.status !== "REFUNDED" &&
                          String(lead.accessType).toUpperCase() === "PAID" &&
                          membership !== "Exclusive" && (
                            <button
                              className="dashboard-save-btn"
                              onClick={() => handleLeadCheckout(lead.assignmentId)}
                            >
                              <CreditCard size={18} /> Pay ${lead.accessPrice ?? leadAccessPrice} to Unlock
                            </button>
                          )}
                      </div>
                    ))
                  )}
                </>
              )}
            </>
          )}

          {activeTab === "projects" && (
            <div className="dashboard-title">
              <div>
                <span className="auth-tag">PROJECT MANAGEMENT</span>
                <h1>My Projects</h1>
                <p>Manage your professional portfolio.</p>
                <Link to="/consultant-portfolio" className="dashboard-edit-btn">
                  Manage Portfolio
                </Link>
              </div>
            </div>
          )}

          {activeTab === "featured" && (
            <>
              <div className="dashboard-title">
                <div>
                  <span className="auth-tag">PROMOTE YOUR PROFILE</span>
                  <h1>Featured Listing</h1>
                  <p>Get more visibility and reach potential clients.</p>
                </div>
              </div>

              <div className="dashboard-content-card">
                <div className="dashboard-card-heading">
                  <div>
                    <h2><Star size={20} /> Featured Consultant Plan</h2>
                    <p>Promote your professional profile on the homepage.</p>
                  </div>

                  {paidFeatureActive && (
                    <span className="profile-complete-message">Active</span>
                  )}
                </div>

                <div className="dashboard-stats">
                  <div className="dashboard-stat-card">
                    <span>Monthly Price</span>
                    <h2>${FEATURE_PRICE}</h2>
                    <p>One-time demo activation</p>
                  </div>
                  <div className="dashboard-stat-card">
                    <span>Duration</span>
                    <h2>30 Days</h2>
                    <p>Per activation</p>
                  </div>
                  <div className="dashboard-stat-card">
                    <span>Listing Status</span>
                    <h2>{paidFeatureActive ? "Active" : "Inactive"}</h2>
                    <p>Paid featured visibility</p>
                  </div>
                </div>

                {paidFeatureActive ? (
                  <div className="profile-complete-message">
                    <h3>Your Featured Listing is Active!</h3>
                    <p>
                      Your profile is eligible for the homepage Featured
                      Consultants section.
                    </p>
                    <p>
                      <CalendarDays size={17} /> Expires on:{" "}
                      {new Date(profile.paidFeaturedUntil).toLocaleDateString()}
                    </p>
                  </div>
                ) : (
                  <div>
                    <h3>Upgrade your visibility</h3>
                    <ul>
                      <li>Appear in the Featured Consultants section.</li>
                      <li>Increase your profile visibility.</li>
                      <li>Reach more potential clients.</li>
                      <li>Enjoy 30 days of featured listing.</li>
                    </ul>

                    <button
                      className="dashboard-save-btn"
                      onClick={handlePurchaseFeature}
                    >
                      <CreditCard size={18} />
                      Activate Featured Listing — $50
                    </button>
                  </div>
                )}

                <p>
                  <strong>Note:</strong> This is a frontend demo payment.
                  No actual payment is collected. Real payment processing
                  requires a payment gateway and backend verification.
                </p>
              </div>
            </>
          )}

          {activeTab === "settings" && (
            <div className="dashboard-title">
              <div>
                <span className="auth-tag">ACCOUNT SETTINGS</span>
                <h1>Settings</h1>
                <p>Account preferences and settings will appear here.</p>
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ConsultantDashboard;
