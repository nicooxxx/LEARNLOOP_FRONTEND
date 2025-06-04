import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./QuizPageRedesign.css";

export default function QuizPage() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, any>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/quiz/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setQuiz(data);
      }
    };
    fetchQuiz();
  }, [id]);

  if (!quiz) return <p className="quiz-loading">Lädt…</p>;

  const token = localStorage.getItem("token");
  const tokenPayload = token ? JSON.parse(atob(token.split(".")[1])) : null;
  const isAuthor = tokenPayload?.userId === quiz?.author;

  const handleSelect = (qIndex: number, value: any) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: value }));
  };

  return (
    <div className="quiz-card-wrapper">
      <div className="quiz-card">
        <h1 className="quiz-title">{quiz.title}</h1>

        {quiz.questions.map((frage: any, qIndex: number) => (
          <div key={qIndex} className="quiz-question-block">
            <h3>{frage.questionText}</h3>

            {frage.options && frage.options.length > 0 ? (
              <div className="answer-options">
                {frage.options.map((opt: any, aIndex: number) => {
                  const isSelected = selectedAnswers[qIndex] === aIndex;
                  const isCorrect = opt.isCorrect;
                  const show = submitted && isAuthor;

                  let className = "radio-label";
                  if (isSelected) className += " selected";
                  if (show) {
                    if (isCorrect) className += " correct";
                    else if (isSelected) className += " wrong";
                  }

                  return (
                    <label key={aIndex} className={className}>
                      <input
                        type="radio"
                        name={`question-${qIndex}`}
                        checked={isSelected}
                        onChange={() => handleSelect(qIndex, aIndex)}
                      />
                      {opt.text}
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="text-answer">
                <label>Meine Antwort</label>
                <input
                  type="text"
                  value={selectedAnswers[qIndex] || ""}
                  onChange={(e) => handleSelect(qIndex, e.target.value)}
                  disabled={submitted}
                />
              </div>
            )}

            {submitted && frage.explanation && (
              <p className="quiz-explanation">Erklärung: {frage.explanation}</p>
            )}
          </div>
        ))}

        <div className="navigation">
          {!submitted ? (
            <button onClick={() => setSubmitted(true)}>Abschicken</button>
          ) : (
            <span>Quiz wurde abgeschickt</span>
          )}
        </div>
      </div>
    </div>
  );
}
