/*import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("/api/quiz/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data = await res.json();
        setQuizzes(data);
      } catch (err) {
        console.error("Fehler beim Laden der Quizze:", err);
        setError("Quizze konnten nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []); // leerer Array → wird nur einmal beim Mount ausgeführt

  if (loading){
    return <p style={{ textAlign: "center" }}>Lädt…</p>;
  }
  if (error){
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  }

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Alle Quizze</h1>

      {quizzes.length === 0 ? (
        <p style={{ textAlign: "center" }}>Keine Quizze gefunden.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {quizzes.map((quiz) => (
            <li key={quiz._id}>
              <h2>
                <Link to={`/quiz/${quiz._id}`}>
                  {quiz.title}
                </Link>
              </h2>
              <p>{quiz.description}</p>
              {quiz.videoUrl && (
                <video
                  width="100%"
                  style={{ maxHeight: 240, borderRadius: 4 }}
                  controls
                >
                  <source src={quiz.videoUrl} type="video/mp4" />
                  Dein Browser unterstützt das Format nicht.
                </video>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
*/
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizListPage.css";

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("/api/quiz/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data = await res.json();
        setQuizzes(data);
      } catch (err) {
        console.error("Fehler beim Laden der Quizze:", err);
        setError("Quizze konnten nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  const filteredQuizzes = quizzes.filter((quiz) =>
    quiz.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="quiz-list-page">

        <input
          type="text"
          placeholder="Quiz suchen..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="quiz-search-input"
        />

        {loading && <p style={{ textAlign: "center" }}>Lädt…</p>}
        {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

        {!loading && !error && (
          <ul className="quiz-list">
            {filteredQuizzes.length === 0 ? (
              <p style={{ textAlign: "center" }}>Keine Quizze gefunden.</p>
            ) : (
              filteredQuizzes.map((quiz) => (
                <li className="quiz-card" key={quiz._id}>
                  <div className="quiz-icon">🔷</div>
                  <h3>{quiz.title}</h3>
                  <p>{quiz.description}</p>
                  <Link to={`/quiz/${quiz._id}`} className="quiz-link">
                    Quiz öffnen
                  </Link>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </Layout>
  );
}
