
import { ReactNode, useState } from "react";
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
            <Link to="/home" className={`nav-item ${isActive("/home") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t('home')}</Link>
            <Link to="/dashboard" className={`nav-item ${isActive("/dashboard") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t('dashboard')}</Link>
            <Link to="/kurse" className={`nav-item ${isActive("/kurse") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t('courses')}</Link>
            <Link to="/quiz" className={`nav-item ${isActive("/quiz") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t('quiz')}</Link>
            <Link to="/shop" className={`nav-item ${isActive("/shop") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t('shop')}</Link>
            <Link to="/profile" className={`nav-item ${isActive("/profile") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t('profile')}</Link>
            <Link to="/logout" className={`nav-item ${isActive("/logout") ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{t('logout')}</Link>

          </nav>

          {/*<button className="darkmode-toggle" onClick={toggleDarkMode}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>*/}
          {/* Dark Mode Button wurde entfernt – befindet sich jetzt in den Einstellungen */}

        </div>
      </header>

      {/* Inhalt */}
      <main className="main-content">{children}</main>

      {/* Footer */}
      <footer className="main-footer">
        © 2025 LearnLoop. {t('layout:rights')}
      </footer>
    </div>
  );
}
