import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import "../../pages/Quiz/QuizPageRedesign.css"; 
import "./KursListPage.css";

export default function KursListPage() {
  const [kurse, setKurse] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("/api/course/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        setKurse(data);
      } catch (err) {
        console.error("Fehler beim Laden der Kurse:", err);
        setError("Kurse konnten nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []); // leerer Array → wird nur einmal beim Mount ausgeführt

  const filteredKurse = kurse.filter((kurs) =>
    kurs.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="quiz-overview-wrapper">
        <div className="quiz-search-wrapper">
          <svg
            className="quiz-search-icon-img"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="quiz-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Suche"
            placeholder="Suche nach Kursen..."
          />
        </div>

        {loading ? (
          <p className="status-text">Lädt…</p>
        ) : error ? (
          <p className="status-text error">{error}</p>
        ) : (
          <div className="quiz-grid">
            {filteredKurse.length === 0 ? (
              <p className="status-text">Keine Kurse gefunden.</p>
            ) : (
              filteredKurse.map((kurs) => (
                <Link key={kurs._id} to={`/kurs/${kurs._id}`} className="quiz-tile">
                  <div className="quiz-icon">📘</div>
                  <div className="quiz-title">{kurs.title}</div>
                  <div className="quiz-description">
                    {kurs.description || "Keine Beschreibung"}
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
