import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./QuizPage.css";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`http://localhost:5000/api/quiz/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data = await res.json();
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
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  const token = localStorage.getItem("token");
  const tokenPayload = token ? JSON.parse(atob(token.split(".")[1])) : null;
  const isAuthor = tokenPayload?.id === quiz?.authorId;

  return (
  <div className="quiz-container">
    {quiz && (
      <>
        <h1 className="quiz-title">{quiz.title}</h1>
        {quiz.videoUrl && (
          <video className="quiz-video" controls>
            <source src={quiz.videoUrl} type="video/mp4" />
            Dein Browser unterstützt das Format nicht.
          </video>
        )}
        <p className="quiz-content">{quiz.content}</p>

        {quiz.questions?.map((frage: any, idx: number) => (
          <div key={frage._id} className="quiz-question">
            <h3>Frage {idx + 1}: {frage.text}</h3>
            <ul className="quiz-answers">
              {frage.answers.map((antwort: any, i: number) => {
                const isCorrect = isAuthor && frage.correctAnswerIndex === i;
                return (
                  <li key={i} className={isCorrect ? "correct" : ""}>
                    {antwort}
                    {isCorrect && <span style={{ marginLeft: "0.5rem" }}>✔</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </>
    )}
  </div>
);
}