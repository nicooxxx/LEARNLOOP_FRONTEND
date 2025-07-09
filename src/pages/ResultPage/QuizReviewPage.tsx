import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "../Quiz/QuizPage.css";
import { API_BASE_URL } from "../../apiBaseUrl";

export default function QuizReviewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [reviewData, setReviewData] = useState<any | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    const fetchReview = async () => {
      const token = localStorage.getItem("token");
      if (!token || !id) return;

      const res = await fetch(`${API_BASE_URL}/quiz/${id}/attempt`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("Fehler beim Laden des Quizversuchs");
        return;
      }

      const data = await res.json();
      setReviewData(data);
    };

    fetchReview();
  }, [id]);

  if (!reviewData) return <p style={{ color: "white" }}>Lade Review…</p>;

  const quiz = reviewData.quiz;
  const question = quiz.questions[currentQuestion];
  const answer = reviewData.answers[currentQuestion];

  const goToNext = () => setCurrentQuestion((i) => Math.min(i + 1, quiz.questions.length - 1));
  const goToPrev = () => setCurrentQuestion((i) => Math.max(i - 1, 0));

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>← Zurück</button>

      <div className="quiz-card-container">
        <div className="quiz-card">
          <div className="quiz-card-grid">
            <div className="quiz-left">
              <h2 className="quiz-title">{reviewData.quizTitle}</h2>

              <h3 className="question-text">{question.questionText}</h3>

              {question.type === "text" ? (
                <div className="text-answer-box">
                  {answer.textAnswer?.trim().toLowerCase() === question.correctTextAnswer?.trim().toLowerCase() ? (
                    <p className="radio-label correct">
                      ✅ Deine Antwort war korrekt: <strong>{question.correctTextAnswer}</strong>
                    </p>
                  ) : (
                    <>
                      <p className="radio-label wrong">
                        ❌ Deine Antwort: <strong>{answer.textAnswer || "Keine Antwort"}</strong>
                      </p>
                      <p className="radio-label correct">
                        ✅ Richtige Antwort: <strong>{question.correctTextAnswer}</strong>
                      </p>
                    </>
                  )}
                </div>
              ) : (
                <ul className="answer-options">
                  {question.options.map((opt: any, index: number) => {
                    const wasSelected = answer.selectedOptionIndexes?.includes(index);
                    const isCorrect = opt.isCorrect;

                    let className = "radio-label";
                    if (isCorrect) className += " correct";
                    if (wasSelected && !isCorrect) className += " wrong";
                    if (!wasSelected && !isCorrect) className += " neutral";

                    return (
                      <li key={index} className={className}>
                        <label>
                          <input
                            type={question.type === "multiple" ? "checkbox" : "radio"}
                            checked={wasSelected}
                            readOnly
                          />
                          {String.fromCharCode(97 + index)}) {opt.text}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              )}

              {question.explanation && (
                <div className="explanation-box">
                  💡 {question.explanation}
                </div>
              )}

              <div className="navigation">
                <button className="pink-btn" onClick={goToPrev} disabled={currentQuestion === 0}>
                  Vorherige Frage
                </button>
                <button className="cyan-btn" onClick={goToNext} disabled={currentQuestion === quiz.questions.length - 1}>
                  Nächste Frage
                </button>
              </div>

              <button className="zurueck-button review-back-button" onClick={() => navigate(`/quiz/${id}/result`)}>
                Zurück zur Übersicht
              </button>
            </div>

            <div className="quiz-right">
              <div className="question-grid-wrapper">
                <div className="question-grid">
                  {quiz.questions.map((_: any, i: number) => {
                    const correct = reviewData.correctAnswers[i];
                    const className = `
                      grid-number
                      ${i === currentQuestion ? "active" : ""}
                      ${correct ? "correct" : "wrong"}
                    `;
                    return (
                      <div key={i} className={className} onClick={() => setCurrentQuestion(i)}>
                        {i + 1}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
