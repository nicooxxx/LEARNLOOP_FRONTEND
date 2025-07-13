import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./PageHome.css";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout";
import { API_BASE_URL } from "../apiBaseUrl";

export default function PageHome() {
  const { t } = useTranslation("home");
  const [trending, setTrending] = useState<any[]>([]);
  const [uploads, setUploads] = useState<any[]>([]);
  const [legends, setLegends] = useState<{ name: string; xp: number }[]>([]);
  const [userName, setUserName] = useState<string>("Spieler");

  const [search, setSearch] = useState("");
  const [minLength, setMinLength] = useState(0);
  const [minXP, setMinXP] = useState(0);
  const [contentType, setContentType] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/home`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        setUserName(data.welcome.name || "Spieler");
        setTrending(data.trendingTopics || []);
        setUploads(data.newestUploads || []);
        setLegends(data.xpLegends || []);
      } catch (err) {
        console.error("Fehler beim Laden der Startseite:", err);
      }
    };
    fetchData();
  }, []);

  const filteredUploads = uploads.filter((upload) => {
    const matchesSearch = upload.title.toLowerCase().includes(search.toLowerCase());
    const matchesLength = upload.title.length >= minLength;
    const matchesType = contentType === "all" || upload.type === contentType;
    return matchesSearch && matchesLength && matchesType;
  });

  const filteredLegends = legends.filter((legend) => legend.xp >= minXP);
  const sortedLegends = [...filteredLegends];
  if (sortBy === "xp") sortedLegends.sort((a, b) => b.xp - a.xp);
  if (sortBy === "alphabet") sortedLegends.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <Layout>
      <div className="home-wrapper">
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

          <svg
            className="filter-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            onClick={() => setShowFilter(!showFilter)}
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
            <circle cx="14" cy="6" r="1.5" />
            <circle cx="8" cy="12" r="1.5" />
            <circle cx="17" cy="18" r="1.5" />
          </svg>
        </div>

        {showFilter && (
          <div className="filter-box">
            <label>
              Minimale Titel-Länge:
              <input
                type="number"
                min="0"
                value={minLength}
                onChange={(e) => setMinLength(Number(e.target.value))}
              />
            </label>
            <label>
              Inhaltstyp:
              <select value={contentType} onChange={(e) => setContentType(e.target.value)}>
                <option value="all">Alle</option>
                <option value="course">Kurs</option>
                <option value="quiz">Quiz</option>
              </select>
            </label>
            <label>
              Mindest-XP (für Legenden):
              <input
                type="number"
                min="0"
                value={minXP}
                onChange={(e) => setMinXP(Number(e.target.value))}
              />
            </label>
            <label>
              Sortierung der Legenden:
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="default">Standard</option>
                <option value="xp">XP (absteigend)</option>
                <option value="alphabet">Alphabetisch</option>
              </select>
            </label>
          </div>
        )}

        <h1 className="welcome-title">Willkommen zurück</h1>
        <h2 className="welcome-subtitle">{userName}</h2>

        <section>
          <h3 className="section-title">Im Trend</h3>
          <div className="scroll-container">
            <div className="card-row">
              {trending.map((t, i) => (
                <Link
                  to={t.type === "course" ? `/kurs/${t._id}` : `/quiz/${t._id}`}
                  key={i}
                  className="home-card-entry"
                >
                  <div className="home-card-inner">
                    <div className="home-card-title">{t.title}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="section-title">Neuste Uploads:</h3>
          <div className="scroll-container">
            <div className="card-row">
              {filteredUploads.map((u, i) => (
                <Link
                  to={u.type === "course" ? `/kurs/${u._id}` : `/quiz/${u._id}`}
                  key={i}
                  className="home-card-entry"
                >
                  <div className="home-card-inner">
                    <div className="home-card-title">{u.title}</div>
                    {u.description && <div className="home-card-description">{u.description}</div>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="section-title">Die Besten der Besten</h3>
          <div className="xp-legend-wrapper">
            <div className="xp-legend-title">XP-Legenden der Woche</div>
            <div className="xp-legend-inner">
              {sortedLegends.map((p, i) => (
                <div className="xp-entry" key={i}>
                  <span className="xp-name">👤 {p.name}</span>
                  <span className="xp-value">{p.xp} XP</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

