
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  SlidersHorizontal,
  ArrowRight,
  Users,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import consultants from "../data/consultants";

function Consultants() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const skills = [
    "All",
    "Java",
    "Python",
    "React",
    "AWS",
    "WordPress",
    "Node.js",
    "UI/UX",
  ];

  const locations = [
    "All",
    ...new Set(consultants.map((person) => person.location)),
  ];

  const filteredConsultants = useMemo(() => {
    return consultants.filter((person) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        person.name.toLowerCase().includes(search) ||
        person.title.toLowerCase().includes(search) ||
        person.skills.some((skill) =>
          skill.toLowerCase().includes(search)
        );

      const matchesSkill =
        selectedSkill === "All" ||
        person.skills.some((skill) =>
          skill.toLowerCase().includes(selectedSkill.toLowerCase())
        );

      const matchesLocation =
        selectedLocation === "All" ||
        person.location === selectedLocation;

      return matchesSearch && matchesSkill && matchesLocation;
    });
  }, [searchTerm, selectedSkill, selectedLocation]);

  return (
    <>
      <Header />

      <main className="consultants-page">
        <section className="consultants-hero">
          <div className="consultants-hero-content">
            <span className="consultants-tag">
              <Users size={16} /> EXPLORE EXPERTISE
            </span>

            <h1>
              Find the Right <span>Consultant</span>
              <br /> for Your Business
            </h1>

            <p>
              Connect with experienced professionals and find the right
              expertise for your next project.
            </p>

            <div className="consultants-search">
              <Search size={21} />
              <input
                type="text"
                placeholder="Search by name, skill or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className="consultants-container">
          <div className="consultants-heading">
            <div>
              <h2>Explore Consultants</h2>
              <p>Discover professionals ready to work with you.</p>
            </div>

            <div className="consultants-count">
              {filteredConsultants.length} Consultants Found
            </div>
          </div>

          <div className="consultants-filters">
            <div className="filter-label">
              <SlidersHorizontal size={18} />
              Filters
            </div>

            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
            >
              {skills.map((skill) => (
                <option key={skill} value={skill}>
                  {skill === "All" ? "All Skills" : skill}
                </option>
              ))}
            </select>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location === "All" ? "All Locations" : location}
                </option>
              ))}
            </select>
          </div>

          <div className="consultants-grid">
            {filteredConsultants.map((person) => (
              <article className="consultant-card" key={person.id}>
                <div className="consultant-card-top">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="consultant-avatar"
                    loading="lazy"
                  />

                  <div className="consultant-card-info">
                    <h3>{person.name}</h3>
                    <p>{person.title}</p>
                  </div>
                </div>

                <div className="consultant-location">
                  <MapPin size={16} />
                  {person.location}
                </div>

                <div className="consultant-experience">
                  <BriefcaseBusiness size={16} />
                  {person.experience} Experience
                </div>

                <div className="consultant-skills">
                  {person.skills.slice(0, 4).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="consultant-card-bottom">
                  <div>
                    <span className="rate-label">Hourly Rate</span>
                    <h4>${person.hourlyRate}<small>/hr</small></h4>
                  </div>

                  <Link
                    to={`/consultant/${person.id}`}
                    className="view-profile-btn"
                  >
                    View Profile <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredConsultants.length === 0 && (
            <div className="consultants-empty">
              <Search size={35} />
              <h3>No consultants found</h3>
              <p>Try changing your search or filters.</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedSkill("All");
                  setSelectedLocation("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Consultants;
