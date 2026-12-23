
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ArrowLeft, MapPin, Github, Linkedin } from "lucide-react";

function ConsultantProfile() {
  const { id } = useParams();

  return (
    <>
      <Header />

      <main className="profile-page">
        <div className="profile-container">
          <Link to="/consultants" className="profile-back">
            <ArrowLeft size={17} /> Back to Consultants
          </Link>

          <div className="profile-card">
            <div className="profile-avatar">C</div>

            <h1>Consultant Profile</h1>
            <p>Consultant ID: {id}</p>
            <h2>Full Stack Developer</h2>

            <p>
              Experienced technology professional specializing in modern
              web development and software solutions.
            </p>

            <p><MapPin size={16} /> Location not added yet</p>

            <div className="profile-links">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                <Github size={18} /> GitHub
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>

            <Link to="/consultant-onboarding" className="profile-edit">
              Create Your Profile
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ConsultantProfile;
