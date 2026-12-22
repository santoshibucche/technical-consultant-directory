import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  ArrowRight
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Tech<span>Connect</span>
            </Link>

            <p>
              Connecting businesses with experienced technical
              consultants for technology planning, software
              development and expert guidance.
            </p>

            <div className="footer-socials">
              {/* <a href="https://linkedin.com" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a> */}

              {/* <a href="https://facebook.com" aria-label="Facebook">
                <Facebook size={18} />
              </a> */}

              {/* <a href="https://instagram.com" aria-label="Instagram">
                <Instagram size={18} />
              </a> */}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/consultants">Find Consultants</Link>
            <Link to="/membership">Membership Plans</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          {/* FOR USERS */}
          <div className="footer-links">
            <h3>For Professionals</h3>
            <Link to="/contact">Join as a Consultant</Link>
            <Link to="/consultants">Explore Consultants</Link>
            <Link to="/consultants">Post a Project</Link>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Get in Touch</h3>

            <p>
              <Mail size={17} />
              support@techconnect.com
            </p>

            <p>
              <Phone size={17} />
              +1 234 567 890
            </p>

            <p>
              <MapPin size={17} />
              Available Worldwide
            </p>

            <Link to="/contact" className="footer-contact-btn">
              Contact Us <ArrowRight size={16} />
            </Link>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} TechConnect. All rights reserved.
          </p>

          <div>
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;