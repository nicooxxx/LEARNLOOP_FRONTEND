import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizCreationPage.css";
import { API_BASE_URL } from "../../apiBaseUrl";

export default function QuizEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${API_BASE_URL}/quiz/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data.questions)) {
          data.questions = [];
        }
        data.questions = data.questions.map((q: any) => ({
          ...q,
          type: q.type === "multiple" ? "multiple-choice" : q.type || "multiple-choice",
          answers: q.options || q.answers || [],
        }));
        setQuiz(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Fehler beim Laden des Quiz.");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setQuiz((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleQuestionChange = (index: number, field: string, value: string) => {
    const updatedQuestions = [...quiz.questions];

    if (field === "type") {
      updatedQuestions[index].type = value;
      if (value === "text") {
        updatedQuestions[index].answers = [];
        updatedQuestions[index].correctTextAnswer = "";
      } else {
        updatedQuestions[index].correctTextAnswer = "";
        updatedQuestions[index].answers = [{ text: "", isCorrect: false }];
      }
    } else {
      updatedQuestions[index][field] = value;
    }

    setQuiz((prev: any) => ({ ...prev, questions: updatedQuestions }));
  };

  const handleAnswerChange = (qIndex: number, aIndex: number, field: string, value: string | boolean) => {
    const updatedQuestions = [...quiz.questions];
    if (!Array.isArray(updatedQuestions[qIndex].answers)) {
      updatedQuestions[qIndex].answers = [];
    }
    updatedQuestions[qIndex].answers[aIndex][field] = value;
    setQuiz((prev: any) => ({ ...prev, questions: updatedQuestions }));
  };

  const handleAddAnswer = (qIndex: number) => {
    const updatedQuestions = [...quiz.questions];
    if (!Array.isArray(updatedQuestions[qIndex].answers)) {
      updatedQuestions[qIndex].answers = [];
    }
    updatedQuestions[qIndex].answers.push({ text: "", isCorrect: false });
    setQuiz((prev: any) => ({ ...prev, questions: updatedQuestions }));
  };

  const handleRemoveAnswer = (qIndex: number, aIndex: number) => {
    const updatedQuestions = [...quiz.questions];
    updatedQuestions[qIndex].answers.splice(aIndex, 1);
    setQuiz((prev: any) => ({ ...prev, questions: updatedQuestions }));
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    for (let i = 0; i < quiz.questions.length; i++) {
      const frage = quiz.questions[i];

      if (frage.type === "multiple-choice") {
        const hatMindestensEineRichtige = frage.answers?.some((a: any) => a.isCorrect);
        if (!hatMindestensEineRichtige) {
          alert(`Frage ${i + 1} (Multiple-Choice) hat keine richtige Antwort.`);
          return;
        }
      } else if (frage.type === "text") {
        if (!frage.correctTextAnswer || !frage.correctTextAnswer.trim()) {
          alert(`Frage ${i + 1} (Textfrage) hat keine richtige Antwort.`);
          return;
        }
      }
    }

    const transformedQuestions = quiz.questions.map((q: any) => {
      if (q.type === "text") {
        return {
          questionText: q.questionText,
          explanation: q.explanation,
          type: "text",
          correctTextAnswer: q.correctTextAnswer,
          answers: [],
        };
      } else {
        return {
          questionText: q.questionText,
          explanation: q.explanation,
          type: "multiple",
          answers: q.answers,
        };
      }
    });

    const res = await fetch(`${API_BASE_URL}/quiz/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: quiz.title,
        description: quiz.description,
        content: quiz.content,
        isPublished: true,
        questions: transformedQuestions,
      }),
    });

    if (res.ok) {
      alert("Quiz erfolgreich gespeichert.");
      navigate(`/quiz/${id}`);
    } else {
      const errorData = await res.json();
      console.error("Fehler:", errorData);
      alert("Fehler beim Speichern des Quiz.");
    }
  };

  if (loading) {
    return <Layout><p>Lädt...</p></Layout>;
  }

  if (error) {
    return <Layout><p style={{ color: "red" }}>{error}</p></Layout>;
  }

  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>← Zurück</button>
      <div className="quiz-create-wrapper">
        <h1>Quiz bearbeiten</h1>
        <form className="quiz-form">
          <input
            className="input-title"
            name="title"
            value={quiz.title}
            onChange={handleChange}
            placeholder="Titel"
          />
          <input
            className="input-description"
            name="description"
            value={quiz.description}
            onChange={handleChange}
            placeholder="Beschreibung"
          />

          <h2>Fragen</h2>
          {quiz.questions.map((q: any, qIndex: number) => (
            <div key={qIndex} className="question-block">
              <div className="question-header">
                <span className="question-number">{qIndex + 1}.</span>
                <div className="question-type-wrapper">
                  <select
                    className="question-type"
                    value={q.type}
                    onChange={(e) => handleQuestionChange(qIndex, "type", e.target.value)}
                  >
                    <option value="multiple-choice">Multiple-Choice</option>
                    <option value="text">Texteingabe</option>
                  </select>
                </div>
              </div>
              <input
                className="question-input"
                value={q.questionText}
                onChange={(e) => handleQuestionChange(qIndex, "questionText", e.target.value)}
                placeholder="Frage"
              />
              <input
                className="explanation-input"
                value={q.explanation || ""}
                onChange={(e) => handleQuestionChange(qIndex, "explanation", e.target.value)}
                placeholder="Erklärung (optional)"
              />

              {q.type === "text" ? (
                <textarea
                  className="text-answer-input"
                  placeholder="Richtige Antwort"
                  value={q.correctTextAnswer || ""}
                  onChange={(e) => handleQuestionChange(qIndex, "correctTextAnswer", e.target.value)}
                />
              ) : (
                <div className="answers-section">
                  <p>Antworten</p>
                  {q.answers?.map((a: any, aIdx: number) => (
                    <div key={aIdx} className="answer-row">
                      <input
                        className="answer-input"
                        placeholder="Antwort"
                        value={a.text}
                        onChange={(e) => handleAnswerChange(qIndex, aIdx, "text", e.target.value)}
                      />
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={a.isCorrect}
                          onChange={(e) => handleAnswerChange(qIndex, aIdx, "isCorrect", e.target.checked)}
                        />
                        Richtige Antwort?
                      </label>
                      <button
                        type="button"
                        onClick={() => handleRemoveAnswer(qIndex, aIdx)}
                        className="button-secondary"
                      >
                        ✖
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => handleAddAnswer(qIndex)}
                  >Weitere Antwort</button>
                </div>
              )}
            </div>
          ))}

          <div className="quiz-action-buttons">
            <button type="button" className="button-submit" onClick={handleSave}>Speichern</button>
            <button type="button" className="draft-button" onClick={() => navigate(-1)}>Abbrechen</button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
