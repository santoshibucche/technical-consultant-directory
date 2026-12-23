
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  FolderTree,
  Trash2,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import categories from "../data/categories";

const PROFILE_KEY = "consultantProfile_1";

function getSavedCategories() {
  try {
    const profile = JSON.parse(
      localStorage.getItem(PROFILE_KEY) || "{}"
    );

    return Array.isArray(profile.categories)
      ? profile.categories
      : [];
  } catch {
    return [];
  }
}

function saveCategories(updatedCategories) {
  try {
    const profile = JSON.parse(
      localStorage.getItem(PROFILE_KEY) || "{}"
    );

    localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify({
        ...profile,
        categories: updatedCategories,
      })
    );
  } catch {
    console.error("Unable to save consultant categories.");
  }
}

function CategoryHierarchy() {
  const [mainCategory, setMainCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [specialisation, setSpecialisation] = useState("");

  const [selectedCategories, setSelectedCategories] =
    useState(getSavedCategories);

  const selectedMain = categories.find(
    (item) => item.id === Number(mainCategory)
  );

  const availableSubcategories =
    selectedMain?.subcategories || [];

  const selectedSub = availableSubcategories.find(
    (item) => item.id === Number(subcategory)
  );

  const availableSpecialisations =
    selectedSub?.specialisations || [];

  const handleMainChange = (e) => {
    setMainCategory(e.target.value);
    setSubcategory("");
    setSpecialisation("");
  };

  const handleSubChange = (e) => {
    setSubcategory(e.target.value);
    setSpecialisation("");
  };

  const handleAddCategory = () => {
    if (!selectedMain || !selectedSub || !specialisation) {
      alert("Please select all three category levels.");
      return;
    }

    const newCategory = {
      main: selectedMain.name,
      sub: selectedSub.name,
      specialisation,
    };

    const alreadyExists = selectedCategories.some(
      (item) =>
        item.main === newCategory.main &&
        item.sub === newCategory.sub &&
        item.specialisation === newCategory.specialisation
    );

    if (alreadyExists) {
      alert("This specialisation is already selected.");
      return;
    }

    const updatedCategories = [
      ...selectedCategories,
      newCategory,
    ];

    setSelectedCategories(updatedCategories);
    saveCategories(updatedCategories);

    setMainCategory("");
    setSubcategory("");
    setSpecialisation("");

    alert("Expertise added successfully!");
  };

  const removeCategory = (index) => {
    const updatedCategories = selectedCategories.filter(
      (_, i) => i !== index
    );

    setSelectedCategories(updatedCategories);
    saveCategories(updatedCategories);
  };

  return (
    <>
      <Header />

      <main className="category-page">
        <div className="category-container">

          <Link
            to="/consultant-dashboard"
            className="category-back"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="category-heading">
            <span className="auth-tag">
              EXPERTISE MANAGEMENT
            </span>

            <h1>Select Your Technical Expertise</h1>

            <p>
              Choose your main category, subcategory and
              specialisation to showcase your professional skills.
            </p>
          </div>

          <div className="category-layout">

            <section className="category-selection-card">
              <div className="category-card-heading">
                <FolderTree size={23} />

                <div>
                  <h2>Category Selection</h2>
                  <p>Select your expertise level by level.</p>
                </div>
              </div>

              <div className="category-field">
                <label>1. Main Category</label>

                <select
                  value={mainCategory}
                  onChange={handleMainChange}
                >
                  <option value="">
                    Select main category
                  </option>

                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="category-field">
                <label>2. Subcategory</label>

                <select
                  value={subcategory}
                  onChange={handleSubChange}
                  disabled={!mainCategory}
                >
                  <option value="">
                    Select subcategory
                  </option>

                  {availableSubcategories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="category-field">
                <label>3. Specialisation</label>

                <select
                  value={specialisation}
                  onChange={(e) =>
                    setSpecialisation(e.target.value)
                  }
                  disabled={!subcategory}
                >
                  <option value="">
                    Select specialisation
                  </option>

                  {availableSpecialisations.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <button
                className="category-add-btn"
                onClick={handleAddCategory}
                type="button"
                disabled={!specialisation}
              >
                Add Selected Expertise
              </button>
            </section>

            <section className="selected-category-card">
              <div className="selected-heading">
                <div>
                  <h2>My Selected Expertise</h2>

                  <p>
                    {selectedCategories.length} specialisations selected
                  </p>
                </div>

                <CheckCircle2 size={24} />
              </div>

              {selectedCategories.length === 0 ? (
                <div className="category-empty">
                  <FolderTree size={38} />

                  <h3>No expertise selected</h3>

                  <p>
                    Your selected specialisations will appear here.
                  </p>
                </div>
              ) : (
                <div className="selected-category-list">
                  {selectedCategories.map((item, index) => (
                    <div
                      className="selected-category-item"
                      key={`${item.main}-${item.sub}-${item.specialisation}`}
                    >
                      <div>
                        <span>{item.main}</span>
                        <h3>{item.sub}</h3>
                        <p>{item.specialisation}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeCategory(index)}
                        aria-label="Remove expertise"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <section className="category-hierarchy-card">
            <h2>Available Category Hierarchy</h2>

            <p>
              Explore all technical categories available in
              the TechConnect directory.
            </p>

            {categories.map((main) => (
              <div key={main.id} className="hierarchy-main">
                <h3>{main.name}</h3>

                {main.subcategories.map((sub) => (
                  <div
                    key={sub.id}
                    className="hierarchy-sub"
                  >
                    <h4>{sub.name}</h4>

                    <div className="hierarchy-tags">
                      {sub.specialisations.map((spec) => (
                        <span key={spec}>{spec}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default CategoryHierarchy;
