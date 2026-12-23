
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  Languages,
  ArrowLeft,
  Mail,
  Code,
  ExternalLink,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import consultants from "../data/consultants";

function ConsultantProfile() {
  const { id } = useParams();

  const consultant = consultants.find(
    (person) => String(person.id) === String(id)
  );

  if (!consultant) {
    return (
      <>
        <Header />
        <main className="profile-not-found">
          <h2>Consultant Not Found</h2>
          <p>This consultant profile could not be found.</p>
          <Link to="/consultants">Back to Consultants</Link>
        </main>
        <Footer />
      </>
    );
  }

  const skills = consultant.skills || [];
  const programmingLanguages = consultant.programmingLanguages || [];
  const spokenLanguages = consultant.spokenLanguages || [];

  return (
    <>
      <Header />

      <main className="consultant-profile-page">
        <div className="profile-container">
          <Link to="/consultants" className="profile-back-link">
            <ArrowLeft size={17} /> Back to Consultants
          </Link>

          <section className="profile-hero-card">
            <div className="profile-main-info">
              <img
                src={consultant.image || "https://i.pravatar.cc/300"}
                alt={consultant.name || "Consultant"}
                className="profile-image"
              />

              <div>
                <span className="profile-available">
                  Consultant Profile
                </span>
                <h1>{consultant.name}</h1>
                <h3>{consultant.title}</h3>

                <div className="profile-location">
                  <MapPin size={17} />
                  {consultant.location || "Location not specified"}
                </div>
              </div>
            </div>

            <div className="profile-rate-box">
              <span>Consultation Rate</span>
              <h2>
                ${consultant.hourlyRate ?? "N/A"}
                <small> / hour</small>
              </h2>
              <p>Hourly pricing in USD</p>
            </div>
          </section>

          <div className="profile-content-grid">
            <div className="profile-left-column">
              <section className="profile-section">
                <h2>About Me</h2>
                <p>{consultant.summary || "No professional summary added yet."}</p>
              </section>

              <section className="profile-section">
                <h2>Technical Expertise</h2>
                <div className="profile-skills">
                  {skills.length ? (
                    skills.map((skill) => <span key={skill}>{skill}</span>)
                  ) : (
                    <p>No skills added yet.</p>
                  )}
                </div>
              </section>

              <section className="profile-section">
                <h2>Programming Languages</h2>
                <div className="profile-skills">
                  {programmingLanguages.length ? (
                    programmingLanguages.map((language) => (
                      <span key={language}>{language}</span>
                    ))
                  ) : (
                    <p>Not specified.</p>
                  )}
                </div>
              </section>

              <section className="profile-section">
                <h2>Professional Details</h2>

                <div className="profile-detail-list">
                  <div>
                    <Languages size={19} />
                    <div>
                      <strong>Languages Spoken</strong>
                      <p>{spokenLanguages.join(", ") || "Not specified"}</p>
                    </div>
                  </div>

                  <div>
                    <BriefcaseBusiness size={19} />
                    <div>
                      <strong>Professional Experience</strong>
                      <p>{consultant.experience || "Not specified"}</p>
                    </div>
                  </div>

                  <div>
                    <Clock size={19} />
                    <div>
                      <strong>Working Hours</strong>
                      <p>{consultant.workingHours || "Not specified"}</p>
                    </div>
                  </div>

                  <div>
                    <Clock size={19} />
                    <div>
                      <strong>Timezone</strong>
                      <p>{consultant.timezone || "Not specified"}</p>
                    </div>
                  </div>
                </div>
              </section>

             <section className="profile-section">
  <h2>Professional Links</h2>

  <div className="profile-social-links">
    {consultant.github && (
      <a href={consultant.github} target="_blank" rel="noreferrer">
        <ExternalLink size={19} /> GitHub
      </a>
    )}

    {consultant.linkedin && (
      <a href={consultant.linkedin} target="_blank" rel="noreferrer">
        <ExternalLink size={19} /> LinkedIn
      </a>
    )}
  </div>
</section>
            </div>

            <aside className="profile-right-column">
              <section className="profile-section profile-contact-card">
                <h2>Interested in Working Together?</h2>
                <p>
                  Connect with this consultant to discuss your project
                  requirements.
                </p>

                <Link to="/auth" className="profile-contact-btn">
                  <Mail size={17} /> Contact Consultant
                </Link>

                <div className="profile-contact-note">
                  <Code size={17} />
                  Project discussions and bookings can be arranged after
                  connecting.
                </div>
              </section>

              <section className="profile-section">
                <h2>Quick Overview</h2>

                <div className="profile-overview-item">
                  <span>Experience</span>
                  <strong>{consultant.experience || "Not specified"}</strong>
                </div>

                <div className="profile-overview-item">
                  <span>Location</span>
                  <strong>{consultant.location || "Not specified"}</strong>
                </div>

                <div className="profile-overview-item">
                  <span>Hourly Rate</span>
                  <strong>${consultant.hourlyRate ?? "N/A"}/hr</strong>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ConsultantProfile;
