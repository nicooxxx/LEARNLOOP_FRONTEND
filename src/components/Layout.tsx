/*import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDarkMode } from "./DarkModeContext";
import "./Layout.css";
import { useTranslation } from 'react-i18next';

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { t } = useTranslation('layout');

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`layout-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <header className="main-header">
        <Link to="/" className="header-logo">LearnLoop</Link>

        <button className="hamburger-btn md-hide" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`header-right ${menuOpen ? "mobile-open" : ""}`}>
          <nav className="header-nav">
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`}>{t('home')}</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`}>{t('courses')}</Link>
            <Link to="/quiz" className={`nav-item ${isActive("/quiz") ? "active" : ""}`}>{t('quiz')}</Link>
            <Link to="/shop" className={`nav-item ${isActive("/shop") ? "active" : ""}`}>{t('shop')}</Link>
            <Link to="/upload" className={`nav-item ${isActive("/upload") ? "active" : ""}`}>{t('upload')}</Link>
          </nav>

          <Link to="/profile" className="profile-icon">
            <img src="/img/profile.svg" alt="Profil" />
          </Link>
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="main-footer">
        <div className="footer-links">
          <Link to="/impressum">Impressum</Link>
          <Link to="/hilfe">Hilfe</Link>
          <Link to="/melden">Melden</Link>
          <Link to="/datenschutz">Datenschutz</Link>
          <Link to="/kontakt">Kontakt</Link>
        </div>
      </footer>
    </div>
  );
}
*/
/*
import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDarkMode } from "./DarkModeContext";
import "./Layout.css";
import { useTranslation } from "react-i18next";

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { darkMode } = useDarkMode();
  const { t } = useTranslation("layout");

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`layout-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <header className="main-header">
        <Link to="/" className="header-logo">LearnLoop</Link>
        <button
          className="hamburger-btn md-hide"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className={`header-right ${menuOpen ? "mobile-open" : ""}`}>
          <nav className="header-nav">
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t("home")}</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t("courses")}</Link>
            <Link to="/quiz" className={`nav-item ${isActive("/quiz") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t("quiz")}</Link>
            <Link to="/shop" className={`nav-item ${isActive("/shop") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t("shop")}</Link>
            <Link to="/upload" className={`nav-item ${isActive("/upload") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t("upload")}</Link>
          </nav>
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
}*/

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
