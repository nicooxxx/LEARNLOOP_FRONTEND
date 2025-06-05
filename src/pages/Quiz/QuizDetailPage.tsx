/*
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

  if (!quiz) return (
    <Layout>
      <p>Wird geladen...</p>
    </Layout>
  );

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
              <p><strong>Autor-ID:</strong> {quiz.author}</p>
              <p><strong>Veröffentlicht:</strong> {quiz.isPublished ? "Ja" : "Nein"}</p>
              <p><strong>Anzahl der Fragen:</strong> {quiz.questions?.length || 0}</p>
              <p><strong>Erstellt am:</strong> {new Date(quiz.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="quiz-detail-actions">
            <button
              className="start-button"
              onClick={() => navigate(`/quiz/${id}/start`)}
            >
              Quiz starten
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
*/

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

  if (!quiz) return (
    <Layout>
      <p>Wird geladen...</p>
    </Layout>
  );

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
            </div>

            <div className="quiz-detail-right">
              <p><strong>Autor-ID:</strong> {quiz.author}</p>
              <p><strong>Veröffentlicht:</strong> {quiz.isPublished ? "Ja" : "Nein"}</p>
              <p><strong>Anzahl der Fragen:</strong> {quiz.questions?.length || 0}</p>
              <p><strong>Erstellt am:</strong> {new Date(quiz.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="quiz-detail-actions">
            <button
              className="start-button"
              onClick={() => navigate(`/quiz/${id}/start`)}
            >
              Quiz starten
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
