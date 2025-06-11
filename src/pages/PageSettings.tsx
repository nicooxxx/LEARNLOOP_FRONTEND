import React, { useState } from 'react';
import { useDarkMode } from '../components/DarkModeContext';
import { useTranslation } from 'react-i18next';
import { FaCog, FaTrashAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // ✅ Import hinzugefügt
import './PageSettings.css';

export default function PageSettings() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const { t, i18n } = useTranslation(['settings', 'layout']);
  const [activeTab, setActiveTab] = useState<'appearance' | 'language' | 'account'>('appearance');
  const navigate = useNavigate(); // ✅ Hook initialisiert

  return (
    <div className="settings-wrapper">
      <div className="settings-container">
        {/* 🔙 Zurück-Button */}
        <button onClick={() => navigate('/profile')} className="back-button">
          ← {t('layout:back')}
        </button>

        <h1><FaCog className="settings-icon" /> {t('settings:title')}</h1>

        <div className="settings-tabs">
          <button
            className={`settings-tab ${activeTab === 'appearance' ? 'active' : ''}`}
            onClick={() => setActiveTab('appearance')}
          >
            🎨 {t('settings:appearance')}
          </button>
          <button
            className={`settings-tab ${activeTab === 'language' ? 'active' : ''}`}
            onClick={() => setActiveTab('language')}
          >
            🗂 {t('settings:language')}
          </button>
          <button
            className={`settings-tab ${activeTab === 'account' ? 'active' : ''}`}
            onClick={() => setActiveTab('account')}
          >
            👤 {t('settings:account')}
          </button>
        </div>

        <main className="settings-content">
          {activeTab === 'appearance' && (
            <section className="settings-section">
              <label className="settings-label">
                {t('settings:appearance')}:
                <button onClick={toggleDarkMode} className="toggle-btn">
                  {darkMode ? '🌙 ' + t('settings:darkMode') : '☀️ ' + t('settings:lightMode')}
                </button>
              </label>
            </section>
          )}

          {activeTab === 'language' && (
            <section className="settings-section">
              <label className="settings-label">
                {t('settings:language')}:
                <select
                  className="settings-select"
                  value={i18n.language}
                  onChange={(e) => i18n.changeLanguage(e.target.value)}
                >
                  <option value="de">Deutsch</option>
                  <option value="en">English</option>
                </select>
              </label>
            </section>
          )}

          {activeTab === 'account' && (
            <section className="settings-section danger-zone">
              <h2>⚠️ {t('settings:dangerZone')}</h2>
              <button className="delete-btn">
                <FaTrashAlt /> {t('settings:deleteAccount')}
              </button>
            </section>
          )}
        </main>
      </div>

      <footer className="main-footer">
        © 2025 LearnLoop. {t('layout:rights')}
      </footer>
    </div>
  );
}
