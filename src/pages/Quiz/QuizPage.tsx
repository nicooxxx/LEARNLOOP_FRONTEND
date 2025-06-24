import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPage.css";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuiz = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/quiz/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setQuiz(data);
    };
    fetchQuiz();
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentQuestion]);

  if (!quiz) return <p style={{ textAlign: "center" }}>Lädt…</p>;

  const frage = quiz.questions[currentQuestion];
  const answer = selectedAnswers[currentQuestion] || (frage.type === "multiple" ? [] : "");

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion]: e.target.value,
    }));
  };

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
      const selectedIndexes =
        typeof selected === "string"
          ? [parseInt(selected)]
          : Array.isArray(selected)
          ? selected
          : [];
      return {
        questionIndex: Number(questionIndex),
        selectedOptionIndexes: selectedIndexes,
        textAnswer: typeof selected === "string" && isNaN(parseInt(selected)) ? selected : undefined,
      };
    });

    await fetch(`/api/quiz/${id}/attempt`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ answers: mappedAnswers }),
    });

    navigate(`/quiz/${id}/result`);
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
                    onChange={handleTextChange}
                    placeholder="Deine Antwort hier..."
                    className="text-answer-input"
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
                      if (isSelected && isCorrect) className += " correct";
                      else if (isSelected && !isCorrect) className += " wrong";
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

              {submitted && (
                <button className="zurueck-button" onClick={() => navigate("/quiz")}>
                  Zurück zur Übersicht
                </button>
              )}
            </div>

            <div className="quiz-right">
              <div className="question-grid-wrapper">
                <div className="question-grid">
                  {quiz.questions.map((_: any, i: number) => (
                    <div
                      key={i}
                      className={`grid-number ${i === currentQuestion ? "active" : ""} ${
                        selectedAnswers[i] !== undefined ? "answered" : ""
                      }`}
                      onClick={() => setCurrentQuestion(i)}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
