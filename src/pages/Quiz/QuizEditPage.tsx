import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import CoverImageUploader from "../../components/CoverImageUploader";
import "./QuizCreationPage.css";
import { API_BASE_URL } from "../../apiBaseUrl";

export default function QuizEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);
  const [coverImage, setCoverImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/quiz/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        setTitle(data.title || "");
        setDescription(data.description || "");
        setCoverImage(data.coverImage || "");

        const loadedQuestions = data.questions.map((q: any) => ({
          ...q,
          type: q.type === "multiple" ? "multiple-choice" : "text",
          answers: q.answers?.length ? q.answers : [{ text: "", isCorrect: false }],
        }));
        setQuestions(loadedQuestions);

        setLoading(false);
      } catch (error) {
        console.error("Fehler beim Laden:", error);
        alert("Fehler beim Laden des Quiz.");
        navigate(-1);
      }
    };

    fetchQuiz();
  }, [id, navigate]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        type: "multiple-choice",
        questionText: "",
        explanation: "",
        answers: [{ text: "", isCorrect: false }],
        questionImage: "",
      },
    ]);
  };

  const updateQuestion = (index: number, key: string, value: any) => {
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

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    for (const frage of questions) {
      if (frage.type === "multiple-choice") {
        const hatMindestensEineRichtige = frage.answers.some((a: any) => a.isCorrect);
        if (!hatMindestensEineRichtige) {
          alert("Mindestens eine richtige Antwort pro Multiple-Choice-Frage ist erforderlich.");
          return;
        }
      }
    }

    const transformedQuestions = questions.map((frage) => {
      const base = {
        questionText: frage.questionText,
        explanation: frage.explanation,
        questionImage: frage.questionImage,
      };

      if (frage.type === "text") {
        return {
          ...base,
          type: "text",
          correctTextAnswer: frage.answers[0]?.text || "",
          answers: [],
        };
      } else {
        return {
          ...base,
          type: "multiple",
          answers: frage.answers,
        };
      }
    });

    const payload = {
      title,
      description,
      coverImage,
      questions: transformedQuestions,
      isPublished: true,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/quiz/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setShowModal(true);
      } else {
        const errorText = await res.text();
        alert("Fehler: " + errorText);
      }
    } catch (err) {
      console.error("Serverfehler:", err);
      alert("Serverfehler beim Speichern.");
    }
  };

  if (loading) {
    return (
      <Layout>
        <p>Lädt…</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>
        ← Zurück
      </button>
      <div className="quiz-create-wrapper">
        <h1>Quiz bearbeiten</h1>
        <form className="quiz-form" onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
          <CoverImageUploader value={coverImage} onChange={setCoverImage} />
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
              <CoverImageUploader
                value={frage.questionImage}
                onChange={(url) => updateQuestion(qIndex, "questionImage", url)}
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
            <button type="submit" className="button-submit">
              Quiz speichern
            </button>
            <button
              type="button"
              className="draft-button"
              onClick={() => navigate(-1)}
            >
              Abbrechen
            </button>
          </div>
        </form>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Quiz wurde erfolgreich gespeichert!</h2>
            <div className="modal-buttons">
              <button onClick={() => navigate(`/quiz/${id}`)}>Zurück zur Übersicht</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
