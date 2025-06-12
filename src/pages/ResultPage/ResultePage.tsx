import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./QuizResultPage.css";
import "../../components/Layout";
import Layout from "../../components/Layout";

export default function QuizResultPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [result, setResult] = useState<null | {
    score: number;
    totalQuestions: number;
    percentage: number;
    awardedXP: number;
    correctAnswers?: boolean[];
  }>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResult = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`/api/quiz/${id}/attempt`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        setResult({
          score: data.score,
          totalQuestions: data.totalQuestions,
          percentage: data.percentage,
          awardedXP: data.awardedXP,
          correctAnswers: data.correctAnswers, 
        });
      } catch (err) {
        console.error("Fehler beim Laden der Ergebnisse:", err);
        setError("Ergebnis konnte nicht geladen werden.");
      }
    };

    fetchResult();
  }, [id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!result) return <p>Lädt…</p>;

  return (
    <Layout>
    <div className="quiz-result-container">
      <button className="back-button" onClick={() => navigate(-1)}>← Zurück</button>

      <div className="quiz-result-card">
        <h2>Dein Ergebnis</h2>
        <p>Punkte: {result.score}/{result.totalQuestions}</p>
        <p>Das entspricht: {result.percentage.toFixed(0)}%</p>

        {Array.isArray(result.correctAnswers) && (
          <div className="periodic-box">
            <p className="periodic-title">Periodensystem</p>
            <div className="periodic-grid">
              {result.correctAnswers.map((correct, index) => (
                <div
                  key={index}
                  className={`cell ${correct ? "correct" : "wrong"}`}
                >
                  {index + 1}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="reward-section">
          <h3>Belohnungen</h3>
          <p>+ Erhaltene XP: {result.awardedXP} XP</p>
        </div>

        <div className="result-buttons">
          {/* <button onClick={() => navigate(`/quiz/${id}/questions`)}>Fragen ansehen</button> */}
          <button onClick={() => navigate("/quiz-overview")}>Quiz beenden</button>
        </div>
      </div>
    </div>
    </Layout>
  );
}

