import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      <div className={`nav-content ${menuOpen ? "show" : ""}`}>

        <div className="nav-links">

          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/consultants" onClick={closeMenu}>
            Find Consultants
          </NavLink>

          <NavLink to="/membership" onClick={closeMenu}>
            Membership Plans
          </NavLink>

          <Link to="/consultants" onClick={closeMenu}>
            Post a Project
          </Link>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact Us
          </NavLink>

        </div>

        <div className="nav-actions">
          <Link
            to="/contact"
            className="login-btn"
            onClick={closeMenu}
          >
            Login / Register
          </Link>

          <Link
            to="/consultants"
            className="register-btn"
            onClick={closeMenu}
          >
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;