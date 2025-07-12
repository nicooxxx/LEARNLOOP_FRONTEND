import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./DraftsPage.css";
import { API_BASE_URL } from "../../apiBaseUrl";

interface QuizDraft {
  _id: string;
  title: string;
  description?: string;
  questions: { questionText: string }[];
  createdAt: string;
}

interface CourseDraft {
  _id: string;
  title: string;
  description?: string;
  createdAt: string;
}

export default function DraftsPage() {
  const navigate = useNavigate();
  const [quizDrafts, setQuizDrafts] = useState<QuizDraft[]>([]);
  const [courseDrafts, setCourseDrafts] = useState<CourseDraft[]>([]);
  const [activeTab, setActiveTab] = useState<"quizzes" | "courses">("quizzes");

  useEffect(() => {
    const fetchDrafts = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const quizRes = await fetch(`${API_BASE_URL}/quiz/drafts`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (quizRes.ok) {
          const quizzes = await quizRes.json();
          setQuizDrafts(quizzes);
        }

        const courseRes = await fetch(`${API_BASE_URL}/course/drafts`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (courseRes.ok) {
          const courses = await courseRes.json();
          setCourseDrafts(courses);
        }
      } catch (error) {
        console.error("Fehler beim Laden der Entwürfe:", error);
      }
    };

    fetchDrafts();
  }, []);

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <Layout>
      <div className="profile-page">
        {/* Sidebar */}
        <div className="sidebar-container">
          <div className="sidebar">
            <button onClick={() => handleNavigation("/profile")}>Profil</button>
            <button className="active">Entwürfe</button>
            <button onClick={() => handleNavigation("/profile/quizzes")}>
              Meine Quizze
            </button>
            <button onClick={() => handleNavigation("/profile/courses")}>
              Meine Kurse
            </button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        {/* Main Content */}
        <div className="profile-content">
          <div className="profile-card scrollable-card">
            <h1 className="profile-title">Deine Entwürfe</h1>

            {/* Tabs */}
            <div className="drafts-tabs">
              <button
                className={
                  activeTab === "quizzes"
                    ? "active-tab quiz-tab"
                    : "quiz-tab"
                }
                onClick={() => setActiveTab("quizzes")}
              >
                Quizzes
              </button>
              <button
                className={
                  activeTab === "courses"
                    ? "active-tab course-tab"
                    : "course-tab"
                }
                onClick={() => setActiveTab("courses")}
              >
                Kurse
              </button>
            </div>

            {/* Draft List */}
            <div className="draft-list">
              {activeTab === "quizzes" && quizDrafts.length > 0 ? (
                quizDrafts.map((quiz) => (
                  <div key={quiz._id} className="draft-item-row">
                    {/* Left: Quiz Card */}
                    <div className="quiz-draft-card-with-border">
                      <div className="quiz-draft-card-inner">
                        <h3>{quiz.title}</h3>
                        <p>{quiz.questions.length} Fragen</p>
                      </div>
                    </div>

                    {/* Middle: Description */}
                    <div className="draft-description">
                      <p>{quiz.description || "Keine Beschreibung vorhanden."}</p>
                    </div>

                    {/* Right: Button */}
                    <div className="draft-action">
                      <button
                        onClick={() => navigate(`/quiz/${quiz._id}/edit`)}
                        className="draft-btn quiz-btn"
                      >
                        Zum Quiz
                      </button>
                    </div>
                  </div>
                ))
              ) : activeTab === "courses" && courseDrafts.length > 0 ? (
                courseDrafts.map((course) => (
                  <div key={course._id} className="draft-item-row">
                    {/* Left: Course Card */}
                    <div className="course-draft-card-with-border">
                      <div className="course-draft-card-inner">
                        <h3>{course.title}</h3>
                      </div>
                    </div>

                    {/* Middle: Description */}
                    <div className="draft-description">
                      <p>{course.description || "Keine Beschreibung vorhanden."}</p>
                    </div>

                    {/* Right: Button */}
                    <div className="draft-action-course">
                      <button
                        onClick={() => navigate(`/kurs/edit/${course._id}`)}
                        className="draft-btn course-btn"
                      >
                        Zum Kurs
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p>Keine Entwürfe gefunden.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
