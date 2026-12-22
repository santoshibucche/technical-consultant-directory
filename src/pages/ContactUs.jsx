
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  MessageSquare
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    enquiryType: "",
    company: "",
    userType: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your enquiry has been submitted.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      enquiryType: "",
      company: "",
      userType: "",
      message: ""
    });
  };

  return (
    <>
      <Header />

      <main className="contact-page">

        {/* CONTACT HERO */}
        <section className="contact-hero">
          <div className="contact-hero-content">
            <span className="section-tag">GET IN TOUCH</span>

            <h1>
              Let's Start a <span>Conversation</span>
            </h1>

            <p>
              Have a question or need assistance? Our team is here to
              help you connect with the right technical expertise.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section">
          <div className="contact-container">

            {/* LEFT CONTACT INFORMATION */}
            <div className="contact-info">

              <span className="contact-small-title">
                CONTACT INFORMATION
              </span>

              <h2>
                We'd Love to <span>Hear From You</span>
              </h2>

              <p className="contact-description">
                Whether you are a consultant or a business looking
                for technical experts, feel free to reach out to us.
              </p>

              <div className="contact-info-list">

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Mail size={21} />
                  </div>

                  <div>
                    <h3>Email Us</h3>
                    <p>support@techconnect.com</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Phone size={21} />
                  </div>

                  <div>
                    <h3>Call Us</h3>
                    <p>+1 234 567 890</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <h3>Our Location</h3>
                    <p>Available Worldwide</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Clock size={21} />
                  </div>

                  <div>
                    <h3>Working Hours</h3>
                    <p>Monday – Friday, 9 AM – 6 PM</p>
                  </div>
                </div>

              </div>

              <div className="contact-help-card">
                <MessageSquare size={25} />

                <div>
                  <h3>Need quick assistance?</h3>
                  <p>
                    Send us your enquiry and tell us how we can help.
                  </p>
                </div>
              </div>

            </div>

            {/* RIGHT CONTACT FORM */}
            <div className="contact-form-wrapper">

              <div className="contact-form-heading">
                <h2>Send Us a Message</h2>
                <p>Fill in the details below and we'll be in touch.</p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="form-row">

                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <div className="form-group">
                  <label>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Enter enquiry subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">

                  <div className="form-group">
                    <label>Enquiry Type *</label>
                    <select
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select enquiry type</option>
                      <option value="Consultant support">
                        Consultant support
                      </option>
                      <option value="Client support">
                        Client support
                      </option>
                      <option value="Billing">Billing</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>I am a *</label>
                    <select
                      name="userType"
                      value={formData.userType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select user type</option>
                      <option value="Consultant">Consultant</option>
                      <option value="Client">Client</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                </div>

                <div className="form-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Enter your company name (optional)"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Your Message *</label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message <Send size={17} />
                </button>

                <p className="form-note">
                  * Required fields
                </p>

              </form>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default ContactUs;
