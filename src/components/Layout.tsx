
import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDarkMode } from "./DarkModeContext";
import "./Layout.css"; 

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { darkMode, toggleDarkMode } = useDarkMode();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`layout-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <header className="main-header">
        {/* Logo */}
        <Link to="/" className="header-logo">
          LearnLoop
        </Link>

        {/* Hamburger für mobile */}
        <button className="hamburger-btn md-hide" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        {/* Navigation */}
        <div className={`header-right ${menuOpen ? "mobile-open" : ""}`}>
          <nav className="header-nav">
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/dashboard" className={`nav-item ${isActive("/dashboard") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Dashboard</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Kurse</Link>
            <Link to="/quiz" className={`nav-item ${isActive("/quiz") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Quiz</Link>
            <Link to="/shop" className={`nav-item ${isActive("/shop") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Shop</Link>
            <Link to="/profile" className={`nav-item ${isActive("/profile") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Profil</Link>
            <Link to="/logout" className={`nav-item ${isActive("/logout") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Logout</Link>
          </nav>

          <button className="darkmode-toggle" onClick={toggleDarkMode}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </header>

      {/* Inhalt */}
      <main className="main-content">{children}</main>

      {/* Footer */}
      <footer className="main-footer">
        © 2025 LearnLoop. Alle Rechte vorbehalten.
      </footer>
    </div>
  );
}
