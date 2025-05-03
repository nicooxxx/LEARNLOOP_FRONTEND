/*import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './PageDashboard.css';

interface UserData {
  username: string;
  status: string;
  lastActivity: string;
}

export default function PageDashboard() {
  const [user, setUser] = useState<UserData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/user/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error('Fehler beim Abrufen der Benutzerdaten');
        }

        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error(err);
        setError('Daten konnten nicht geladen werden.');
      }
    };

    fetchUserData();
  }, []);

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    const now = new Date();
    const diffDays = Math.floor((+now - +date) / (1000 * 60 * 60 * 24));
    return diffDays === 0 ? 'Heute' : `Vor ${diffDays} Tagen`;
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="profile-links">
          <span className="username">👤 {user?.username || 'Benutzer'}</span>
          <Link to="/profil">Mein Profil</Link>
        </div>
      </header>

      <main className="dashboard-main">
        {error && <p className="error">{error}</p>}

        <h2>Willkommen zurück{user ? `, ${user.username}` : ''}!</h2>

        {user && (
          <>
            <p>
              <strong>Dein Profilstatus:</strong> {user.status}
            </p>
            <p>
              <strong>Letzte Aktivität:</strong> {formatDate(user.lastActivity)}
            </p>
          </>
        )}

        <section className="quiz-section">
          <h3>Quiz starten</h3>
          <p>Teste dein Wissen mit spannenden Fragen.</p>
          <Link to="/quiz" className="quiz-button">Quiz starten</Link>
        </section>
      </main>

      <footer className="dashboard-footer">
        © 2025 LearnLoop. Alle Rechte vorbehalten.
      </footer>
    </div>
  );
}*/

import React,{ useEffect, useState} from 'react';
import './PageDashboard.css';

export default function PageDashboard() {
  const username = 'admin'; // später via API ersetzen
  const profilstatus = 'Vollständig';
  const letzteAktivität = 'Vor 3 Tagen';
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
    }, 1000); // simuliert API-Ladezeit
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
