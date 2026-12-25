
import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ArrowRight,
  Code2,
  Cloud,
  Database,
  Palette,
  ShieldCheck,
  Smartphone,
  Globe,
  Cpu,
  ArrowUpRight,
  MapPin,
  Star,
  BadgeCheck,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import consultants from "../data/consultants";

// Consultant categories
const categories = [
  {
    name: "Web Development",
    icon: <Code2 size={27} />,
    count: "Web technologies",
    description: "Build modern websites and web applications.",
  },
  {
    name: "Cloud Computing",
    icon: <Cloud size={27} />,
    count: "AWS, Azure & GCP",
    description: "Cloud infrastructure, deployment and solutions.",
  },
  {
    name: "Database Management",
    icon: <Database size={27} />,
    count: "SQL & NoSQL",
    description: "Manage, optimize and secure business data.",
  },
  {
    name: "UI / UX Design",
    icon: <Palette size={27} />,
    count: "Creative design",
    description: "Create intuitive and engaging user experiences.",
  },
  {
    name: "Cybersecurity",
    icon: <ShieldCheck size={27} />,
    count: "Security solutions",
    description: "Protect systems, networks and digital assets.",
  },
  {
    name: "Mobile Development",
    icon: <Smartphone size={27} />,
    count: "Android & iOS",
    description: "Develop applications for mobile platforms.",
  },
  {
    name: "IT Consulting",
    icon: <Globe size={27} />,
    count: "Technology strategy",
    description: "Get expert guidance for technology decisions.",
  },
  {
    name: "AI & Automation",
    icon: <Cpu size={27} />,
    count: "AI-powered solutions",
    description: "Automate workflows with intelligent solutions.",
  },
];

// Demo featured consultants
const featuredConsultants = [
  {
    id: 5,
    name: "Michael Scott",
    role: "Senior Software Architect",
    skills: ["Architecture", "Java", "Microservices"],
    location: "Chicago, USA",
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 6,
    name: "Sophia Martinez",
    role: "Cybersecurity Expert",
    skills: ["Security", "Networking", "Cloud"],
    location: "Madrid, Spain",
    image: "https://i.pravatar.cc/150?img=45",
  },
  {
    id: 7,
    name: "James Anderson",
    role: "AI Consultant",
    skills: ["Python", "Machine Learning", "AI"],
    location: "Berlin, Germany",
    image: "https://i.pravatar.cc/150?img=14",
  },
  {
    id: 8,
    name: "Olivia Taylor",
    role: "Database Consultant",
    skills: ["SQL", "PostgreSQL", "Database"],
    location: "Dubai, UAE",
    image: "https://i.pravatar.cc/150?img=48",
  },
];

function readHomepageConsultants() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("homepageConsultants") || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Unable to read homepage consultants:", error);
    return [];
  }
}

function isActiveFeature(expiryDate) {
  if (!expiryDate) return false;

  const expiry = new Date(expiryDate).getTime();

  return !Number.isNaN(expiry) && expiry > Date.now();
}

// Reusable consultant card
function ConsultantCard({ consultant, featured = false }) {
  const name = consultant.name || consultant.fullName || "Consultant";
  const role =
    consultant.title ||
    consultant.professionalTitle ||
    consultant.role ||
    "Technical Consultant";

  const skills = Array.isArray(consultant.skills)
    ? consultant.skills
    : typeof consultant.technicalSkills === "string"
      ? consultant.technicalSkills.split(",").map((skill) => skill.trim())
      : [];

  return (
    <article className="consultant-card">
      {featured && (
        <span className="featured-badge">
          <Star size={13} fill="currentColor" /> Featured
        </span>
      )}

      <div className="consultant-card-top">
        <img
          src={
            consultant.image ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`
          }
          alt={`Profile of ${name}`}
          className="consultant-image"
        />

        <div className="consultant-info">
          <h3>{name}</h3>
          <p>{role}</p>
        </div>

        <BadgeCheck className="verified-icon" size={20} />
      </div>

      <div className="consultant-location">
        <MapPin size={15} />
        {consultant.location || "Location not specified"}
      </div>

      <div className="consultant-skills">
        {skills.filter(Boolean).slice(0, 5).map((skill, index) => (
          <span key={index}>{skill}</span>
        ))}
      </div>

      <Link to={`/consultant/${consultant.id}`} className="profile-btn">
        View Profile <ArrowRight size={16} />
      </Link>
    </article>
  );
}

function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const [registeredConsultants, setRegisteredConsultants] = useState(
    readHomepageConsultants
  );

  // Refresh localStorage data when the browser tab becomes active again.
// Refresh localStorage data when the browser tab becomes active again.
useEffect(() => {
  const refreshConsultants = () => {
    setRegisteredConsultants(readHomepageConsultants());
  };

  window.addEventListener("focus", refreshConsultants);
  window.addEventListener("storage", refreshConsultants);

  // Refresh consultant expiry status every 60 seconds
  const interval = window.setInterval(refreshConsultants, 60000);

  return () => {
    window.removeEventListener("focus", refreshConsultants);
    window.removeEventListener("storage", refreshConsultants);
    window.clearInterval(interval);
  };
}, []);

// Complimentary featured new members
const newConsultants = useMemo(() => {
  const activeNewMembers = registeredConsultants
    .filter((consultant) => {
      return (
        consultant.isComplimentaryFeatured === true &&
        isActiveFeature(consultant.featuringEndDate)
      );
    })
    .sort(
      (a, b) =>
        new Date(b.registeredAt || 0) -
        new Date(a.registeredAt || 0)
    );

  const registeredEmails = new Set(
    registeredConsultants
      .map((consultant) => consultant.email?.trim().toLowerCase())
      .filter(Boolean)
  );

  const directoryConsultants = consultants.filter((consultant) => {
    const email = consultant.email?.trim().toLowerCase();

    return !email || !registeredEmails.has(email);
  });

  const seenIds = new Set();

  const uniqueConsultants = [
    ...activeNewMembers,
    ...directoryConsultants,
  ].filter((consultant) => {
    const id = String(consultant.id);

    if (seenIds.has(id)) return false;

    seenIds.add(id);
    return true;
  });

  return uniqueConsultants.slice(0, 30);
}, [registeredConsultants]);

  // Paid featured consultants
  const paidFeaturedConsultants = useMemo(() => {
    const activePaidMembers = registeredConsultants
      .filter((consultant) =>
        isActiveFeature(consultant.paidFeaturedUntil)
      )
      .map((consultant) => ({
        ...consultant,
        id: consultant.id,
        name: consultant.name || consultant.fullName,
        title:
          consultant.title ||
          consultant.professionalTitle,
        skills:
          consultant.skills ||
          (typeof consultant.technicalSkills === "string"
            ? consultant.technicalSkills.split(",").map((skill) => skill.trim())
            : []),
      }));

    return activePaidMembers;
  }, [registeredConsultants]);

  // Keep demo featured consultants and active paid listings together.
  const allFeaturedConsultants = useMemo(() => {
    const combined = [
      ...paidFeaturedConsultants,
      ...featuredConsultants,
    ];

    const seenIds = new Set();

    return combined.filter((consultant) => {
      const id = String(consultant.id);

      if (seenIds.has(id)) return false;

      seenIds.add(id);
      return true;
    });
  }, [paidFeaturedConsultants]);

  // Search consultants
  const filteredConsultants = useMemo(() => {
    const query = search.trim().toLowerCase();
    const place = location.trim().toLowerCase();

    if (!query && !place) {
      return [];
    }

    return consultants.filter((consultant) => {
      const searchableText = [
        consultant.name,
        consultant.title,
        consultant.role,
        consultant.summary,
        consultant.location,
        ...(consultant.skills || []),
        ...(consultant.programmingLanguages || []),
        ...(consultant.spokenLanguages || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      const matchesLocation =
        !place ||
        (consultant.location || "").toLowerCase().includes(place);

      return matchesSearch && matchesLocation;
    });
  }, [search, location]);

  return (
    <>
      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <div className="hero-tag">
                <Code2 size={16} />
                Technical Consultants Directory
              </div>

              <h1>
                Find the Right
                <span> Technical Experts </span>
                for Your Business
              </h1>

              <p>
                Connect with experienced technical consultants for
                technology planning, software development, cloud solutions,
                and expert technical guidance.
              </p>

              <form
                className="hero-search"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="search-field">
                  <Search size={21} />

                  <input
                    type="text"
                    placeholder="Search skills, e.g. Java, Python, React..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="search-divider"></div>

                <div className="search-field location-field">
                  <MapPin size={20} />

                  <input
                    type="text"
                    placeholder="Enter location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <button type="submit" className="search-button">
                  Search Consultants
                </button>
              </form>

              {(search.trim() || location.trim()) && (
                <div className="home-search-results">
                  <div className="home-search-results-heading">
                    <h3>Search Results</h3>

                    <span>
                      {filteredConsultants.length} consultants found
                    </span>
                  </div>

                  {filteredConsultants.length > 0 ? (
                    <div className="home-search-results-list">
                      {filteredConsultants.slice(0, 5).map((consultant) => (
                        <div
                          className="home-search-result"
                          key={consultant.id}
                        >
                          <img
                            src={consultant.image}
                            alt={consultant.name}
                          />

                          <div className="home-search-result-info">
                            <h4>{consultant.name}</h4>
                            <p>{consultant.title || consultant.role}</p>

                            <span>
                              <MapPin size={13} />
                              {consultant.location}
                            </span>
                          </div>

                          <Link to={`/consultant/${consultant.id}`}>
                            View Profile <ArrowRight size={15} />
                          </Link>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-home-results">
                      No consultants found. Try another skill or location.
                    </p>
                  )}

                  {filteredConsultants.length > 5 && (
                    <p className="home-results-note">
                      Showing first 5 matching consultants.
                    </p>
                  )}
                </div>
              )}

              <div className="hero-actions">
                <Link to="/consultants" className="hero-primary-btn">
                  Find a Consultant <ArrowRight size={18} />
                </Link>

                <Link to="/contact" className="hero-secondary-btn">
                  Get in Touch
                </Link>
              </div>

              <div className="hero-note">
                <span>✓</span>
                Discover experts across multiple technology fields
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-card">
                <div className="visual-icon">
                  <Code2 size={30} />
                </div>

                <h3>Technology Expertise</h3>

                <p>
                  Find professionals with the skills your business needs.
                </p>

                <div className="skill-tags">
                  <span>Java</span>
                  <span>Python</span>
                  <span>AWS</span>
                  <span>WordPress</span>
                  <span>React</span>
                  <span>Cloud</span>
                </div>

                <div className="visual-bottom">
                  <div className="visual-avatar">T</div>

                  <div>
                    <h4>Expert Network</h4>
                    <p>Connect. Collaborate. Grow.</p>
                  </div>
                </div>
              </div>

              <div className="floating-badge">
                <span>✦</span> Find your expertise
              </div>
            </div>
          </div>
        </section>

        {/* CONSULTANT CATEGORIES */}
        <section className="categories-section">
          <div className="section-container">
            <div className="section-heading">
              <span className="section-tag">EXPLORE EXPERTISE</span>

              <h2>
                Explore Our <span>Consultant Categories</span>
              </h2>

              <p>
                Discover skilled professionals across different technology
                domains and find the right expertise for your business.
              </p>
            </div>

            <div className="categories-grid">
              {categories.map((category, index) => (
                <Link
                  to={`/consultants?category=${encodeURIComponent(
                    category.name
                  )}`}
                  className="category-card"
                  key={index}
                >
                  <div className="category-card-top">
                    <div className="category-icon">{category.icon}</div>

                    <ArrowUpRight
                      className="category-arrow"
                      size={21}
                    />
                  </div>

                  <div className="category-card-content">
                    <h3>{category.name}</h3>
                    <span className="category-count">
                      {category.count}
                    </span>
                    <p>{category.description}</p>
                  </div>

                  <div className="category-explore">
                    Explore Category <ArrowRight size={15} />
                  </div>
                </Link>
              ))}
            </div>

            <div className="categories-bottom">
              <Link to="/consultants" className="view-all-btn">
                View All Consultants <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* NEW CONSULTANTS */}
        <section className="showcase-section">
          <div className="section-container">
            <div className="showcase-heading">
              <div>
                <span className="section-tag">RECENTLY JOINED</span>
                <h2>
                  New <span>Consultants</span>
                </h2>

                <p>
                  Meet professionals who have recently joined our directory.
                </p>
              </div>

              <Link to="/consultants" className="showcase-view-all">
                View All <ArrowRight size={16} />
              </Link>
            </div>

            <div className="consultants-grid">
              {newConsultants.slice(0, 4).map((consultant) => (
                <ConsultantCard
                  key={consultant.id}
                  consultant={consultant}
                />
              ))}
            </div>
          </div>
        </section>

        {/* PAID FEATURED CONSULTANTS */}
        <section className="showcase-section featured-section">
          <div className="section-container">
            <div className="showcase-heading">
              <div>
                <span className="section-tag">TOP PROFESSIONALS</span>
                <h2>
                  Featured <span>Consultants</span>
                </h2>

                <p>
                  Explore selected professionals and paid featured members.
                </p>
              </div>

              <Link to="/consultants" className="showcase-view-all">
                View All <ArrowRight size={16} />
              </Link>
            </div>

            <div className="consultants-grid">
              {allFeaturedConsultants.map((consultant) => (
                <ConsultantCard
                  key={consultant.id}
                  consultant={consultant}
                  featured
                />
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT PLATFORM SECTION */}
        <section className="about-section">
          <div className="section-container about-container">
            <div className="about-content">
              <span className="section-tag">ABOUT OUR PLATFORM</span>

              <h2>
                Connecting Businesses with
                <span> Technical Expertise</span>
              </h2>

              <p>
                Our directory helps businesses discover experienced technical
                consultants who can guide technology decisions, solve complex
                challenges and support digital transformation.
              </p>

              <div className="about-points">
                <div>
                  <span>✓</span>
                  Discover professionals across technology domains.
                </div>

                <div>
                  <span>✓</span>
                  Explore consultant expertise and professional profiles.
                </div>

                <div>
                  <span>✓</span>
                  Connect with experts for your business requirements.
                </div>
              </div>

              <Link to="/consultants" className="about-btn">
                Explore Consultants <ArrowRight size={17} />
              </Link>
            </div>

            <div className="about-visual">
              <div className="about-main-card">
                <Code2 size={45} />
                <h3>Technology Meets Expertise</h3>

                <p>
                  Find the right technical knowledge to move your business forward.
                </p>
              </div>

              <div className="about-small-card">
                <Cloud size={25} />
                <span>Cloud Solutions</span>
              </div>
            </div>
          </div>
        </section>

        {/* REGISTRATION CTA SECTION */}
        <section className="registration-section">
          <div className="section-container">
            <div className="registration-heading">
              <span className="section-tag">GET STARTED</span>

              <h2>
                Be Part of Our
                <span> Expert Network</span>
              </h2>

              <p>
                Whether you are looking for technical expertise or want to
                showcase your professional skills, we have a place for you.
              </p>
            </div>

            <div className="registration-grid">
              <div className="registration-card consultant-cta">
                <div className="registration-icon">
                  <Code2 size={30} />
                </div>

                <h3>Are You a Technical Consultant?</h3>

                <p>
                  Showcase your technical expertise, highlight your experience
                  and connect with businesses looking for professional guidance.
                </p>

                <Link to="/auth" className="registration-btn">
                  Join as a Consultant <ArrowRight size={17} />
                </Link>
              </div>

              <div className="registration-card client-cta">
                <div className="registration-icon">
                  <Globe size={30} />
                </div>

                <h3>Looking for Technical Experts?</h3>

                <p>
                  Find skilled professionals who can help with your technology
                  planning, development and consulting requirements.
                </p>

                <Link to="/auth" className="registration-btn">
                  Post a Project <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
