import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./QuizCreationPage.css";


export default function QuizCreationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: "",
        explanation: "",
        answers: [{ text: "", isCorrect: false }],
      },
    ]);
  };

  const updateQuestionText = (index: number, value: string) => {
    const updated = [...questions];
    updated[index].questionText = value;
    setQuestions(updated);
  };

  const updateQuestionExplanation = (index: number, value: string) => {
    const updated = [...questions];
    updated[index].explanation = value;
    setQuestions(updated);
  };

  const addAnswer = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].answers.push({ text: "", isCorrect: false });
    setQuestions(updated);
  };

  const updateAnswerText = (qIndex: number, aIndex: number, value: string) => {
    const updated = [...questions];
    updated[qIndex].answers[aIndex].text = value;
    setQuestions(updated);
  };

  const toggleIsCorrect = (qIndex: number, aIndex: number) => {
    const updated = [...questions];
    updated[qIndex].answers[aIndex].isCorrect = !updated[qIndex].answers[aIndex].isCorrect;
    setQuestions(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const payload = { title, description, content, questions }; // ⚠️ Kein videoUrl mehr

    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("Quiz erfolgreich erstellt");
        navigate("/quiz-list");
      } else {
        const error = await res.text();
        alert("Fehler: " + error);
      }
    } catch (err) {
      alert("Serverfehler");
    }
  };

  return (
    <div className="quiz-create-wrapper">
      <h1>Quiz erstellen</h1>
      <form onSubmit={handleSubmit} className="quiz-form">
        <div className="form-row">
          <input placeholder="Titel" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <input placeholder="Beschreibung" value={description} onChange={(e) => setDescription(e.target.value)} />
          <textarea placeholder="Inhalt" value={content} onChange={(e) => setContent(e.target.value)} />
        </div>

        <h2>Fragen</h2>
        {questions.map((frage, qIndex) => (
          <div key={qIndex} className="question-block">
            <div className="question-header">
              <input
                className="question-input"
                placeholder="Fragentext"
                value={frage.questionText}
                onChange={(e) => updateQuestionText(qIndex, e.target.value)}
              />
              <textarea
                className="explanation-input"
                placeholder="Erklärung (optional)"
                value={frage.explanation}
                onChange={(e) => updateQuestionExplanation(qIndex, e.target.value)}
              />
            </div>
            <h4>Antworten</h4>
            {frage.answers.map((antwort: any, aIndex: number) => (
              <div key={aIndex} className="answer-row">
                <input
                  className="answer-input"
                  placeholder="Antworttext"
                  value={antwort.text}
                  onChange={(e) => updateAnswerText(qIndex, aIndex, e.target.value)}
                />
                <label>
                  <input
                    type="checkbox"
                    checked={antwort.isCorrect}
                    onChange={() => toggleIsCorrect(qIndex, aIndex)}
                  />
                  Richtig?
                </label>
              </div>
            ))}
            <button type="button" className="secondary-button" onClick={() => addAnswer(qIndex)}>
              Weitere Antwort
            </button>
          </div>
        ))}

        <button type="button" className="primary-button" onClick={addQuestion}>
          Neue Frage
        </button>
        <button type="submit" className="primary-button">
          Quiz speichern
        </button>
      </form>
    </div>
  );
}
