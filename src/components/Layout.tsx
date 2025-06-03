
import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDarkMode } from "./DarkModeContext";
import "./Layout.css";
import { useTranslation } from 'react-i18next';

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { darkMode } = useDarkMode();
  const { t } = useTranslation('layout');

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`layout-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <header className="main-header">
        <Link to="/" className="header-logo">
          <span className="gradient-text">LearnLoop</span>
        </Link>

        <button className="hamburger-btn md-hide" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`header-right ${menuOpen ? "mobile-open" : ""}`}>
          <nav className="header-nav">
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`}>Home</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`}>Kurse</Link>
            <Link to="/quiz-overview" className={`nav-item ${isActive("/quiz-overview") ? "active" : ""}`}>Quiz</Link>
            <Link to="/shop" className={`nav-item ${isActive("/shop") ? "active" : ""}`}>Shop</Link>
            <Link to="/upload" className={`nav-item ${isActive("/upload") ? "active" : ""}`}>Upload</Link>
          </nav>
          <div className="nav-item profile-icon-link" style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: '#ccc'
          }}></div>
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="main-footer">
        <div>
          <a href="#" style={{ margin: "0 1rem", color: "#aaa", textDecoration: "none" }}>Impressum</a>
          <a href="#" style={{ margin: "0 1rem", color: "#aaa", textDecoration: "none" }}>Hilfe</a>
          <a href="#" style={{ margin: "0 1rem", color: "#aaa", textDecoration: "none" }}>Melden</a>
          <a href="#" style={{ margin: "0 1rem", color: "#aaa", textDecoration: "none" }}>Datenschutz</a>
          <a href="#" style={{ margin: "0 1rem", color: "#aaa", textDecoration: "none" }}>Kontakt</a>
        </div>
      </footer>
    </div>
  );
}
