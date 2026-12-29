import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";

const currentUser = JSON.parse(
  localStorage.getItem("techconnectCurrentUser") || "{}"
);

const PROFILE_KEY = `consultantProfile_${currentUser.consultantId || 1}`;

const initialFormData = {
  fullName: "",
  professionalTitle: "",
  email: "",
  location: "",
  technicalSkills: "",
  programmingLanguages: "",
  spokenLanguages: "",
  experience: "",
  summary: "",
  hourlyRate: "",
  budgetRange: "",
  sessionFee30: "",
  sessionFee60: "",
  github: "",
  linkedin: "",
  workingHours: "",
  timezone: "",
};

const githubPattern = /^https:\/\/github\.com\/[^/]+\/?$/;
const linkedinPattern =
  /^https:\/\/www\.linkedin\.com\/in\/[^/]+\/?$/;

function loadInitialData() {
  try {
    const savedProfile = JSON.parse(
      localStorage.getItem(PROFILE_KEY) || "{}"
    );

    return {
      ...initialFormData,
      ...savedProfile,
      technicalSkills: Array.isArray(savedProfile.technicalSkills)
        ? savedProfile.technicalSkills.join(", ")
        : savedProfile.technicalSkills || "",
      programmingLanguages: Array.isArray(
        savedProfile.programmingLanguages
      )
        ? savedProfile.programmingLanguages.join(", ")
        : savedProfile.programmingLanguages || "",
      spokenLanguages: Array.isArray(savedProfile.spokenLanguages)
        ? savedProfile.spokenLanguages.join(", ")
        : savedProfile.spokenLanguages || "",
      hourlyRate: savedProfile.hourlyRate ?? "",
      sessionFee30: savedProfile.sessionFee30 ?? "",
      sessionFee60: savedProfile.sessionFee60 ?? "",
    };
  } catch {
    return { ...initialFormData };
  }
}

function ConsultantOnboarding() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(loadInitialData);
  const [errors, setErrors] = useState({});

  const totalFields = Object.keys(initialFormData).length;

  const completedFields = Object.entries(formData).filter(
    ([key, value]) => {
      if (key === "github") {
        return !value.trim() || githubPattern.test(value.trim());
      }

      if (key === "linkedin") {
        return !value.trim() || linkedinPattern.test(value.trim());
      }

      return String(value).trim() !== "";
    }
  ).length;

  const progress = Math.round(
    (completedFields / totalFields) * 100
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (formData.github.trim() &&
        !githubPattern.test(formData.github.trim())) {
      newErrors.github =
        "Enter a valid GitHub URL, e.g. https://github.com/username";
    }

    if (formData.linkedin.trim() &&
        !linkedinPattern.test(formData.linkedin.trim())) {
      newErrors.linkedin =
        "Enter a valid LinkedIn URL, e.g. https://www.linkedin.com/in/username";
    }

    if (Number(formData.hourlyRate) <= 0) {
      newErrors.hourlyRate = "Hourly rate must be greater than zero.";
    }

    if (Number(formData.sessionFee30) <= 0) {
      newErrors.sessionFee30 =
        "30-minute session fee must be greater than zero.";
    }

    if (Number(formData.sessionFee60) <= 0) {
      newErrors.sessionFee60 =
        "60-minute session fee must be greater than zero.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      const existingProfile = JSON.parse(
        localStorage.getItem(PROFILE_KEY) || "{}"
      );

      const updatedProfile = {
        ...existingProfile,
        ...formData,

        technicalSkills: formData.technicalSkills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),

        programmingLanguages: formData.programmingLanguages
          .split(",")
          .map((language) => language.trim())
          .filter(Boolean),

        spokenLanguages: formData.spokenLanguages
          .split(",")
          .map((language) => language.trim())
          .filter(Boolean),

        hourlyRate: Number(formData.hourlyRate),
        sessionFee30: Number(formData.sessionFee30),
        sessionFee60: Number(formData.sessionFee60),
      };

      // Resolve the real consultant ID from the backend using the account email.
      const email = (currentUser.email || formData.email).trim().toLowerCase();

      if (!email) {
        alert("Please log in with your consultant account first.");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/consultants/by-email?email=${encodeURIComponent(email)}`
      );

      if (!response.ok) {
        throw new Error(
          response.status === 404
            ? "This email is not registered in the consultant database."
            : "Unable to find your consultant account."
        );
      }

      const consultant = await response.json();
      const consultantId = consultant.id;

      if (!consultantId) {
        throw new Error("Backend did not return a consultant ID.");
      }

      const profileKey = `consultantProfile_${consultantId}`;

      localStorage.setItem(profileKey, JSON.stringify({
        ...updatedProfile,
        id: consultantId,
        email,
      }));

      const updatedCurrentUser = {
        ...currentUser,
        email,
        consultantId,
        backendId: consultantId,
      };

      localStorage.setItem(
        "techconnectCurrentUser",
        JSON.stringify(updatedCurrentUser)
      );

      alert(`Consultant profile saved successfully! Consultant ID: ${consultantId}`);
      navigate("/consultant-dashboard");
    } catch (error) {
      console.error("Consultant onboarding error:", error);
      alert(error.message || "Unable to save your profile. Please try again.");
    }
  };

  return (
    <>
      <Header />

      <main className="onboarding-page">
        <div className="onboarding-container">
          <Link to="/auth" className="onboarding-back">
            <ArrowLeft size={17} /> Back to Registration
          </Link>

          <div className="onboarding-heading">
            <span className="auth-tag">CONSULTANT ONBOARDING</span>
            <h1>Build your professional profile</h1>
            <p>
              Share your expertise and help clients discover the right
              consultant for their projects.
            </p>
          </div>

          <div className="onboarding-card">
            <div className="progress-header">
              <div>
                <h3>Profile Completion</h3>
                <p>Complete your details to build your profile.</p>
              </div>
              <strong>{progress}%</strong>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <form onSubmit={handleSubmit} className="onboarding-form">
              <section className="onboarding-section">
                <h2>Personal Information</h2>
                <p>Tell us about yourself.</p>

                <div className="onboarding-grid">
                  <div className="onboarding-field">
                    <label>Full Name *</label>
                    <input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="onboarding-field">
                    <label>Professional Title *</label>
                    <input
                      name="professionalTitle"
                      value={formData.professionalTitle}
                      onChange={handleChange}
                      placeholder="e.g. Java Full Stack Developer"
                      required
                    />
                  </div>

                  <div className="onboarding-field">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="onboarding-field">
                    <label>Location *</label>
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, Country"
                      required
                    />
                  </div>
                </div>
              </section>

              <section className="onboarding-section">
                <h2>Professional Expertise</h2>
                <p>Highlight your technical knowledge and experience.</p>

                <div className="onboarding-field">
                  <label>Technical Skills *</label>
                  <input
                    name="technicalSkills"
                    value={formData.technicalSkills}
                    onChange={handleChange}
                    placeholder="e.g. React, Spring Boot, MySQL"
                    required
                  />
                  <small>Separate multiple skills with commas.</small>
                </div>

                <div className="onboarding-field">
                  <label>Programming Languages *</label>
                  <input
                    name="programmingLanguages"
                    value={formData.programmingLanguages}
                    onChange={handleChange}
                    placeholder="e.g. Java, Python, JavaScript"
                    required
                  />
                </div>

                <div className="onboarding-grid">
                  <div className="onboarding-field">
                    <label>Languages Spoken *</label>
                    <input
                      name="spokenLanguages"
                      value={formData.spokenLanguages}
                      onChange={handleChange}
                      placeholder="e.g. English, Hindi"
                      required
                    />
                  </div>

                  <div className="onboarding-field">
                    <label>Years of Experience *</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select experience</option>
                      <option value="Fresher">Fresher</option>
                      <option value="1-2 years">1–2 years</option>
                      <option value="3-5 years">3–5 years</option>
                      <option value="6-10 years">6–10 years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  </div>
                </div>

                <div className="onboarding-field">
                  <label>Professional Summary *</label>
                  <textarea
                    name="summary"
                    value={formData.summary}
                    onChange={handleChange}
                    placeholder="Describe your expertise, experience and professional background..."
                    rows="5"
                    required
                  />
                </div>
              </section>

              <section className="onboarding-section">
                <h2>Budget & Professional Links</h2>
                <p>Set your rates and share your professional profiles.</p>

                <div className="onboarding-grid">
                  <div className="onboarding-field">
                    <label>Hourly Rate (USD) *</label>
                    <input
                      type="number"
                      name="hourlyRate"
                      min="1"
                      value={formData.hourlyRate}
                      onChange={handleChange}
                      placeholder="e.g. 50"
                      required
                    />
                    {errors.hourlyRate && (
                      <small className="onboarding-error">
                        {errors.hourlyRate}
                      </small>
                    )}
                  </div>

                  <div className="onboarding-field">
                    <label>Budget Range *</label>
                    <select
                      name="budgetRange"
                      value={formData.budgetRange}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select budget range</option>
                      <option value="Under $25">Under $25/hour</option>
                      <option value="$25-$50">$25–$50/hour</option>
                      <option value="$50-$100">$50–$100/hour</option>
                      <option value="$100-$200">$100–$200/hour</option>
                      <option value="$200+">$200+/hour</option>
                    </select>
                  </div>

                  <div className="onboarding-field">
                    <label>30-Minute Session Fee (USD) *</label>
                    <input
                      type="number"
                      name="sessionFee30"
                      min="1"
                      value={formData.sessionFee30}
                      onChange={handleChange}
                      placeholder="e.g. 25"
                      required
                    />
                    {errors.sessionFee30 && (
                      <small className="onboarding-error">
                        {errors.sessionFee30}
                      </small>
                    )}
                  </div>

                  <div className="onboarding-field">
                    <label>60-Minute Session Fee (USD) *</label>
                    <input
                      type="number"
                      name="sessionFee60"
                      min="1"
                      value={formData.sessionFee60}
                      onChange={handleChange}
                      placeholder="e.g. 50"
                      required
                    />
                    {errors.sessionFee60 && (
                      <small className="onboarding-error">
                        {errors.sessionFee60}
                      </small>
                    )}
                  </div>

                  <div className="onboarding-field">
                    <label>GitHub Profile URL</label>
                    <input
                      type="text"
                      name="github"
                      value={formData.github}
                      onChange={handleChange}
                      placeholder="https://github.com/username"
                    />
                    {errors.github && (
                      <small className="onboarding-error">
                        {errors.github}
                      </small>
                    )}
                  </div>

                  <div className="onboarding-field">
                    <label>LinkedIn Profile URL</label>
                    <input
                      type="text"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://www.linkedin.com/in/username"
                    />
                    {errors.linkedin && (
                      <small className="onboarding-error">
                        {errors.linkedin}
                      </small>
                    )}
                  </div>
                </div>
              </section>

              <section className="onboarding-section">
                <h2>Availability</h2>
                <p>Tell clients when you are available for work.</p>

                <div className="onboarding-grid">
                  <div className="onboarding-field">
                    <label>Weekly Working Schedule *</label>
                    <input
                      name="workingHours"
                      value={formData.workingHours}
                      onChange={handleChange}
                      placeholder="e.g. Monday–Friday, 9 AM–5 PM"
                      required
                    />
                  </div>

                  <div className="onboarding-field">
                    <label>Timezone *</label>
                    <select
                      name="timezone"
                      value={formData.timezone}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select timezone</option>
                      <option value="Asia/Kolkata">India (IST)</option>
                      <option value="Europe/London">London (GMT/BST)</option>
                      <option value="America/New_York">New York (ET)</option>
                      <option value="America/Los_Angeles">Los Angeles (PT)</option>
                      <option value="Asia/Dubai">Dubai (GST)</option>
                      <option value="Asia/Singapore">Singapore (SGT)</option>
                    </select>
                  </div>
                </div>
              </section>

              <button type="submit" className="onboarding-submit">
                Save Consultant Profile <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ConsultantOnboarding;
