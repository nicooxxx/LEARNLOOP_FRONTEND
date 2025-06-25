import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout"; 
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
      <div className="kurs-list-wrapper">
        <div className="kurs-search-wrapper">
          <svg
            className="kurs-search-icon-img"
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
            className="kurs-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Suche"
          />
        </div>
        <div className="create-kurs-box-wrapper">
          <Link to="/kurs-erstellen" className="create-kurs-box">
            <div className="plus-icon">＋</div>
            <div className="create-text">Eigenen Kurs erstellen !</div>
          </Link>
      </div>


        {loading ? (
          <p className="status-text">Lädt…</p>
        ) : error ? (
          <p className="status-text error">{error}</p>
        ) : (
          <div className="kurs-grid">
            {filteredKurse.map((kurs) => (
              <div key={kurs._id} className="kurs-tile-wrapper">
                <Link to={`/kurs/${kurs._id}`} className="kurs-tile">
                  <div className="kurs-icon">📘</div>
                  <div className="kurs-title">{kurs.title}</div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
