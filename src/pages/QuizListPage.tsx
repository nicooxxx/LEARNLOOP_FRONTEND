import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Quiz {
  id: string;
  title: string;
  description: string;
  content: string;
  videoUrl?: string; // Stelle sicher, dass dein Backend den Video‑Pfad als URL liefert
}

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("/api/quiz", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data: Quiz[] = await res.json();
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

  if (loading) return <p style={{ textAlign: "center" }}>Lädt…</p>;
  if (error)
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "2rem", maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>Alle Quizze</h1>

      {quizzes.length === 0 ? (
        <p style={{ textAlign: "center" }}>Keine Quizze gefunden.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {quizzes.map((quiz) => (
            <li
              key={quiz.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: "1rem",
                marginBottom: "1rem",
              }}
            >
              <h2>
                <Link
                  to={`/quiz/${quiz.id}`}
                  style={{ textDecoration: "none" }}
                >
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
                  Dein Browser unterstützt das Video‑Tag nicht.
                </video>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
