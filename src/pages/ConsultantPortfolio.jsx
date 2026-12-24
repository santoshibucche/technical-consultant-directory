
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Trash2,
  ExternalLink,
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle,
  Clock,
  Send,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

const STORAGE_KEY = "consultantProjects_1";
const CLIENT_PROJECT_KEY = "clientProjects";

const initialProjectData = {
  title: "",
  description: "",
  technologies: "",
  image: "",
  projectLink: "",
  implementation: "",
  clientProjectId: "",
};

function ConsultantPortfolio() {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      return saved.map((project) => ({
        ...project,
        status: project.status || "In Progress",
      }));
    } catch {
      return [];
    }
  });

  const [clientProjects] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(CLIENT_PROJECT_KEY) || "[]"
      );
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [projectData, setProjectData] = useState(initialProjectData);

  const saveProjects = (updatedProjects) => {
    setProjects(updatedProjects);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedProjects)
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProjectData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedClientProject = clientProjects.find(
      (item) => String(item.id) === projectData.clientProjectId
    );

    if (!selectedClientProject) {
      alert("Please select a valid client project.");
      return;
    }

    const newProject = {
      ...projectData,
      id: Date.now(),
      clientProjectId: selectedClientProject.id,
      clientProjectTitle: selectedClientProject.title,
      technologies: projectData.technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean),
      status: "In Progress",
      createdAt: new Date().toISOString(),
    };

    saveProjects([...projects, newProject]);

    setProjectData(initialProjectData);
    setShowForm(false);
  };

  const deleteProject = (id) => {
    const updatedProjects = projects.filter(
      (project) => project.id !== id
    );

    saveProjects(updatedProjects);
  };

  const requestCompletion = (id) => {
    const updatedProjects = projects.map((project) =>
      project.id === id
        ? {
            ...project,
            status: "Awaiting Client Confirmation",
            completionRequestedAt: new Date().toISOString(),
          }
        : project
    );

    saveProjects(updatedProjects);
    alert("Completion request sent to the client!");
  };

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "completed";
      case "Awaiting Client Confirmation":
        return "client-pending";
      case "Awaiting Admin Approval":
        return "admin-pending";
      default:
        return "in-progress";
    }
  };

  return (
    <>
      <Header />

      <main className="portfolio-page">
        <div className="portfolio-container">
          <Link to="/consultant-dashboard" className="portfolio-back">
            <ArrowLeft size={17} /> Back to Dashboard
          </Link>

          <div className="portfolio-heading">
            <div>
              <span className="auth-tag">PORTFOLIO MANAGEMENT</span>
              <h1>My Projects</h1>
              <p>
                Showcase your work, technical expertise and completed projects.
              </p>
            </div>

            <button
              className="portfolio-add-btn"
              onClick={() => setShowForm(!showForm)}
              type="button"
            >
              <Plus size={18} />
              {showForm ? "Close Form" : "Add New Project"}
            </button>
          </div>

          <div className="portfolio-stats">
            <div className="portfolio-stat-card">
              <BriefcaseBusiness size={22} />
              <div>
                <h3>{projects.length}</h3>
                <p>Total Projects</p>
              </div>
            </div>

            <div className="portfolio-stat-card">
              <CheckCircle size={22} />
              <div>
                <h3>{completedProjects}</h3>
                <p>Approved Completed Projects</p>
              </div>
            </div>
          </div>

          {showForm && (
            <form className="portfolio-form" onSubmit={handleSubmit}>
              <h2>Add New Project</h2>
              <p>Enter your project details below.</p>

              <div className="portfolio-form-grid">
                <div className="portfolio-field">
                  <label>Project Title *</label>
                  <input
                    name="title"
                    value={projectData.title}
                    onChange={handleChange}
                    placeholder="e.g. E-commerce Website"
                    required
                  />
                </div>

                <div className="portfolio-field">
                  <label>Assign Client Project *</label>
                  <select
                    name="clientProjectId"
                    value={projectData.clientProjectId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Client Project</option>

                    {clientProjects.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title} - {item.category}
                      </option>
                    ))}
                  </select>

                  {clientProjects.length === 0 && (
                    <small>
                      No client projects available. Post a project from
                      the Client Dashboard first.
                    </small>
                  )}
                </div>

                <div className="portfolio-field">
                  <label>Technologies Used *</label>
                  <input
                    name="technologies"
                    value={projectData.technologies}
                    onChange={handleChange}
                    placeholder="React, Java, MySQL"
                    required
                  />
                  <small>Separate technologies with commas.</small>
                </div>

                <div className="portfolio-field">
                  <label>Project Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={projectData.image}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="portfolio-field">
                  <label>Live Project Link</label>
                  <input
                    type="url"
                    name="projectLink"
                    value={projectData.projectLink}
                    onChange={handleChange}
                    placeholder="https://yourproject.com"
                  />
                </div>
              </div>

              <div className="portfolio-field">
                <label>Project Description *</label>
                <textarea
                  name="description"
                  value={projectData.description}
                  onChange={handleChange}
                  placeholder="Describe your project..."
                  rows="4"
                  required
                />
              </div>

              <div className="portfolio-field">
                <label>Implementation Details</label>
                <textarea
                  name="implementation"
                  value={projectData.implementation}
                  onChange={handleChange}
                  placeholder="Explain how you developed this project..."
                  rows="4"
                />
              </div>

              <button
                type="submit"
                className="portfolio-submit-btn"
                disabled={clientProjects.length === 0}
              >
                <Plus size={18} /> Save Project
              </button>
            </form>
          )}

          <div className="portfolio-list-heading">
            <div>
              <h2>Project Portfolio</h2>
              <p>{projects.length} projects added</p>
            </div>
          </div>

          {projects.length === 0 ? (
            <div className="portfolio-empty">
              <BriefcaseBusiness size={42} />
              <h3>No projects added yet</h3>
              <p>
                Start building your portfolio by adding your first project.
              </p>
              <button
                onClick={() => setShowForm(true)}
                type="button"
              >
                <Plus size={17} /> Add Your First Project
              </button>
            </div>
          ) : (
            <div className="portfolio-grid">
              {projects.map((project) => (
                <article
                  className="portfolio-project-card"
                  key={project.id}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="portfolio-project-image"
                    />
                  ) : (
                    <div className="portfolio-image-placeholder">
                      <BriefcaseBusiness size={35} />
                    </div>
                  )}

                  <div className="portfolio-project-content">
                    <div className="portfolio-project-top">
                      <h3>{project.title}</h3>

                      <button
                        className="portfolio-delete-btn"
                        onClick={() => deleteProject(project.id)}
                        aria-label="Delete project"
                        type="button"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <p>
                      <strong>Client Project:</strong>{" "}
                      {project.clientProjectTitle || "Not assigned"}
                    </p>

                    <div
                      className={`portfolio-status ${getStatusClass(
                        project.status
                      )}`}
                    >
                      {project.status === "Completed" ? (
                        <CheckCircle size={15} />
                      ) : (
                        <Clock size={15} />
                      )}
                      {project.status}
                    </div>

                    <p>{project.description}</p>

                    <div className="portfolio-technologies">
                      {(Array.isArray(project.technologies)
                        ? project.technologies
                        : []
                      ).map((tech, index) => (
                        <span key={index}>{tech}</span>
                      ))}
                    </div>

                    {project.implementation && (
                      <div className="portfolio-implementation">
                        <strong>Implementation</strong>
                        <p>{project.implementation}</p>
                      </div>
                    )}

                    {project.projectLink && (
                      <a
                        href={project.projectLink}
                        target="_blank"
                        rel="noreferrer"
                        className="portfolio-project-link"
                      >
                        View Project <ExternalLink size={15} />
                      </a>
                    )}

                    {project.status === "In Progress" && (
                      <button
                        type="button"
                        className="portfolio-completion-btn"
                        onClick={() => requestCompletion(project.id)}
                      >
                        <Send size={16} />
                        Request Completion
                      </button>
                    )}

                    {project.status === "Awaiting Client Confirmation" && (
                      <p className="portfolio-status-message">
                        Completion request sent. Waiting for client confirmation.
                      </p>
                    )}

                    {project.status === "Awaiting Admin Approval" && (
                      <p className="portfolio-status-message">
                        Client confirmed. Waiting for admin approval.
                      </p>
                    )}

                    {project.status === "Completed" && (
                      <p className="portfolio-status-message">
                        This project has been approved as completed.
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ConsultantPortfolio;
