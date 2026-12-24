
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  CalendarDays,
  Settings,
  Plus,
  Trash2,
  LogOut,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

const CLIENT_KEY = "clientCompany";
const PROJECT_KEY = "clientProjects";
const CONSULTANT_PROJECT_KEY = "consultantProjects_1";

const defaultCompany = {
  name: "Tech Solutions",
  website: "https://example.com",
  email: "client@example.com",
  phone: "",
  country: "India",
  companySize: "11-50",
};

function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [showForm, setShowForm] = useState(false);

  const [company, setCompany] = useState(() => {
    try {
      return {
        ...defaultCompany,
        ...JSON.parse(localStorage.getItem(CLIENT_KEY) || "{}"),
      };
    } catch {
      return defaultCompany;
    }
  });

  const [projects, setProjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(PROJECT_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const [consultantProjects, setConsultantProjects] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(CONSULTANT_PROJECT_KEY) || "[]"
      );
    } catch {
      return [];
    }
  });

  const [project, setProject] = useState({
    title: "",
    category: "",
    budget: "",
    description: "",
  });

  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "company", label: "Company Profile", icon: Building2 },
    { id: "projects", label: "My Projects", icon: FolderKanban },
    { id: "bookings", label: "Bookings", icon: CalendarDays },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const saveClientProjects = (updatedProjects) => {
    setProjects(updatedProjects);
    localStorage.setItem(
      PROJECT_KEY,
      JSON.stringify(updatedProjects)
    );
  };

  const saveConsultantProjects = (updatedProjects) => {
    setConsultantProjects(updatedProjects);
    localStorage.setItem(
      CONSULTANT_PROJECT_KEY,
      JSON.stringify(updatedProjects)
    );
  };

  const handleCompanyChange = (e) => {
    setCompany((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCompanySubmit = (e) => {
    e.preventDefault();
    localStorage.setItem(CLIENT_KEY, JSON.stringify(company));
    alert("Company profile updated successfully!");
  };

  const handleProjectChange = (e) => {
    setProject((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();

    const newProject = {
      ...project,
      id: Date.now(),
      status: "Open",
      budget: Number(project.budget),
      createdAt: new Date().toISOString(),
    };

    saveClientProjects([...projects, newProject]);

    setProject({
      title: "",
      category: "",
      budget: "",
      description: "",
    });

    setShowForm(false);
    setActiveTab("projects");
  };

  const deleteProject = (id) => {
    const linkedConsultantProjects = consultantProjects.filter(
      (item) => item.clientProjectId === id
    );

    if (linkedConsultantProjects.length > 0) {
      alert(
        "This project is assigned to a consultant. You cannot delete it."
      );
      return;
    }

    saveClientProjects(
      projects.filter((item) => item.id !== id)
    );
  };

  // Client confirms consultant's completion request
  const confirmCompletion = (consultantProjectId) => {
    const updatedConsultantProjects = consultantProjects.map((item) =>
      item.id === consultantProjectId
        ? {
            ...item,
            status: "Awaiting Admin Approval",
            clientConfirmedAt: new Date().toISOString(),
          }
        : item
    );

    saveConsultantProjects(updatedConsultantProjects);

    const selectedProject = consultantProjects.find(
      (item) => item.id === consultantProjectId
    );

    const updatedClientProjects = projects.map((item) =>
      item.id === selectedProject?.clientProjectId
        ? {
            ...item,
            status: "Awaiting Admin Approval",
          }
        : item
    );

    saveClientProjects(updatedClientProjects);

    alert("Completion confirmed! Waiting for admin approval.");
  };

  // Client rejects consultant's completion request
  const rejectCompletion = (consultantProjectId) => {
    const updatedConsultantProjects = consultantProjects.map((item) =>
      item.id === consultantProjectId
        ? {
            ...item,
            status: "In Progress",
            completionRequestedAt: null,
            clientConfirmedAt: null,
          }
        : item
    );

    saveConsultantProjects(updatedConsultantProjects);

    const selectedProject = consultantProjects.find(
      (item) => item.id === consultantProjectId
    );

    const updatedClientProjects = projects.map((item) =>
      item.id === selectedProject?.clientProjectId
        ? {
            ...item,
            status: "In Progress",
          }
        : item
    );

    saveClientProjects(updatedClientProjects);

    alert("Completion request rejected.");
  };

  const completionRequests = consultantProjects.filter(
    (item) =>
      item.status === "Awaiting Client Confirmation" &&
      projects.some(
        (clientProject) => clientProject.id === item.clientProjectId
      )
  );

  return (
    <>
      <Header />

      <main className="client-dashboard">
        <aside className="client-sidebar">
          <div className="client-user">
            <div className="client-avatar">
              {(company.name || "C").charAt(0).toUpperCase()}
            </div>

            <div>
              <h3>{company.name}</h3>
              <p>Client Account</p>
            </div>
          </div>

          <nav className="client-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={activeTab === item.id ? "active" : ""}
                  onClick={() => {
                    setActiveTab(item.id);
                    setShowForm(false);
                  }}
                >
                  <Icon size={19} />
                  {item.label}

                  {item.id === "projects" &&
                    completionRequests.length > 0 && (
                      <span className="client-notification-count">
                        {completionRequests.length}
                      </span>
                    )}
                </button>
              );
            })}
          </nav>

          <Link to="/" className="client-logout">
            <LogOut size={18} /> Back to Website
          </Link>
        </aside>

        <section className="client-main">
          {activeTab === "overview" && (
            <>
              <div className="client-heading">
                <div>
                  <span className="auth-tag">CLIENT PORTAL</span>
                  <h1>Welcome, {company.name}!</h1>
                  <p>Manage your projects and consultant bookings.</p>
                </div>

                <button
                  className="client-primary-btn"
                  onClick={() => {
                    setActiveTab("projects");
                    setShowForm(true);
                  }}
                >
                  <Plus size={17} /> Post a Project
                </button>
              </div>

              <div className="client-stats">
                <div className="client-stat-card">
                  <span>Total Projects</span>
                  <h2>{projects.length}</h2>
                </div>

                <div className="client-stat-card">
                  <span>Open Projects</span>
                  <h2>
                    {projects.filter((p) => p.status === "Open").length}
                  </h2>
                </div>

                <div className="client-stat-card">
                  <span>Completion Requests</span>
                  <h2>{completionRequests.length}</h2>
                </div>
              </div>

              <div className="client-content-card">
                <h2>Company Information</h2>
                <p><strong>Company:</strong> {company.name}</p>
                <p><strong>Website:</strong> {company.website}</p>
                <p><strong>Email:</strong> {company.email}</p>
                <p><strong>Country:</strong> {company.country}</p>

                <button
                  className="client-text-btn"
                  onClick={() => setActiveTab("company")}
                >
                  Edit Company Profile
                </button>
              </div>
            </>
          )}

          {activeTab === "company" && (
            <>
              <div className="client-heading">
                <div>
                  <span className="auth-tag">COMPANY DETAILS</span>
                  <h1>Company Profile</h1>
                  <p>Update your company information.</p>
                </div>
              </div>

              <form
                className="client-content-card"
                onSubmit={handleCompanySubmit}
              >
                <div className="client-form-grid">
                  {[
                    ["name", "Company Name"],
                    ["website", "Company Website"],
                    ["email", "Work Email"],
                    ["phone", "Phone Number"],
                    ["country", "Country"],
                  ].map(([name, label]) => (
                    <div className="client-field" key={name}>
                      <label>{label}</label>
                      <input
                        type={
                          name === "email"
                            ? "email"
                            : name === "website"
                              ? "url"
                              : "text"
                        }
                        name={name}
                        value={company[name]}
                        onChange={handleCompanyChange}
                        required
                      />
                    </div>
                  ))}

                  <div className="client-field">
                    <label>Company Size</label>
                    <select
                      name="companySize"
                      value={company.companySize}
                      onChange={handleCompanyChange}
                    >
                      <option value="1-10">1–10 Employees</option>
                      <option value="11-50">11–50 Employees</option>
                      <option value="51-200">51–200 Employees</option>
                      <option value="201-500">201–500 Employees</option>
                      <option value="500+">500+ Employees</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="client-primary-btn">
                  Save Company Details
                </button>
              </form>
            </>
          )}

          {activeTab === "projects" && (
            <>
              <div className="client-heading">
                <div>
                  <span className="auth-tag">PROJECT MANAGEMENT</span>
                  <h1>My Projects</h1>
                  <p>Post and manage your technology projects.</p>
                </div>

                <button
                  className="client-primary-btn"
                  onClick={() => setShowForm(!showForm)}
                >
                  <Plus size={17} />
                  {showForm ? "Close Form" : "Post a Project"}
                </button>
              </div>

              {completionRequests.length > 0 && (
                <div className="client-content-card">
                  <span className="auth-tag">ACTION REQUIRED</span>
                  <h2>Project Completion Requests</h2>
                  <p>
                    Review the consultant's work and confirm whether the
                    project has been completed.
                  </p>

                  {completionRequests.map((item) => (
                    <div
                      className="client-completion-request"
                      key={item.id}
                    >
                      <div>
                        <h3>{item.title}</h3>
                        <p>
                          Client Project: {item.clientProjectTitle}
                        </p>
                        <span className="client-status">
                          <Clock size={14} />
                          Awaiting Your Confirmation
                        </span>
                      </div>

                      <div className="client-completion-actions">
                        <button
                          type="button"
                          className="client-confirm-btn"
                          onClick={() => confirmCompletion(item.id)}
                        >
                          <CheckCircle size={16} />
                          Confirm Completion
                        </button>

                        <button
                          type="button"
                          className="client-reject-btn"
                          onClick={() => rejectCompletion(item.id)}
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showForm && (
                <form
                  className="client-content-card"
                  onSubmit={handleProjectSubmit}
                >
                  <h2>Post New Project</h2>

                  <div className="client-form-grid">
                    <div className="client-field">
                      <label>Project Title *</label>
                      <input
                        name="title"
                        value={project.title}
                        onChange={handleProjectChange}
                        placeholder="Enter project title"
                        required
                      />
                    </div>

                    <div className="client-field">
                      <label>Project Category *</label>
                      <select
                        name="category"
                        value={project.category}
                        onChange={handleProjectChange}
                        required
                      >
                        <option value="">Select category</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Software Development">Software Development</option>
                        <option value="Cloud Computing">Cloud Computing</option>
                        <option value="Data Science">Data Science</option>
                        <option value="Cybersecurity">Cybersecurity</option>
                        <option value="Mobile Development">Mobile Development</option>
                      </select>
                    </div>

                    <div className="client-field">
                      <label>Project Budget (USD) *</label>
                      <input
                        type="number"
                        name="budget"
                        min="1"
                        value={project.budget}
                        onChange={handleProjectChange}
                        placeholder="Enter budget"
                        required
                      />
                    </div>
                  </div>

                  <div className="client-field">
                    <label>Project Description *</label>
                    <textarea
                      name="description"
                      value={project.description}
                      onChange={handleProjectChange}
                      placeholder="Describe your project requirements..."
                      rows="5"
                      required
                    />
                  </div>

                  <button type="submit" className="client-primary-btn">
                    Publish Project
                  </button>
                </form>
              )}

              <div className="client-project-list">
                {projects.length === 0 ? (
                  <div className="client-empty">
                    <FolderKanban size={40} />
                    <h3>No projects posted yet</h3>
                    <p>Post your first project to get started.</p>
                  </div>
                ) : (
                  projects.map((item) => (
                    <div className="client-project-card" key={item.id}>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.category}</p>
                        <p>{item.description}</p>
                        <strong>${item.budget} USD</strong>
                        <span className="client-status">{item.status}</span>
                      </div>

                      <button
                        className="client-delete-btn"
                        onClick={() => deleteProject(item.id)}
                        aria-label="Delete project"
                        type="button"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {activeTab === "bookings" && (
            <div className="client-content-card">
              <span className="auth-tag">CONSULTANT BOOKINGS</span>
              <h1>My Bookings</h1>

              <div className="client-empty">
                <CalendarDays size={40} />
                <h3>No bookings yet</h3>
                <p>Your consultant bookings will appear here.</p>
                <Link to="/consultants">Find Consultants</Link>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="client-content-card">
              <span className="auth-tag">ACCOUNT SETTINGS</span>
              <h1>Settings</h1>
              <p>Account preferences and settings will appear here.</p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ClientDashboard;
