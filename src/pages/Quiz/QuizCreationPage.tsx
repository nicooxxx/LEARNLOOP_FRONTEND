// QuizCreationPage.tsx
/*import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizCreationPage.css";

export default function QuizCreationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  // Für Automatische Kurs Id, statt setLinkedCourseId --> ersetzt durch linkedCourseId
  const [searchParams] = useSearchParams();
  const linkedCourseId = searchParams.get("courseId");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("quizDraft");
    if (saved) {
      const { title, description, linkedCourseId, questions } = JSON.parse(saved);
      setTitle(title || "");
      setDescription(description || "");
      linkedCourseId;
      setQuestions(questions || []);
    }

    const saveDraft = () => {
      localStorage.setItem(
        "quizDraft",
        JSON.stringify({ title, description, linkedCourseId, questions })
      );
    };

    window.addEventListener("beforeunload", saveDraft);
    return () => window.removeEventListener("beforeunload", saveDraft);
  }, []);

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

  const removeAnswer = (qIndex: number, aIndex: number) => {
    const updated = [...questions];
    updated[qIndex].answers.splice(aIndex, 1);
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

    for (const frage of questions) {
      if (frage.type === "multiple-choice") {
        const hatMindestensEineRichtige = frage.answers.some((a: any) => a.isCorrect);
        if (!hatMindestensEineRichtige) {
          alert("Mindestens eine richtige Antwort pro Multiple-Choice-Frage ist erforderlich.");
          return;
        }
      }
    }

    const token = localStorage.getItem("token");

    const transformedQuestions = questions.map((frage) => {
      if (frage.type === "text") {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "text",
          correctTextAnswer: frage.answers[0]?.text || "",
          answers: [],
        };
      } else {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "multiple",
          answers: frage.answers,
        };
      }
    });

    const payload = {
      title,
      description,
      ...(linkedCourseId ? { linkedCourseId } : {}),
      questions: transformedQuestions,
      isPublished: false,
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
        localStorage.removeItem("quizDraft");
        alert("Entwurf gespeichert");
        navigate("/quiz-overview");
        //setShowModal(true);
      } else {
        alert("Fehler beim Speichern des Entwurfs: " + (await res.text()));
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
        {linkedCourseId && (
  <p>Verknüpft mit Kurs: <strong>{linkedCourseId}</strong></p>
)}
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
                <div className="question-type-wrapper">
                  <select
                    className="question-type"
                    value={frage.type}
                    onChange={(e) => updateQuestion(qIndex, "type", e.target.value)}
                  >
                    <option value="multiple-choice">Multiple-Choice</option>
                    <option value="text">Texteingabe</option>
                  </select>
                </div>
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
                        <button
                          type="button"
                          onClick={() => removeAnswer(qIndex, aIndex)}
                          className="button-secondary"
                        >
                          ✖
                        </button>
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

          {linkedCourseId && (<p>Verknüpft mit Kurs: <strong>{linkedCourseId}</strong></p>
)}

          <div className="quiz-action-buttons">
            <button
              type="button"
              className="draft-button"
              onClick={() => {
                localStorage.setItem(
                  "quizDraft",
                  JSON.stringify({ title, description, linkedCourseId, questions })
                );
                alert("Quiz als Entwurf gespeichert");
              }}
            >
              Quiz als Entwurf speichern
            </button>
            <button type="submit" className="button-submit">
              Quiz Veröffentlichen
            </button>
          </div>
        </form>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Quiz wurde erfolgreich erstellt!</h2>
            <div className="modal-buttons">
              <button
                onClick={() => {
                  setTitle("");
                  setDescription("");
                  setQuestions([]);
                  linkedCourseId;
                  setShowModal(false);
                }}
              >
                Noch ein Quiz erstellen
              </button>
              <button onClick={() => navigate("/quiz-overview")}>
                Bestätigen
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
*/

import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizCreationPage.css";

export default function QuizCreationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [searchParams] = useSearchParams();
  const linkedCourseId = searchParams.get("courseId");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("quizDraft");
    if (saved) {
      const { title, description, linkedCourseId, questions } = JSON.parse(saved);
      setTitle(title || "");
      setDescription(description || "");
      linkedCourseId;
      setQuestions(questions || []);
    }

    const saveDraft = () => {
      localStorage.setItem(
        "quizDraft",
        JSON.stringify({ title, description, linkedCourseId, questions })
      );
    };

    window.addEventListener("beforeunload", saveDraft);
    return () => window.removeEventListener("beforeunload", saveDraft);
  }, []);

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

  const removeAnswer = (qIndex: number, aIndex: number) => {
    const updated = [...questions];
    updated[qIndex].answers.splice(aIndex, 1);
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

    for (const frage of questions) {
      if (frage.type === "multiple-choice") {
        const hatMindestensEineRichtige = frage.answers.some((a: any) => a.isCorrect);
        if (!hatMindestensEineRichtige) {
          alert("Mindestens eine richtige Antwort pro Multiple-Choice-Frage ist erforderlich.");
          return;
        }
      }
    }

    const token = localStorage.getItem("token");

    const transformedQuestions = questions.map((frage) => {
      if (frage.type === "text") {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "text",
          correctTextAnswer: frage.answers[0]?.text || "",
          answers: [],
        };
      } else {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "multiple",
          answers: frage.answers,
        };
      }
    });

    const payload = {
      title,
      description,
      ...(linkedCourseId ? { linkedCourseId } : {}),
      questions: transformedQuestions,
      isPublished: true, // Veröffentlichung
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
        localStorage.removeItem("quizDraft");
        setShowModal(true);
      } else {
        alert("Fehler: " + (await res.text()));
      }
    } catch (err) {
      alert("Serverfehler");
    }
  };

  const handleSaveDraft = async () => {
    const token = localStorage.getItem("token");

    const transformedQuestions = questions.map((frage) => {
      if (frage.type === "text") {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "text",
          correctTextAnswer: frage.answers[0]?.text || "",
          answers: [],
        };
      } else {
        return {
          questionText: frage.questionText,
          explanation: frage.explanation,
          type: "multiple",
          answers: frage.answers,
        };
      }
    });

    const payload = {
      title,
      description,
      ...(linkedCourseId ? { linkedCourseId } : {}),
      questions: transformedQuestions,
      isPublished: false, // Entwurf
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
        localStorage.removeItem("quizDraft");
        alert("Entwurf wurde ins Backend gespeichert.");
        navigate("/profile/drafts"); // Zur Draft-Übersicht
      } else {
        alert("Fehler beim Speichern des Entwurfs: " + (await res.text()));
      }
    } catch (err) {
      alert("Serverfehler beim Speichern des Entwurfs.");
    }
  };

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>
        ← Zurück
      </button>
      <div className="quiz-create-wrapper">
        <h1>Quiz erstellen</h1>
        {linkedCourseId && (
          <p>Verknüpft mit Kurs: <strong>{linkedCourseId}</strong></p>
        )}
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
                <div className="question-type-wrapper">
                  <select
                    className="question-type"
                    value={frage.type}
                    onChange={(e) => updateQuestion(qIndex, "type", e.target.value)}
                  >
                    <option value="multiple-choice">Multiple-Choice</option>
                    <option value="text">Texteingabe</option>
                  </select>
                </div>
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
                        <button
                          type="button"
                          onClick={() => removeAnswer(qIndex, aIndex)}
                          className="button-secondary"
                        >
                          ✖
                        </button>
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

          <div className="quiz-action-buttons">
            <button
              type="button"
              className="draft-button"
              onClick={handleSaveDraft}
            >
              Quiz als Entwurf speichern
            </button>
            <button type="submit" className="button-submit">
              Quiz Veröffentlichen
            </button>
          </div>
        </form>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Quiz wurde erfolgreich erstellt!</h2>
            <div className="modal-buttons">
              <button
                onClick={() => {
                  setTitle("");
                  setDescription("");
                  setQuestions([]);
                  setShowModal(false);
                }}
              >
                Noch ein Quiz erstellen
              </button>
              <button onClick={() => navigate("/quiz-overview")}>
                Bestätigen
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
