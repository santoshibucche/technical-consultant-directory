
import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  SlidersHorizontal,
  ArrowRight,
  Users,
  X,
  Languages,
  BadgeCheck,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import consultants from "../data/consultants";

const MEMBERSHIPS = [
  "Standard Member",
  "Verified Consultant",
  "Premium Consultant",
  "Exclusive Partner",
];

const BUDGETS = [
  { label: "Under $25", min: 0, max: 24.99 },
  { label: "$25–$50", min: 25, max: 50 },
  { label: "$50–$100", min: 50, max: 100 },
  { label: "$100–$200", min: 100, max: 200 },
  { label: "$200 and above", min: 200, max: Infinity },
];

const getValue = (person, keys, fallback = "") => {
  for (const key of keys) {
    if (person[key] !== undefined && person[key] !== null && person[key] !== "") {
      return person[key];
    }
  }
  return fallback;
};

const getArray = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.trim()) {
    return value.split(",").map((item) => item.trim());
  }
  return [];
};

const getMembership = (person) =>
  getValue(person, ["membership", "membershipStatus", "plan"], "Standard Member");

const getLanguages = (person) =>
  getArray(getValue(person, ["languages", "spokenLanguages"], []));

const getRate = (person) =>
  Number(getValue(person, ["hourlyRate", "budget"], 0));

const getWorkingDays = (person) =>
  getArray(getValue(person, ["workingDays", "availableDays"], []));

const getMembershipColor = (membership) => {
  if (membership === "Exclusive Partner") return "#8b6a23";
  if (membership === "Premium Consultant") return "#7354b5";
  if (membership === "Verified Consultant") return "#159a9c";
  return "#71808d";
};

function Consultants() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );
  const [selectedSkill, setSelectedSkill] = useState(
    searchParams.get("skill") || "All"
  );
  const [selectedLanguage, setSelectedLanguage] = useState(
    searchParams.get("language") || "All"
  );
  const [selectedCountry, setSelectedCountry] = useState(
    searchParams.get("country") || "All"
  );
  const [selectedState, setSelectedState] = useState(
    searchParams.get("state") || "All"
  );
  const [selectedCity, setSelectedCity] = useState(
    searchParams.get("city") || "All"
  );
  const [selectedBudget, setSelectedBudget] = useState(
    searchParams.get("budget") || "All"
  );
  const [selectedMembership, setSelectedMembership] = useState(
    searchParams.get("membership") || "All"
  );
  const [selectedAvailability, setSelectedAvailability] = useState(
    searchParams.get("availability") || "All"
  );
  const [sortBy, setSortBy] = useState(
    searchParams.get("sort") || "newest"
  );

  const skills = useMemo(
    () => [
      ...new Set(consultants.flatMap((person) => getArray(person.skills))),
    ].sort(),
    []
  );

  const languages = useMemo(
    () => [
      ...new Set(consultants.flatMap(getLanguages)),
    ].sort(),
    []
  );

  const countries = useMemo(
    () => [
      ...new Set(
        consultants.map((person) =>
          getValue(person, ["country"], "")
        ).filter(Boolean)
      ),
    ].sort(),
    []
  );

  const states = useMemo(
    () => [
      ...new Set(
        consultants
          .filter((person) =>
            selectedCountry === "All" ||
            getValue(person, ["country"]) === selectedCountry
          )
          .map((person) => getValue(person, ["state"], ""))
          .filter(Boolean)
      ),
    ].sort(),
    [selectedCountry]
  );

  const cities = useMemo(
    () => [
      ...new Set(
        consultants
          .filter((person) =>
            (selectedCountry === "All" ||
              getValue(person, ["country"]) === selectedCountry) &&
            (selectedState === "All" ||
              getValue(person, ["state"]) === selectedState)
          )
          .map((person) =>
            getValue(person, ["city"], "")
          )
          .filter(Boolean)
      ),
    ].sort(),
    [selectedCountry, selectedState]
  );

  const filteredConsultants = useMemo(() => {
    let results = consultants.filter((person) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        !search ||
        person.name?.toLowerCase().includes(search) ||
        person.title?.toLowerCase().includes(search) ||
        getArray(person.skills).some((skill) =>
          skill.toLowerCase().includes(search)
        );

      const matchesSkill =
        selectedSkill === "All" ||
        getArray(person.skills).some(
          (skill) => skill.toLowerCase() === selectedSkill.toLowerCase()
        );

      const matchesLanguage =
        selectedLanguage === "All" ||
        getLanguages(person).some(
          (language) =>
            language.toLowerCase() === selectedLanguage.toLowerCase()
        );

      const matchesCountry =
        selectedCountry === "All" ||
        getValue(person, ["country"]) === selectedCountry;

      const matchesState =
        selectedState === "All" ||
        getValue(person, ["state"]) === selectedState;

      const matchesCity =
        selectedCity === "All" ||
        getValue(person, ["city"]) === selectedCity;

      const budget = BUDGETS.find(
        (item) => item.label === selectedBudget
      );

      const rate = getRate(person);

      const matchesBudget =
        selectedBudget === "All" ||
        (budget && rate >= budget.min && rate <= budget.max);

      const matchesMembership =
        selectedMembership === "All" ||
        getMembership(person) === selectedMembership;

      const workingDays = getWorkingDays(person);

      const matchesAvailability =
        selectedAvailability === "All" ||
        (selectedAvailability === "Available" &&
          (person.isAvailable === true || workingDays.length > 0)) ||
        (selectedAvailability === "Unavailable" &&
          person.isAvailable === false);

      return (
        matchesSearch &&
        matchesSkill &&
        matchesLanguage &&
        matchesCountry &&
        matchesState &&
        matchesCity &&
        matchesBudget &&
        matchesMembership &&
        matchesAvailability
      );
    });

    if (sortBy === "price-low") {
      results.sort((a, b) => getRate(a) - getRate(b));
    } else if (sortBy === "price-high") {
      results.sort((a, b) => getRate(b) - getRate(a));
    } else if (sortBy === "name") {
      results.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "membership") {
      results.sort(
        (a, b) =>
          MEMBERSHIPS.indexOf(getMembership(b)) -
          MEMBERSHIPS.indexOf(getMembership(a))
      );
    }

    return results;
  }, [
    searchTerm,
    selectedSkill,
    selectedLanguage,
    selectedCountry,
    selectedState,
    selectedCity,
    selectedBudget,
    selectedMembership,
    selectedAvailability,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedSkill("All");
    setSelectedLanguage("All");
    setSelectedCountry("All");
    setSelectedState("All");
    setSelectedCity("All");
    setSelectedBudget("All");
    setSelectedMembership("All");
    setSelectedAvailability("All");
    setSortBy("newest");
    setSearchParams({});
  };

  useEffect(() => {
    const params = {};

    if (searchTerm) params.search = searchTerm;
    if (selectedSkill !== "All") params.skill = selectedSkill;
    if (selectedLanguage !== "All") params.language = selectedLanguage;
    if (selectedCountry !== "All") params.country = selectedCountry;
    if (selectedState !== "All") params.state = selectedState;
    if (selectedCity !== "All") params.city = selectedCity;
    if (selectedBudget !== "All") params.budget = selectedBudget;
    if (selectedMembership !== "All") params.membership = selectedMembership;
    if (selectedAvailability !== "All") params.availability = selectedAvailability;
    if (sortBy !== "newest") params.sort = sortBy;

    setSearchParams(params, { replace: true });
  }, [
    searchTerm,
    selectedSkill,
    selectedLanguage,
    selectedCountry,
    selectedState,
    selectedCity,
    selectedBudget,
    selectedMembership,
    selectedAvailability,
    sortBy,
    setSearchParams,
  ]);

  const activeFilterCount = [
    selectedSkill,
    selectedLanguage,
    selectedCountry,
    selectedState,
    selectedCity,
    selectedBudget,
    selectedMembership,
    selectedAvailability,
  ].filter((value) => value !== "All").length;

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
              Discover technical experts by skills, language,
              location, budget and availability.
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
              {activeFilterCount > 0 && (
                <span className="filter-count">{activeFilterCount}</span>
              )}
            </div>

            <div className="consultants-filter-grid">
              <select value={selectedSkill} onChange={(e) => setSelectedSkill(e.target.value)}>
                <option value="All">All Programming Skills</option>
                {skills.map((skill) => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>

              <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)}>
                <option value="All">All Languages</option>
                {languages.map((language) => (
                  <option key={language} value={language}>{language}</option>
                ))}
              </select>

              <select value={selectedCountry} onChange={(e) => {
                setSelectedCountry(e.target.value);
                setSelectedState("All");
                setSelectedCity("All");
              }}>
                <option value="All">All Countries</option>
                {countries.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>

              <select value={selectedState} onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedCity("All");
              }}>
                <option value="All">All States</option>
                {states.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>

              <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                <option value="All">All Cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>

              <select value={selectedBudget} onChange={(e) => setSelectedBudget(e.target.value)}>
                <option value="All">All Hourly Budgets</option>
                {BUDGETS.map((budget) => (
                  <option key={budget.label} value={budget.label}>{budget.label}</option>
                ))}
              </select>

              <select value={selectedMembership} onChange={(e) => setSelectedMembership(e.target.value)}>
                <option value="All">All Membership Plans</option>
                {MEMBERSHIPS.map((membership) => (
                  <option key={membership} value={membership}>{membership}</option>
                ))}
              </select>

              <select value={selectedAvailability} onChange={(e) => setSelectedAvailability(e.target.value)}>
                <option value="All">Any Availability</option>
                <option value="Available">Has Working Schedule</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>

            <div className="filter-bottom-row">
              <div className="sort-control">
                <label htmlFor="consultant-sort">Sort by:</label>
                <select id="consultant-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="newest">Default order</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                  <option value="membership">Membership: Highest First</option>
                </select>
              </div>

              <button className="clear-filters-btn" onClick={clearFilters}>
                <X size={15} /> Clear All Filters
              </button>
            </div>
          </div>

          <div className="consultants-grid">
            {filteredConsultants.map((person) => {
              const membership = getMembership(person);
              const personLanguages = getLanguages(person);

              return (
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

                  <div
                    className="consultant-membership-badge"
                    style={{
                      color: getMembershipColor(membership),
                      background: `${getMembershipColor(membership)}15`,
                    }}
                  >
                    <BadgeCheck size={14} /> {membership}
                  </div>

                  <div className="consultant-location">
                    <MapPin size={16} />
                    {person.location}
                  </div>

                  <div className="consultant-experience">
                    <BriefcaseBusiness size={16} />
                    {person.experience} Experience
                  </div>

                  {personLanguages.length > 0 && (
                    <div className="consultant-extra-info">
                      <Languages size={15} />
                      {personLanguages.join(", ")}
                    </div>
                  )}

                  <div className="consultant-skills">
                    {getArray(person.skills).slice(0, 4).map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <div className="consultant-card-bottom">
                    <div>
                      <span className="rate-label">Hourly Rate</span>
                      <h4>${getRate(person)}<small>/hr</small></h4>
                    </div>

                    <Link
                      to={`/consultant/${person.id}`}
                      className="view-profile-btn"
                    >
                      View Profile <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredConsultants.length === 0 && (
            <div className="consultants-empty">
              <Search size={35} />
              <h3>No exact match found</h3>
              <p>
                Try changing your search criteria to discover more consultants.
              </p>
              <button onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Consultants;
