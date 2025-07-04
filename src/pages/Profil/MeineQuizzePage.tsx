/*import { useEffect, useState } from "react";
import "./MeineQuizzePage.css";
import Layout from "../../components/Layout";

interface Quiz {
  id: string;
  title: string;
  questionsCount: number;
  participants: number;
  publishedAt: string;
  iconUrl?: string; // optional: Icon
}

export default function MeineQuizzePage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    // API-Call simulieren
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("/api/quiz/mine", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setQuizzes(data);
        } else {
          console.error("Fehler beim Laden der Quizze");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchQuizzes();
  }, []);

  return (
    <Layout>
      <div className="meine-quizze-page">
        <div className="sidebar-container">
          <div className="sidebar">
            <button>Profil</button>
            <button>Entwürfe</button>
            <button className="active">Meine Quizze</button>
            <button>Meine Kurse</button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        <div className="quizze-content">
          <h1 className="quizze-title">Deine Quizze</h1>
          <div className="quizze-list">
            {quizzes.map((quiz) => (
              <div className="quiz-card" key={quiz.id}>
                <div className="quiz-info">
                  <img
                    src={quiz.iconUrl || "/default-quiz-icon.png"}
                    alt={quiz.title}
                    className="quiz-icon"
                  />
                  <div>
                    <h2>{quiz.title}</h2>
                    <p className="questions-count">{quiz.questionsCount} Fragen</p>
                  </div>
                </div>
                <div className="quiz-meta">
                  <p>
                    <strong>Veröffentlicht am:</strong>{" "}
                    <span>{quiz.publishedAt}</span>
                  </p>
                  <p>
                    <strong>Teilnehmer:</strong> <span>{quiz.participants}</span>
                  </p>
                </div>
                <button className="quiz-button">Zum Quiz</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}*/

import { useEffect, useState } from "react";
import "./MeineQuizzePage.css";
import Layout from "../../components/Layout";

interface Quiz {
  id: string;
  title: string;
  description: string;
  questionsCount: number;
  isPublished: boolean;
  createdAt: string;
}

export default function MeineQuizzePage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("/api/quiz/mine", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setQuizzes(data);
        } else {
          console.error("Fehler beim Laden der Quizze");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchQuizzes();
  }, []);

  return (
    <Layout>
      <div className="meine-quizze-page">
        <div className="sidebar-container">
          <div className="sidebar">
            <button onClick={() => (window.location.href = "/profile")}>
              Profil
            </button>
            <button className="active">Meine Quizze</button>
            <button onClick={() => (window.location.href = "/profile/courses")}>
              Meine Kurse
            </button>
            <button onClick={() => (window.location.href = "/profile/entwuerfe")}>
              Entwürfe
            </button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        <div className="quizze-content">
          <h1 className="quizze-title">Deine Quizze</h1>
          <div className="quizze-list">
            {quizzes.length === 0 ? (
              <p className="no-quiz-msg">Du hast noch keine Quizze erstellt.</p>
            ) : (
              quizzes.map((quiz) => (
                <div className="quiz-card" key={quiz.id}>
                  <div className="quiz-info">
                    <h2>{quiz.title}</h2>
                    <p>{quiz.description}</p>
                    <p className="questions-count">
                      {quiz.questionsCount} Fragen
                    </p>
                    <p>
                      Veröffentlicht am:{" "}
                      {new Date(quiz.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    className="quiz-button"
                    onClick={() => (window.location.href = `/quiz/${quiz.id}`)}
                  >
                    Zum Quiz
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
