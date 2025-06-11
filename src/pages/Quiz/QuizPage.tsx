
/*
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPage.css";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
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

  if (!quiz) return <p style={{ textAlign: "center" }}>Lädt…</p>;

  const frage = quiz.questions[currentQuestion];
  const answer = selectedAnswers[currentQuestion] || "";

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    setSubmitted(true);
  
    // Optional: Request an Backend schicken
    const token = localStorage.getItem("token");
    await fetch(`/api/quiz/${id}/attempt`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        answers: Object.entries(selectedAnswers).map(([questionIndex, selectedIndex]) => ({
          questionIndex: Number(questionIndex),
          selectedOptionIndexes: [selectedIndex], // falls Mehrfachantworten später unterstützt werden
        })),
      }),
    });
  
    // Zur Ergebnis-Seite navigieren
    navigate(`/quiz/${id}/result`);
  };
  
  const goToNext = () => setCurrentQuestion((i) => Math.min(i + 1, quiz.questions.length - 1));
  const goToPrev = () => setCurrentQuestion((i) => Math.max(i - 1, 0));

  return (
    <Layout>
      <div className="quiz-card-container">
        <div className="quiz-card">
          <div className="quiz-card-grid">
            <div className="quiz-left">
              <h2 className="quiz-title">{quiz.title}</h2>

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

              <h3 className="question-text">{`Frage ${currentQuestion + 1}: ${frage.questionText}`}</h3>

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
                  <button className="cyan-btn" onClick={goToNext}>Nächste Frage</button>
                ) : !submitted ? (
                  <button className="cyan-btn" onClick={handleSubmit}>Abschicken</button>
                ) : null}
              </div>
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
*/

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPage.css";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);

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

  if (!quiz) return <p style={{ textAlign: "center" }}>Lädt…</p>;

  const frage = quiz.questions[currentQuestion];
  const selected = selectedAnswers[currentQuestion];

  const handleSelect = (index: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion]: index,
    }));
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion]: e.target.value,
    }));
  };

  const handleSubmit = () => setSubmitted(true);
  const goToNext = () => setCurrentQuestion((i) => Math.min(i + 1, quiz.questions.length - 1));
  const goToPrev = () => setCurrentQuestion((i) => Math.max(i - 1, 0));

  return (
    <Layout>
      <div className="quiz-card-container">
        <div className="quiz-card">
          <div className="quiz-card-grid">
            <div className="quiz-left">
              <div className="quiz-left-inner">
                <h2 className="quiz-title">{quiz.title}</h2>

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

                <h3 className="question-text">{`Frage ${currentQuestion + 1}: ${frage.questionText}`}</h3>

                {frage.questionType === "text" || !frage.options ? (
  <div className="text-answer-box">
    <textarea
      value={selected || ""}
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
      const isSelected = selected === index;
      const isCorrect = option.isCorrect;
      let className = "radio-label";
      if (submitted) {
        if (isSelected && isCorrect) className += " correct";
        else if (isSelected && !isCorrect) className += " wrong";
      } else if (isSelected) {
        className += " selected";
      }

      return (
        <li key={index} className={className} onClick={() => handleSelect(index)}>
          <label>
            <input
              type="radio"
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
                    <button className="cyan-btn" onClick={goToNext}>Nächste Frage</button>
                  ) : !submitted ? (
                    <button className="cyan-btn" onClick={handleSubmit}>Abschicken</button>
                  ) : null}
                </div>
              </div>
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
