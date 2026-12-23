
import { useState } from "react";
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
  FolderOpen,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import consultants from "../data/consultants";

function ConsultantProfile() {
  const { id } = useParams();

  return <ConsultantProfileContent key={id} id={id} />;
}

function ConsultantProfileContent({ id }) {
  const consultant = consultants.find(
    (person) => String(person.id) === String(id)
  );

  const [savedProfile] = useState(() => {
    if (String(id) !== "1") return {};

    try {
      return JSON.parse(
        localStorage.getItem("consultantProfile_1") || "{}"
      );
    } catch {
      return {};
    }
  });

  const [projects] = useState(() => {
    try {
      const data = JSON.parse(
        localStorage.getItem(`consultantProjects_${id}`) || "[]"
      );

      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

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

  const profile = {
    ...consultant,
    ...savedProfile,
    name: savedProfile.fullName || consultant.name,
    title: savedProfile.professionalTitle || consultant.title,
    summary: savedProfile.summary || consultant.summary,
    location: savedProfile.location || consultant.location,
    skills: savedProfile.technicalSkills || consultant.skills || [],
    programmingLanguages:
      savedProfile.programmingLanguages ||
      consultant.programmingLanguages ||
      [],
    spokenLanguages:
      savedProfile.spokenLanguages ||
      consultant.spokenLanguages ||
      [],
    experience: savedProfile.experience || consultant.experience,
    hourlyRate: savedProfile.hourlyRate ?? consultant.hourlyRate,
    github: savedProfile.github || consultant.github,
    linkedin: savedProfile.linkedin || consultant.linkedin,
    workingHours:
      savedProfile.workingHours || consultant.workingHours,
    timezone: savedProfile.timezone || consultant.timezone,
  };

  const toArray = (value) => {
    if (Array.isArray(value)) return value;

    if (typeof value === "string") {
      return value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    return [];
  };

  const skills = toArray(profile.skills);
  const programmingLanguages = toArray(
    profile.programmingLanguages
  );
  const spokenLanguages = toArray(profile.spokenLanguages);
  const categories = toArray(savedProfile.categories);

  return (
    <>
      <Header />

      <main className="consultant-profile-page">
        <div className="profile-container">

          <Link to="/consultants" className="profile-back-link">
            <ArrowLeft size={17} />
            Back to Consultants
          </Link>

          <section className="profile-hero-card">
            <div className="profile-main-info">
              <img
                src={profile.image || "https://i.pravatar.cc/300"}
                alt={profile.name || "Consultant"}
                className="profile-image"
              />

              <div>
                <span className="profile-available">
                  Consultant Profile
                </span>

                <h1>{profile.name}</h1>
                <h3>{profile.title}</h3>

                <div className="profile-location">
                  <MapPin size={17} />
                  {profile.location || "Location not specified"}
                </div>
              </div>
            </div>

            <div className="profile-rate-box">
              <span>Consultation Rate</span>
              <h2>
                ${profile.hourlyRate ?? "N/A"}
                <small> / hour</small>
              </h2>
              <p>Hourly pricing in USD</p>
            </div>
          </section>

          <div className="profile-content-grid">

            <div className="profile-left-column">

              <section className="profile-section">
                <h2>About Me</h2>
                <p>
                  {profile.summary ||
                    "No professional summary added yet."}
                </p>
              </section>

              <section className="profile-section">
                <h2>Technical Expertise</h2>
                <div className="profile-skills">
                  {skills.length ? (
                    skills.map((skill, index) => (
                      <span key={`${skill}-${index}`}>
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p>No skills added yet.</p>
                  )}
                </div>
              </section>

              <section className="profile-section">
                <h2>Programming Languages</h2>
                <div className="profile-skills">
                  {programmingLanguages.length ? (
                    programmingLanguages.map((language, index) => (
                      <span key={`${language}-${index}`}>
                        {language}
                      </span>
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
                      <p>
                        {spokenLanguages.join(", ") || "Not specified"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <BriefcaseBusiness size={19} />
                    <div>
                      <strong>Professional Experience</strong>
                      <p>{profile.experience || "Not specified"}</p>
                    </div>
                  </div>

                  <div>
                    <Clock size={19} />
                    <div>
                      <strong>Working Hours</strong>
                      <p>{profile.workingHours || "Not specified"}</p>
                    </div>
                  </div>

                  <div>
                    <Clock size={19} />
                    <div>
                      <strong>Timezone</strong>
                      <p>{profile.timezone || "Not specified"}</p>
                    </div>
                  </div>

                </div>
              </section>

              <section className="profile-section">
                <h2>Budget & Session Fees</h2>

                <div className="profile-overview-item">
                  <span>Budget Range</span>
                  <strong>
                    {profile.budgetRange || "Not specified"}
                  </strong>
                </div>

                <div className="profile-overview-item">
                  <span>30-Minute Session</span>
                  <strong>
                    {profile.sessionFee30
                      ? `$${profile.sessionFee30}`
                      : "Not specified"}
                  </strong>
                </div>

                <div className="profile-overview-item">
                  <span>60-Minute Session</span>
                  <strong>
                    {profile.sessionFee60
                      ? `$${profile.sessionFee60}`
                      : "Not specified"}
                  </strong>
                </div>
              </section>

              <section className="profile-section">
                <h2>Professional Categories</h2>

                <div className="profile-skills">
                  {categories.length ? (
                    categories.map((category, index) => (
                      <span key={`${category}-${index}`}>
                        {category}
                      </span>
                    ))
                  ) : (
                    <p>No categories selected yet.</p>
                  )}
                </div>
              </section>

              <section className="profile-section">
  <h2>Professional Links</h2>

  <div className="profile-social-links">
    {profile.github && (
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink size={19} />
        GitHub
      </a>
    )}

    {profile.linkedin && (
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink size={19} />
        LinkedIn
      </a>
    )}

    {!profile.github && !profile.linkedin && (
      <p>No professional links added.</p>
    )}
  </div>
</section>

              <section className="profile-section">
                <h2>
                  <FolderOpen size={20} />
                  Portfolio Projects
                </h2>

                {projects.length ? (
                  <div className="profile-project-grid">
                    {projects.map((project) => (
                      <article
                        className="profile-project-card"
                        key={project.id}
                      >
                        {project.image && (
                          <img
                            src={project.image}
                            alt={project.title}
                          />
                        )}

                        <h3>{project.title}</h3>
                        <p>{project.description}</p>

                        <div className="profile-skills">
                          {toArray(project.technologies).map(
                            (tech, index) => (
                              <span key={`${tech}-${index}`}>
                                {tech}
                              </span>
                            )
                          )}
                        </div>

                        {project.projectLink && (
                          <a
                            href={project.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Project
                            <ExternalLink size={15} />
                          </a>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  <p>No portfolio projects added yet.</p>
                )}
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
                  <Mail size={17} />
                  Contact Consultant
                </Link>

                <div className="profile-contact-note">
                  <Code size={17} />
                  Project discussions and bookings can be arranged
                  after connecting.
                </div>
              </section>

              <section className="profile-section">
                <h2>Quick Overview</h2>

                <div className="profile-overview-item">
                  <span>Experience</span>
                  <strong>
                    {profile.experience || "Not specified"}
                  </strong>
                </div>

                <div className="profile-overview-item">
                  <span>Location</span>
                  <strong>
                    {profile.location || "Not specified"}
                  </strong>
                </div>

                <div className="profile-overview-item">
                  <span>Hourly Rate</span>
                  <strong>${profile.hourlyRate ?? "N/A"}/hr</strong>
                </div>
              </section>

              <section className="profile-section">
                <h2>Membership</h2>
                <p>Membership status will appear here.</p>
                <span className="profile-available">
                  Standard Consultant
                </span>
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
