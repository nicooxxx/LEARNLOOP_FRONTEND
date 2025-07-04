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

  const isActive = (path: string) => {
    const current = location.pathname;

    if (path === "/upload") {
      return (
        current === "/upload" ||
        current.startsWith("/quiz-erstellen") ||
        current.startsWith("/kurs-erstellen")
      );
    }

    if (path === "/quiz-overview") {
      return (
        current === "/quiz-overview" ||
        (current.startsWith("/quiz") && !current.startsWith("/quiz-erstellen"))
      );
    }

    if (path === "/kurse") {
      return (
        current === "/kurse" ||
        (current.startsWith("/kurs") && !current.startsWith("/kurs-erstellen"))
      );
    }

    return current === path;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`layout-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <header className="main-header">
        <Link to="/" className="header-logo">
          <span className="gradient-text">LearnLoop</span>
        </Link>

        <button
          className="hamburger-btn md-hide"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menü öffnen/schließen"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`header-right ${menuOpen ? "mobile-open" : ""}`}>
          <nav className="header-nav">
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`} onClick={closeMenu}>Home</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`} onClick={closeMenu}>Kurse</Link>
            <Link to="/quiz-overview" className={`nav-item ${isActive("/quiz-overview") ? "active" : ""}`} onClick={closeMenu}>Quiz</Link>
            <Link to="/shop" className={`nav-item ${isActive("/shop") ? "active" : ""}`} onClick={closeMenu}>Shop</Link>
            <Link to="/upload" className={`nav-item ${isActive("/upload") ? "active" : ""}`} onClick={closeMenu}>Inhalt hochladen</Link>
          </nav>

          <Link to="/profil" className="profile-icon-link">
            <img
              src={localStorage.getItem("profileImage") || "/default-avatar.png"}
              alt="Profil"
              className="profile-icon-image"
            />
          </Link>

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
*/

import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDarkMode } from "./DarkModeContext";
import "./Layout.css";
import { useTranslation } from "react-i18next";
import Sidebar from "./Sidebar"; // ← falls nicht schon drin

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { darkMode } = useDarkMode();
  const { t } = useTranslation("layout");

  const isActive = (path: string) => {
    const current = location.pathname;

    if (path === "/upload") {
      return (
        current === "/upload" ||
        current.startsWith("/quiz-erstellen") ||
        current.startsWith("/kurs-erstellen")
      );
    }

    if (path === "/quiz-overview") {
      return (
        current === "/quiz-overview" ||
        (current.startsWith("/quiz") && !current.startsWith("/quiz-erstellen"))
      );
    }

    if (path === "/kurse") {
      return (
        current === "/kurse" ||
        (current.startsWith("/kurs") && !current.startsWith("/kurs-erstellen"))
      );
    }

    return current === path;
  };

  const closeMenu = () => setMenuOpen(false);

  const isProfilePage = location.pathname === "/profil";

  return (
    <div className={`layout-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <header className="main-header">
        <Link to="/" className="header-logo">
          <span className="gradient-text">LearnLoop</span>
        </Link>

        <button
          className="hamburger-btn md-hide"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menü öffnen/schließen"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`header-right ${menuOpen ? "mobile-open" : ""}`}>
          <nav className="header-nav">
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`} onClick={closeMenu}>Home</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`} onClick={closeMenu}>Kurse</Link>
            <Link to="/quiz-overview" className={`nav-item ${isActive("/quiz-overview") ? "active" : ""}`} onClick={closeMenu}>Quiz</Link>
            <Link to="/shop" className={`nav-item ${isActive("/shop") ? "active" : ""}`} onClick={closeMenu}>Shop</Link>
            <Link to="/upload" className={`nav-item ${isActive("/upload") ? "active" : ""}`} onClick={closeMenu}>Inhalt hochladen</Link>
          </nav>
          {menuOpen && location.pathname === "/profil" && (
            <div style={{ padding: "1rem 0" }}>
              <Sidebar />
            </div>
          )}
          <Link to="/profil" className="profile-icon-link">
            <img
              src={localStorage.getItem("profileImage") || "/default-avatar.png"}
              alt="Profil"
              className="profile-icon-image"
            />
          </Link>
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
