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
      {/* Fixer Header */}
      <header className="main-header">
        <Link to="/" className="header-logo">
          <span className="gradient-text">LearnLoop</span>
        </Link>

        <button
          className="hamburger-btn md-hide"
          onClick={() => setMenuOpen(true)}
          aria-label="Menü öffnen"
        >
          ☰
        </button>

        <div className="header-right">
          <nav className="header-nav">
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`}>Home</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`}>Kurse</Link>
            <Link to="/quiz-overview" className={`nav-item ${isActive("/quiz-overview") ? "active" : ""}`}>Quiz</Link>
            <Link to="/upload" className={`nav-item ${isActive("/upload") ? "active" : ""}`}>Inhalt hochladen</Link>
          </nav>

          {/* Profil-Link nur im Desktop */}
          <Link to="/profile" className="profile-link">
            <span className="profile-text">Profil</span>
            <img
              src={localStorage.getItem("profileImage") || "/default-avatar.png"}
              alt="Profil"
              className="profile-icon-image"
            />
          </Link>
        </div>
      </header>

      {/* Hamburger-Menü Overlay */}
      <div className={`mobile-menu-overlay ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-header">
          <button
            className="hamburger-btn close-btn"
            onClick={closeMenu}
            aria-label="Menü schließen"
          >
            ✕
          </button>
        </div>

        <nav className="mobile-menu-nav">
          <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`} onClick={closeMenu}>Home</Link>
          <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`} onClick={closeMenu}>Kurse</Link>
          <Link to="/quiz-overview" className={`nav-item ${isActive("/quiz-overview") ? "active" : ""}`} onClick={closeMenu}>Quiz</Link>
          <Link to="/upload" className={`nav-item ${isActive("/upload") ? "active" : ""}`} onClick={closeMenu}>Inhalt hochladen</Link>

          {/* Profil-Link nur im mobilen Menü */}
          <Link to="/profile" className="profile-link" onClick={closeMenu}>
            <span className="profile-text">Profil</span>
            <img
              src={localStorage.getItem("profileImage") || "/default-avatar.png"}
              alt="Profil"
              className="profile-icon-image"
            />
          </Link>

          {/* Trennlinie */}
          <div className="menu-divider md-hide"></div>

          {/* Sidebar-Links in Mobile-Menü */}
          <div className="mobile-sidebar-links md-hide">
            <Link to="/profile" className="nav-item" onClick={closeMenu}>Profil</Link>
            <Link to="/profile/drafts" className="nav-item" onClick={closeMenu}>Entwürfe</Link>
            <Link to="/profile/quizzes" className="nav-item" onClick={closeMenu}>Meine Quizze</Link>
            <Link to="/profile/courses" className="nav-item" onClick={closeMenu}>Meine Kurse</Link>
          </div>
        </nav>
      </div>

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
