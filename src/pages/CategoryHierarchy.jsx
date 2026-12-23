
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, FolderTree } from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import categories from "../data/categories";

function CategoryHierarchy() {
  const [mainCategory, setMainCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [specialisation, setSpecialisation] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const selectedMain = categories.find(
    (item) => item.id === Number(mainCategory)
  );

  const availableSubcategories = selectedMain?.subcategories || [];

  const selectedSub = availableSubcategories.find(
    (item) => item.id === Number(subcategory)
  );

  const availableSpecialisations = selectedSub?.specialisations || [];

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
        item.sub === newCategory.sub &&
        item.specialisation === newCategory.specialisation
    );

    if (alreadyExists) {
      alert("This specialisation is already selected.");
      return;
    }

    setSelectedCategories((prev) => [...prev, newCategory]);

    setMainCategory("");
    setSubcategory("");
    setSpecialisation("");
  };

  const removeCategory = (index) => {
    setSelectedCategories((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  return (
    <>
      <Header />

      <main className="category-page">
        <div className="category-container">
          <Link to="/consultant-dashboard" className="category-back">
            <ArrowLeft size={17} /> Back to Dashboard
          </Link>

          <div className="category-heading">
            <span className="auth-tag">EXPERTISE MANAGEMENT</span>
            <h1>Select Your Technical Expertise</h1>
            <p>
              Choose categories that represent your professional skills
              and specialisations.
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
                  <option value="">Select main category</option>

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
                  <option value="">Select subcategory</option>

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
                  onChange={(e) => setSpecialisation(e.target.value)}
                  disabled={!subcategory}
                >
                  <option value="">Select specialisation</option>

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
                  <p>Your selected specialisations will appear here.</p>
                </div>
              ) : (
                <div className="selected-category-list">
                  {selectedCategories.map((item, index) => (
                    <div className="selected-category-item" key={index}>
                      <div>
                        <span>{item.main}</span>
                        <h3>{item.sub}</h3>
                        <p>{item.specialisation}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeCategory(index)}
                      >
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
            <p>Explore the technical categories available in the directory.</p>

            {categories.map((main) => (
              <div key={main.id} className="hierarchy-main">
                <h3>{main.name}</h3>

                {main.subcategories.map((sub) => (
                  <div key={sub.id} className="hierarchy-sub">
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
