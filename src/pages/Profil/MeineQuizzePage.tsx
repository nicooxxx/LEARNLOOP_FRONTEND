import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./MeineQuizzePage.css";
import { API_BASE_URL } from "../../apiBaseUrl";

interface Quiz {
  _id: string;
  title: string;
  questions: { questionText: string }[];
  createdAt: string;
  participants?: number;
  isPublished?: boolean;
}

export default function MeineQuizzePage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch(`${API_BASE_URL}/quiz/all`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          const userId = JSON.parse(atob(token.split(".")[1])).userId;

          // Nur eigene UND veröffentlichte Quizze filtern
          const publishedQuizzes = data.filter(
            (quiz: any) =>
              quiz.author === userId && quiz.isPublished === true
          );

          setQuizzes(publishedQuizzes);
        } else {
          console.error("Fehler beim Laden der Quizze");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchQuizzes();
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return isNaN(date.getTime())
      ? "Unbekannt"
      : date.toLocaleDateString("de-DE", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
  };

  return (
    <Layout>
      <div className="profile-page">
        {/* Sidebar */}
        <div className="sidebar-container">
          <div className="sidebar">
            <button onClick={() => navigate("/profile")}>Profil</button>
            <button onClick={() => navigate("/profile/drafts")}>Entwürfe</button>
            <button className="active">Meine Quizze</button>
            <button onClick={() => navigate("/profile/courses")}>Meine Kurse</button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        {/* Content */}
        <div className="profile-content">
          {/* 🆕 Äußere Box mit Gradient-Rahmen */}
          <div className="profile-card quiz-scrollable-card quiz-card-outer-border">
            <h1 className="profile-title">Deine Quizze</h1>

            <div className="quiz-list">
              {quizzes.length === 0 ? (
                <p>Du hast noch keine veröffentlichten Quizze erstellt.</p>
              ) : (
                quizzes.map((quiz) => (
                  <div key={quiz._id} className="quiz-item-row">
                    {/* Left: Quiz Card */}
                    <div className="quiz-card-with-border">
                      <div className="quiz-card-inner">
                        <h3 className="quiz-title">{quiz.title}</h3>
                        <p className="quiz-questions">
                          {quiz.questions.length}{" "}
                          {quiz.questions.length === 1 ? "Frage" : "Fragen"}
                        </p>
                      </div>
                    </div>

                    {/* Middle: Meta Infos */}
                    <div className="quiz-description">
                      <p>
                        <strong>Veröffentlicht am:</strong>{" "}
                        {formatDate(quiz.createdAt)}
                      </p>
                      <p>
                        <strong>Teilnehmer:</strong>{" "}
                        {quiz.participants ?? "0"}
                      </p>
                    </div>

                    {/* Right: Button */}
                    <div className="quiz-action">
                      <button
                        onClick={() => navigate(`/quiz/${quiz._id}`)}
                        className="quiz-btn"
                      >
                        Zum Quiz
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}