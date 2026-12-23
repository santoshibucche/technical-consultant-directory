
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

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

function ConsultantOnboarding() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const totalFields = Object.keys(formData).length;

  const completedFields = Object.entries(formData).filter(
    ([key, value]) => {
      if (key === "github" || key === "linkedin") {
        if (!value.trim()) return true;
        if (key === "github") {
          return /^https:\/\/github\.com\/[^/]+\/?$/.test(value.trim());
        }
        return /^https:\/\/www\.linkedin\.com\/in\/[^/]+\/?$/.test(
          value.trim()
        );
      }

      return String(value).trim() !== "";
    }
  ).length;

  const progress = Math.round((completedFields / totalFields) * 100);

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (
      formData.github &&
      !/^https:\/\/github\.com\/[^/]+\/?$/.test(formData.github.trim())
    ) {
      newErrors.github = "Enter a valid GitHub profile URL.";
    }

    if (
      formData.linkedin &&
      !/^https:\/\/www\.linkedin\.com\/in\/[^/]+\/?$/.test(
        formData.linkedin.trim()
      )
    ) {
      newErrors.linkedin = "Enter a valid LinkedIn profile URL.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      localStorage.setItem(
        "consultantProfile_1",
        JSON.stringify({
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
        })
      );

      alert("Consultant profile saved successfully!");
      navigate("/consultant-dashboard");
    }  catch {
  alert("Unable to save your profile. Please try again.");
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

            <div className="progress-track">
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
                  </div>

                  <div className="onboarding-field">
                    <label>GitHub Profile URL</label>
                    <input
                      type="url"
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
                      type="url"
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
