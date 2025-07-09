import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout"; 
import "./KursListPage.css";
import MediaRenderer from "../../components/MediaRenderer";

export default function KursListPage() {
  const [kurse, setKurse] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [minLength, setMinLength] = useState(0);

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
  }, []);

  const filteredKurse = kurse.filter(
    (kurs) =>
      kurs.title.toLowerCase().includes(search.toLowerCase()) &&
      kurs.title.length >= minLength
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
            <circle cx="14" cy="6" r="1.5" fill="none" stroke="white" strokeWidth="2"/>
            <circle cx="8" cy="12" r="1.5" fill="none" stroke="white" strokeWidth="2"/>
            <circle cx="17" cy="18" r="1.5" fill="none" stroke="white" strokeWidth="2"/>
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
          </div>
        )}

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
                  {(kurs.coverImage || kurs.media?._id) ? (
                    <MediaRenderer
                      coverImage={kurs.coverImage}
                      coverFilename={kurs.coverFilename}
                      media={kurs.media}
                      imageClassName="kurs-cover-image"
                      imageStyle={{ maxWidth: 200, borderRadius: 4 }}
                      videoClassName="kurs-preview-video"
                    />
                  ) : (
                    <div className="kurs-icon" style={{ fontSize: 48 }}>
                      📘
                    </div>
                  )}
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