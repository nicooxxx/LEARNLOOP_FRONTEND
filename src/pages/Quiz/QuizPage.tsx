import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`/api/quiz/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data: any = await res.json();
        setQuiz(data);
      } catch (err) {
        console.error("Fehler beim Laden des Quiz:", err);
        setError("Das Quiz konnte nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Lädt…</p>;
  if (error)
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "2rem", maxWidth: 800, margin: "0 auto" }}>
      {quiz && quiz.videoUrl && (
        <>
          <h1 style={{ textAlign: "center" }}>{quiz.title}</h1>
          <video
            width="100%"
            style={{ maxHeight: 480, borderRadius: 4 }}
            controls
          >
            <source src={quiz.videoUrl} type="video/mp4" />
            Dein Browser unterstützt das Format nicht.
          </video>
		  <p>{quiz.content}</p>
        </>
      )}
    </div>
  );
}
