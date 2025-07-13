import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./PageHome.css";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout";
import { API_BASE_URL } from "../apiBaseUrl";
import MediaRenderer from "../components/MediaRenderer";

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
        const trendingWithCounts = await addQuestionCounts(data.trendingTopics || []);
        const uploadsWithCounts = await addQuestionCounts(data.newestUploads || []);
        setTrending(trendingWithCounts);
        setUploads(uploadsWithCounts);
        setLegends(data.xpLegends || []);
      } catch (err) {
        console.error("Fehler beim Laden der Startseite:", err);
      }
    };

    fetchData();
  }, []);

  // Hilfsfunktion: Lädt questionCount, wenn nicht vorhanden
  const addQuestionCounts = async (items: any[]) => {
    const updatedItems = await Promise.all(
      items.map(async (item) => {
        if (item.type === "quiz" && item.questionCount === undefined) {
          try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE_URL}/quiz/${item._id}`, {
              headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
              const quizData = await res.json();
              return { ...item, questionCount: quizData.questions.length };
            }
          } catch (error) {
            console.error(`Fehler beim Laden von Quiz ${item._id}:`, error);
          }
        }
        return item;
      })
    );
    return updatedItems;
  };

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
        {/* ...Suchleiste und Filter bleiben gleich... */}

        <h1 className="welcome-title">Willkommen zurück</h1>
        <h2 className="welcome-subtitle">{userName}</h2>

        {/* === Trending === */}
        <section>
          <h3 className="section-title">Im Trend</h3>
          <div className="scroll-container">
            <div className="card-row">
              {trending.map((t, i) => (
                <Link
                  to={t.type === "course" ? `/kurs/${t._id}` : `/quiz/${t._id}`}
                  key={i}
                  className={t.type === "course" ? "course-card-entry" : "quiz-card-entry"}
                >
                  <div className="home-card-inner">
                    {/* Cover-Bild oder Video */}
                    <MediaRenderer
                      coverImage={t.coverImage}
                      coverFilename={t.coverFilename}
                      media={t.media}
                      imageClassName="home-card-cover"
                      imageStyle={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "8px" }}
                      videoClassName="home-card-video"
                    />
                    {/* Titel */}
                    <div className="home-card-title">{t.title}</div>

                    {/* Anzahl der Fragen nur anzeigen, wenn vorhanden */}
                    {t.type === "quiz" && t.questionCount !== undefined && (
                      <div className="home-card-question-count">
                        {t.questionCount} Fragen
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* === Neuste Uploads === */}
        <section>
          <h3 className="section-title">Neuste Uploads:</h3>
          <div className="scroll-container">
            <div className="card-row">
              {filteredUploads.map((u, i) => (
                <Link
                  to={u.type === "course" ? `/kurs/${u._id}` : `/quiz/${u._id}`}
                  key={i}
                  className={u.type === "course" ? "course-card-entry" : "quiz-card-entry"}
                >
                  <div className="home-card-inner">
                    {/* Cover-Bild oder Video */}
                    <MediaRenderer
                      coverImage={u.coverImage}
                      coverFilename={u.coverFilename}
                      media={u.media}
                      imageClassName="home-card-cover"
                      imageStyle={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "8px" }}
                      videoClassName="home-card-video"
                    />
                    {/* Titel */}
                    <div className="home-card-title">{u.title}</div>

                    {/* Anzahl der Fragen nur anzeigen, wenn vorhanden */}
                    {u.type === "quiz" && u.questionCount !== undefined && (
                      <div className="home-card-question-count">
                        {u.questionCount} Fragen
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* XP-Legenden bleiben gleich */}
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