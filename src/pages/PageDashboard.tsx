import React, { useEffect, useState } from 'react';
import './PageDashboard.css';

export default function PageDashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{ status: string; activity: string } | null>(null);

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