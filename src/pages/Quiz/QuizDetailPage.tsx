import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPageRedesign.css";

export default function QuizDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<any>(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      const token = localStorage.getItem("token");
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

  if (!quiz) return <Layout><p>Wird geladen...</p></Layout>;

  return (
    <Layout>
        <div className="quiz-detail-border-gradient">
      <div className="quiz-detail-container">
        <h2 className="quiz-detail-title">{quiz.title}</h2>

        <div className="quiz-detail-grid">
            <div className="quiz-detail-left">
                <p><strong>Kurzbeschreibung:</strong></p>
                <p>{quiz.description}</p>
                <div className="quiz-thumbnail">640 × 361 px</div>
            </div>

            <div className="quiz-detail-right">
                <p><strong>Autor:</strong> {quiz.authorName}</p>
                <p><strong>Durchschnittliche Bewertung:</strong> 4,5 ★</p>
                <p><strong>Anzahl Bewertungen:</strong> 10000</p>
                <p><strong>Verknüpfter Kurs:</strong> Deutsch</p>
                <p><strong>Bearbeitungsdauer:</strong> 20 min</p>
                <p><strong>Anzahl der Fragen:</strong> 23</p>
            </div>
        </div>

        <div className="quiz-detail-actions">
        <button className="start-button" onClick={() => navigate(`/quiz/${id}/start`)}>
          Quiz starten
        </button>
        </div>
      </div>
      </div>
    </Layout>
  );
}
