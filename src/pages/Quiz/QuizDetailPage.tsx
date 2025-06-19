// QuizDetailPage.tsx
/*import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPageRedesign.css";

export default function QuizDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<any>(null);
  const [showSolutions, setShowSolutions] = useState(false);
  const [currentUserId, setCurrentUserId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const tokenData = JSON.parse(atob(token.split(".")[1]));
      const userId = tokenData.id || tokenData.userId || tokenData.sub;
      setCurrentUserId(userId);
    } catch (err) {
      console.error("Token konnte nicht gelesen werden:", err);
    }

    const fetchQuiz = async () => {
      const res = await fetch(`/api/quiz/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setQuiz(data);
      }
    };

    fetchQuiz();
  }, [id]);

  if (!quiz) {
    return (
      <Layout>
        <p>Wird geladen...</p>
      </Layout>
    );
  }

  const isAuthor = quiz.author === currentUserId;

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>
        ← Zurück
      </button>

      <div className="quiz-detail-border-gradient">
        <div className="quiz-detail-container">
          <h2 className="quiz-detail-title">{quiz.title}</h2>

          <div className="quiz-detail-grid">
            <div className="quiz-detail-left">
              <p><strong>Kurzbeschreibung:</strong></p>
              <p>{quiz.description}</p>

              {quiz.content && (
                <div className="quiz-media">
                  {quiz.content.endsWith(".mp4") ? (
                    <video controls width="100%">
                      <source src={quiz.content} type="video/mp4" />
                      Dein Browser unterstützt kein Video-Tag.
                    </video>
                  ) : (
                    <img src={quiz.content} alt="Quiz-Inhalt" className="quiz-image" />
                  )}
                </div>
              )}

              {isAuthor && (
                <div className="solution-toggle">
                </div>
              )}

              {showSolutions && quiz.questions?.length > 0 && (
                <div className="solution-preview">
                  <h3>Fragen & richtige Antworten</h3>
                  <ul>
                    {quiz.questions.map((q: any, i: number) => (
                      <li key={i}>
                        <p><strong>{i + 1}. {q.questionText}</strong></p>
                        {q.type === "text" ? (
                          <p className="solution-correct">✔ {q.correctTextAnswer}</p>
                        ) : (
                          <ul>
                            {q.answers.map((a: any, j: number) =>
                              a.isCorrect ? (
                                <li key={j} className="solution-correct">✔ {a.text}</li>
                              ) : null
                            )}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="quiz-detail-right">
              <p><strong>Autor:</strong> {quiz.author}</p>
              <p><strong>Durchschnittliche Bewertung:</strong> –</p>
              <p><strong>Anzahl Bewertungen:</strong> 0</p>
              <p><strong>Verknüpfter Kurs:</strong> {quiz.linkedCourseId || "–"}</p>
              <p><strong>Bearbeitungsdauer:</strong> –</p>
              <p><strong>Anzahl der Fragen:</strong> {quiz.questions?.length || 0}</p>
            </div>
          </div>

          <div className="quiz-detail-actions">
            {isAuthor && (
              <button
                className="quiz-action-button bordered"
                onClick={() => navigate(`/quiz/${quiz._id}/edit`)}
              >
                Quiz bearbeiten
              </button>
            )}

            <button
              className="quiz-action-button filled"
              onClick={() => navigate(`/quiz/${id}/start`)}
            >
              Quiz starten
            </button>

            {isAuthor && (
              <button
                className="quiz-action-button bordered"
                onClick={async () => {
                  const confirmed = confirm("Willst du dieses Quiz wirklich löschen?");
                  if (confirmed) {
                    const res = await fetch(`/api/quiz/${quiz._id}`, {
                      method: "DELETE",
                      headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                      },
                    });
                    if (res.ok) {
                      navigate("/quiz-overview");
                    }
                  }
                }}
              >
                Quiz löschen
              </button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}*/

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPageRedesign.css";

export default function QuizDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<any>(null);
  const [showSolutions, setShowSolutions] = useState(false);
  const [currentUserId, setCurrentUserId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const tokenData = JSON.parse(atob(token.split(".")[1]));
      const userId = tokenData.id || tokenData.userId || tokenData.sub;
      setCurrentUserId(userId);
    } catch (err) {
      console.error("Token konnte nicht gelesen werden:", err);
    }

    const fetchQuiz = async () => {
      const res = await fetch(`/api/quiz/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setQuiz(data);
      }
    };

    fetchQuiz();
  }, [id]);

  if (!quiz) {
    return (
      <Layout>
        <p>Wird geladen...</p>
      </Layout>
    );
  }

  const isAuthor = quiz.author === currentUserId;

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>
        ← Zurück
      </button>

      <div className="quiz-detail-border-gradient">
        <div className="quiz-detail-container">
          <h2 className="quiz-detail-title">{quiz.title}</h2>

          <div className="quiz-detail-grid">
            <div className="quiz-detail-left">
              <p><strong>Kurzbeschreibung:</strong></p>
              <p>{quiz.description}</p>

              {quiz.content && (
                <div className="quiz-media">
                  {quiz.content.endsWith(".mp4") ? (
                    <video controls width="100%">
                      <source src={quiz.content} type="video/mp4" />
                      Dein Browser unterstützt kein Video-Tag.
                    </video>
                  ) : (
                    <img src={quiz.content} alt="Quiz-Inhalt" className="quiz-image" />
                  )}
                </div>
              )}

              {isAuthor && (
                <div className="solution-toggle">
                  {/* optional: Schalter zum Anzeigen von Lösungen */}
                </div>
              )}

              {showSolutions && quiz.questions?.length > 0 && (
                <div className="solution-preview">
                  <h3>Fragen & richtige Antworten</h3>
                  <ul>
                    {quiz.questions.map((q: any, i: number) => (
                      <li key={i}>
                        <p><strong>{i + 1}. {q.questionText}</strong></p>
                        {q.type === "text" ? (
                          <p className="solution-correct">✔ {q.correctTextAnswer}</p>
                        ) : (
                          <ul>
                            {q.answers.map((a: any, j: number) =>
                              a.isCorrect ? (
                                <li key={j} className="solution-correct">✔ {a.text}</li>
                              ) : null
                            )}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="quiz-detail-right">
              <p><strong>Autor:</strong> {quiz.author}</p>
              <p><strong>Durchschnittliche Bewertung:</strong> –</p>
              <p><strong>Anzahl Bewertungen:</strong> 0</p>
              <p><strong>Verknüpfter Kurs:</strong> {quiz.linkedCourseId || "–"}</p>
              <p><strong>Bearbeitungsdauer:</strong> –</p>
              <p><strong>Anzahl der Fragen:</strong> {quiz.questions?.length || 0}</p>
            </div>
          </div>

          <div className="quiz-detail-actions">
            {isAuthor && (
              <button
                className="quiz-action-button bordered"
                onClick={() => navigate(`/quiz/${quiz._id}/edit`)}
              >
                Quiz bearbeiten
              </button>
            )}

            <button
              className="quiz-action-button filled"
              onClick={() => navigate(`/quiz/${id}/start`)}
            >
              Quiz starten
            </button>

            {isAuthor && (
              <button
                className="quiz-action-button bordered"
                onClick={async () => {
                  const confirmed = window.confirm("Willst du dieses Quiz wirklich löschen?");
                  if (!confirmed) return;

                  try {
                    const res = await fetch(`/api/quiz/${quiz._id}`, {
                      method: "DELETE",
                      headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                      },
                    });

                    if (res.ok) {
                      alert("Quiz wurde gelöscht.");
                      navigate("/quiz-overview");
                    } else {
                      alert("Löschen fehlgeschlagen.");
                    }
                  } catch (err) {
                    console.error("Fehler beim Löschen:", err);
                    alert("Serverfehler beim Löschen.");
                  }
                }}
              >
                Quiz löschen
              </button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

