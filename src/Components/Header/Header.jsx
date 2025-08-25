import "./Header.css";
import { useState } from "react";

function Header({ setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="header-container">
        <div>Logo</div>

        {/* Hamburger Icon (sirf chhoti screen par show hoga) */}
        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </div>

        <nav className="navbar">
          <ul style={{ display: isMenuOpen ? "flex" : "" }}>
            <li onClick={() => setCurrentPage("home")}>Home</li>
            <li onClick={() => setCurrentPage("about")}>About</li>
            <li onClick={() => setCurrentPage("services")}>Services</li>
            <li onClick={() => setCurrentPage("contact")}>Contact</li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
