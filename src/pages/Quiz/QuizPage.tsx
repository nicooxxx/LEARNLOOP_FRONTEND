import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPage.css";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState<any | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, any>>({});
  const [correctAnswers, setCorrectAnswers] = useState<boolean[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const isReview = new URLSearchParams(location.search).get("review") === "true";

  useEffect(() => {
    const fetchQuizData = async () => {
      const token = localStorage.getItem("token");
      if (!token || !id) return;

      const headers = { Authorization: `Bearer ${token}` };

      // Lade das Quiz
      const quizRes = await fetch(`/api/quiz/${id}`, { headers });
      const quizData = await quizRes.json();
      setQuiz(quizData);

      // Wenn Review-Modus, lade gespeicherte Antworten + Bewertung
      if (isReview) {
        const attemptRes = await fetch(`/api/quiz/${id}/attempt`, { headers });
        const attemptData = await attemptRes.json();

        const initialAnswers: Record<number, any> = {};
        attemptData.answers?.forEach((a: any) => {
          if (a.selectedOptionIndexes) {
            initialAnswers[a.questionIndex] = a.selectedOptionIndexes;
          } else if (a.textAnswer) {
            initialAnswers[a.questionIndex] = a.textAnswer;
          }
        });

        setSelectedAnswers(initialAnswers);
        setCorrectAnswers(attemptData.correctAnswers);
        setSubmitted(true);
      }
    };

    fetchQuizData();
  }, [id, isReview]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentQuestion]);

  if (!quiz) return <p style={{ textAlign: "center" }}>Lädt…</p>;

  const frage = quiz.questions[currentQuestion];
  const answer = selectedAnswers[currentQuestion] || (frage.type === "multiple" ? [] : "");

  const toggleMultipleSelection = (index: number) => {
    if (submitted) return;
    const prev = selectedAnswers[currentQuestion] || [];
    const updated = prev.includes(index)
      ? prev.filter((i: number) => i !== index)
      : [...prev, index];
    setSelectedAnswers((prevAnswers) => ({
      ...prevAnswers,
      [currentQuestion]: updated,
    }));
  };

  const handleSubmit = async () => {
    if (submitted) return;
    setSubmitted(true);

    const token = localStorage.getItem("token");

    const mappedAnswers = Object.entries(selectedAnswers).map(([questionIndex, selected]) => {
      const frageTyp = quiz.questions[Number(questionIndex)].type;
      const base = { questionIndex: Number(questionIndex) };

      if (frageTyp === "text") {
        return { ...base, textAnswer: selected };
      }

      const selectedIndexes =
        typeof selected === "string"
          ? [parseInt(selected)]
          : Array.isArray(selected)
          ? selected
          : [];

      return { ...base, selectedOptionIndexes: selectedIndexes };
    });

    try {
      const res = await fetch(`/api/quiz/${id}/attempt`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ answers: mappedAnswers }),
      });

      if (!res.ok) {
        console.error("Fehler beim Einreichen:", await res.text());
        setSubmitted(false);
        return;
      }

      navigate(`/quiz/${id}/result`);
    } catch (err) {
      console.error("Einreich-Fehler:", err);
      setSubmitted(false);
    }
  };

  const goToNext = () => setCurrentQuestion((i) => Math.min(i + 1, quiz.questions.length - 1));
  const goToPrev = () => setCurrentQuestion((i) => Math.max(i - 1, 0));

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>
        ← Zurück
      </button>
      <div className="quiz-card-container">
        <div className="quiz-card">
          <div className="quiz-card-grid">
            <div className="quiz-left">
              <h2 className="quiz-title">{quiz.title}</h2>

              <div className="frage-nummer">
                Frage {currentQuestion + 1} von {quiz.questions.length}
              </div>

              <progress
                className="quiz-progress"
                value={currentQuestion + 1}
                max={quiz.questions.length}
              />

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

              <h3 className="question-text">{frage.questionText}</h3>

              {frage.type === "text" ? (
                <div className="text-answer-box">
                  <textarea
                    value={answer}
                    onChange={(e) =>
                      !submitted &&
                      setSelectedAnswers((prev) => ({
                        ...prev,
                        [currentQuestion]: e.target.value,
                      }))
                    }
                    placeholder="Deine Antwort hier..."
                    className="text-answer-input"
                    disabled={submitted}
                  />
                  {submitted && frage.correctTextAnswer && (
                    <div className="explanation-box">
                      <strong>Richtige Antwort:</strong> {frage.correctTextAnswer}
                    </div>
                  )}
                </div>
              ) : (
                <ul className="answer-options">
                  {frage.options.map((option: any, index: number) => {
                    const isSelected =
                      frage.type === "multiple"
                        ? answer.includes(index)
                        : answer === index.toString();

                    const isCorrect = option.isCorrect;
                    let className = "radio-label";

                    if (submitted) {
                      if (isCorrect) {
                        className += " correct";
                      } else if (isSelected && !isCorrect) {
                        className += " wrong";
                      }
                    } else if (isSelected) {
                      className += " selected";
                    }

                    return (
                      <li
                        key={index}
                        className={className}
                        onClick={() => {
                          if (submitted) return;
                          if (frage.type === "multiple") {
                            toggleMultipleSelection(index);
                          } else {
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [currentQuestion]: index.toString(),
                            }));
                          }
                        }}
                      >
                        <label>
                          <input
                            type={frage.type === "multiple" ? "checkbox" : "radio"}
                            name={`question-${currentQuestion}`}
                            checked={isSelected}
                            readOnly
                          />
                          {String.fromCharCode(97 + index)}) {option.text}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              )}

              {submitted && frage.explanation && (
                <div className="explanation-box">
                  <strong>Erklärung:</strong> {frage.explanation}
                </div>
              )}

              <div className="navigation">
                <button className="pink-btn" onClick={goToPrev} disabled={currentQuestion === 0}>
                  Vorherige Frage
                </button>
                {currentQuestion < quiz.questions.length - 1 ? (
                  <button className="cyan-btn" onClick={goToNext}>
                    Nächste Frage
                  </button>
                ) : !submitted ? (
                  <button className="cyan-btn" onClick={handleSubmit}>
                    Abschicken
                  </button>
                ) : null}
              </div>

              {submitted && !isReview && (
                <button className="zurueck-button" onClick={() => navigate("/quiz")}>
                  Zurück zur Übersicht
                </button>
              )}
            </div>

            <div className="quiz-right">
              <div className="question-grid-wrapper">
                <div className="question-grid">
                  {quiz.questions.map((_: any, i: number) => {
                    let statusClass = "";
                    if (submitted && correctAnswers.length > 0) {
                      statusClass = correctAnswers[i] ? "correct" : "wrong";
                    } else if (selectedAnswers[i] !== undefined) {
                      statusClass = "answered";
                    }

                    return (
                      <div
                        key={i}
                        className={`grid-number ${i === currentQuestion ? "active" : ""} ${statusClass}`}
                        onClick={() => setCurrentQuestion(i)}
                      >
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
