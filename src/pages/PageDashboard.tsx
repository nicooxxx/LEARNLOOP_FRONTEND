import React, { useEffect, useState } from 'react';
import './PageDashboard.css';

export default function PageDashboard() {
  const username = 'admin';
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{ status: string; activity: string } | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
    document.body.classList.toggle('dark-mode');
  };

  useEffect(() => {
    setTimeout(() => {
      setData({
        status: 'Vollständig',
        activity: 'Vor 3 Tagen',
      });
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-info">
          <span>👤 {username}</span>
          <button className="profil-button">Mein Profil</button>
          <button className="darkmode-toggle" onClick={toggleDarkMode}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {loading ? (
          <div className="loader">Lade Daten...</div>
        ) : (
          <>
            <section className="welcome-section">
              <h2>Willkommen zurück!</h2>
              <p><strong>Profilstatus:</strong> {data?.status}</p>
              <p><strong>Letzte Aktivität:</strong> {data?.activity}</p>
            </section>

            <section className="quiz-section">
              <h3>Quiz starten</h3>
              <p>Teste dein Wissen mit spannenden Fragen.</p>
              <button className="quiz-button">Quiz starten</button>
            </section>
          </>
        )}
      </main>

      <footer className="dashboard-footer">
        © 2025 LearnLoop. Alle Rechte vorbehalten.
      </footer>
    </div>
  );
}
