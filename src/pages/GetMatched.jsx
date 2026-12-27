
import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API_BASE_URL from "../services/api";
import "./GetMatched.css";

function GetMatched() {
  const [formData, setFormData] = useState({
    clientName: "",
    email: "",
    phone: "",
    companyName: "",
    requiredSkill: "",
    category: "",
    location: "",
    language: "",
    minBudget: "",
    maxBudget: "",
    projectDescription: "",
  });

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setResponse(null);

    if (Number(formData.minBudget) > Number(formData.maxBudget)) {
      setError("Minimum budget cannot be greater than maximum budget.");
      setLoading(false);
      return;
    }

    try {
      const result = await fetch(`${API_BASE_URL}/leads/get-matched`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          minBudget: Number(formData.minBudget),
          maxBudget: Number(formData.maxBudget),
        }),
      });

      const data = await result.json();

      if (!result.ok) {
        throw new Error(
          data.error || data.message || "Unable to submit your request."
        );
      }

      setResponse(data);

      setFormData({
        clientName: "",
        email: "",
        phone: "",
        companyName: "",
        requiredSkill: "",
        category: "",
        location: "",
        language: "",
        minBudget: "",
        maxBudget: "",
        projectDescription: "",
      });
    } catch (err) {
      setError(
        err.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <main className="get-matched-page">
        <section className="get-matched-hero">
          <span className="section-tag">FIND YOUR EXPERT</span>
          <h1>
            Get Matched With <span>Technical Consultants</span>
          </h1>
          <p>
            Tell us about your project. We will find consultants
            who match your technical requirements.
          </p>
        </section>

        <section className="get-matched-section">
          <div className="get-matched-form-wrapper">
            <div className="get-matched-heading">
              <h2>Project Requirements</h2>
              <p>Complete the form to find suitable consultants.</p>
            </div>

            {response && (
              <div className="matched-success">
                <CheckCircle size={22} />
                <div>
                  <h3>Request Submitted Successfully!</h3>
                  <p>{response.message}</p>
                  <p>
                    Matched Consultants: {response.matchedConsultants}
                  </p>
                  <p>Request ID: {response.leadId}</p>
                </div>
              </div>
            )}

            {error && (
              <div className="matched-error">
                <AlertCircle size={20} />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <h3 className="matched-form-subtitle">Client Information</h3>

              <div className="matched-form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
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

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Enter company name"
                  />
                </div>
              </div>

              <h3 className="matched-form-subtitle">
                Project Requirements
              </h3>

              <div className="matched-form-grid">
                <div className="form-group">
                  <label>Required Skill *</label>
                  <input
                    type="text"
                    name="requiredSkill"
                    value={formData.requiredSkill}
                    onChange={handleChange}
                    placeholder="e.g. Java, React, AWS"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Select category</option>
                    <option>Web Development</option>
                    <option>Cloud Computing</option>
                    <option>Database Management</option>
                    <option>UI / UX Design</option>
                    <option>Cybersecurity</option>
                    <option>Mobile Development</option>
                    <option>IT Consulting</option>
                    <option>AI & Automation</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Nagpur"
                  />
                </div>

                <div className="form-group">
                  <label>Preferred Language</label>
                  <input
                    type="text"
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
                    placeholder="e.g. English, Hindi"
                  />
                </div>

                <div className="form-group">
                  <label>Minimum Budget *</label>
                  <input
                    type="number"
                    name="minBudget"
                    min="0"
                    value={formData.minBudget}
                    onChange={handleChange}
                    placeholder="Minimum budget"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Maximum Budget *</label>
                  <input
                    type="number"
                    name="maxBudget"
                    min="0"
                    value={formData.maxBudget}
                    onChange={handleChange}
                    placeholder="Maximum budget"
                    required
                  />
                </div>
              </div>

              <div className="form-group matched-description">
                <label>Project Description *</label>
                <textarea
                  name="projectDescription"
                  rows="5"
                  maxLength="2000"
                  value={formData.projectDescription}
                  onChange={handleChange}
                  placeholder="Describe your project and requirements..."
                  required
                />
              </div>

              <button
                type="submit"
                className="matched-submit-btn"
                disabled={loading}
              >
                {loading ? "Finding Consultants..." : "Get Matched"}
                {!loading && <Send size={17} />}
              </button>

              <p className="form-note">
                * Required fields
              </p>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default GetMatched;
