import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          Tech<span className="logo-highlight">Connect</span>
        </Link>

        <Navbar />
      </div>
    </header>
  );
}

export default Header;