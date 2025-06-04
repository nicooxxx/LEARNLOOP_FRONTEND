import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./QuizStartPage.css";

export default function QuizStartPage() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    const fetchQuiz = async () => {
      const res = await fetch(`/api/quiz/${id}`);
      const data = await res.json();
      setQuiz(data);
    };
    fetchQuiz();
  }, [id]);

  if (!quiz) return <p>Lädt...</p>;

  const currentQuestion = quiz.questions[currentIndex];

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentIndex]: value }));
  };

  return (
    <div className="quiz-card-wrapper">
      <div className="quiz-card">
        <h2>{quiz.title}</h2>
        <p>{currentQuestion.text}</p>

        {currentQuestion.type === "multiple-choice" && (
          <div className="answer-options">
            {currentQuestion.options.map((opt: string, i: number) => (
              <label key={i} className={`radio-label ${answers[currentIndex] === opt ? "selected" : ""}`}>
                <input
                  type="radio"
                  name={`q-${currentIndex}`}
                  value={opt}
                  checked={answers[currentIndex] === opt}
                  onChange={() => handleAnswer(opt)}
                />
                {opt}
              </label>
            ))}
          </div>
        )}

        {currentQuestion.type === "text" && (
          <div className="text-answer">
            <label>Meine Antwort</label>
            <input
              type="text"
              value={answers[currentIndex] || ""}
              onChange={(e) => handleAnswer(e.target.value)}
            />
          </div>
        )}

        <div className="navigation">
          <button
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            disabled={currentIndex === 0}
          >
            Vorherige Frage
          </button>
          <button
            onClick={() => setCurrentIndex((i) => Math.min(quiz.questions.length - 1, i + 1))}
            disabled={currentIndex === quiz.questions.length - 1}
          >
            Nächste Frage
          </button>
        </div>

        <div className="question-grid">
          {quiz.questions.map((_: any, i: number) => (
            <div
              key={i}
              className={`grid-number ${i === currentIndex ? "active" : ""} ${
                answers[i] ? "answered" : ""
              }`}
              onClick={() => setCurrentIndex(i)}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
