// QuizCreationPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizCreationPage.css";

export default function QuizCreationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [linkedCourseId, setLinkedCourseId] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        type: "multiple-choice",
        questionText: "",
        explanation: "",
        answers: [{ text: "", isCorrect: false }],
      },
    ]);
  };

  const updateQuestion = (index: number, key: string, value: string) => {
    const updated = [...questions];
    updated[index][key] = value;
    setQuestions(updated);
  };

  const addAnswer = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].answers.push({ text: "", isCorrect: false });
    setQuestions(updated);
  };

  const updateAnswer = (qIndex: number, aIndex: number, value: string) => {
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

    // Wandle Fragen ins Backend-Format um
    const transformedQuestions = questions.map((frage) => {
      if (frage.type === "text") {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "text",
          correctTextAnswer: frage.answers[0]?.text || "",
          options: [],
        };
      } else {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "multiple",
          options: frage.answers,
        };
      }
    });

    const payload = {
      title,
      description,
      linkedCourseId,
      questions: transformedQuestions,
    };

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
        alert("Fehler: " + (await res.text()));
      }
    } catch (err) {
      alert("Serverfehler");
    }
  };

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>
        ← Zurück
      </button>
      <div className="quiz-create-wrapper">
        <h1>Quiz erstellen</h1>
        <form onSubmit={handleSubmit} className="quiz-form">
          <input
            className="input-title"
            placeholder="Titel"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            className="input-description"
            placeholder="Beschreibung"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <h2>Fragen</h2>
          {questions.map((frage, qIndex) => (
            <div key={qIndex} className="question-block">
              <div className="question-header">
                <span className="question-number">{qIndex + 1}.</span>
                <select
                  className="question-type"
                  value={frage.type}
                  onChange={(e) => updateQuestion(qIndex, "type", e.target.value)}
                >
                  <option value="multiple-choice">Multiple-Choice</option>
                  <option value="text">Texteingabe</option>
                </select>
              </div>

              <input
                className="question-input"
                placeholder="Frage"
                value={frage.questionText}
                onChange={(e) => updateQuestion(qIndex, "questionText", e.target.value)}
              />
              <input
                className="explanation-input"
                placeholder="Erklärung (optional)"
                value={frage.explanation}
                onChange={(e) => updateQuestion(qIndex, "explanation", e.target.value)}
              />

              <div className="answers-section">
                <p>Antworten</p>
                {frage.type === "multiple-choice"
                  ? frage.answers.map((antwort: any, aIndex: number) => (
                      <div key={aIndex} className="answer-row">
                        <input
                          className="answer-input"
                          placeholder="Antwort"
                          value={antwort.text}
                          onChange={(e) => updateAnswer(qIndex, aIndex, e.target.value)}
                        />
                        <label className="checkbox-label">
                          <input
                            type="checkbox"
                            checked={antwort.isCorrect}
                            onChange={() => toggleIsCorrect(qIndex, aIndex)}
                          />
                          Richtige Antwort?
                        </label>
                      </div>
                    ))
                  : (
                      <textarea
                        className="text-answer-input"
                        placeholder="Richtige Antwort"
                        value={frage.answers[0]?.text || ""}
                        onChange={(e) => updateAnswer(qIndex, 0, e.target.value)}
                      />
                    )}
              </div>

              <button
                type="button"
                className="button-secondary"
                onClick={() => addAnswer(qIndex)}
              >
                Weitere Antwort
              </button>
            </div>
          ))}

          <button type="button" className="button-add" onClick={addQuestion}>
            Neue Frage hinzufügen
          </button>

          <h2>Verknüpfte Kurse angeben</h2>
          <input
            className="input-title"
            placeholder="Kurs ID einfügen"
            value={linkedCourseId}
            onChange={(e) => setLinkedCourseId(e.target.value)}
          />

          <button type="submit" className="button-submit">
            Quiz speichern
          </button>
        </form>
      </div>
    </Layout>
  );
}

