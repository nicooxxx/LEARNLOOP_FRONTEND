// QuizOverviewPage.tsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizOverviewPage.css";

export default function QuizOverviewPage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [minQuestions, setMinQuestions] = useState(0);
  const [onlyOwn, setOnlyOwn] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");

      try {
        const res = await fetch("/api/quiz/all", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          throw new Error("Quizdaten konnten nicht geladen werden.");
        }

        const data = await res.json();
        setQuizzes(data);

        // Nutzer-ID aus Token holen (falls JWT mit userId)
        const payload = token?.split(".")[1];
        if (payload) {
          const decoded = JSON.parse(atob(payload));
          setUserId(decoded.id);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchQuizzes();
  }, []);

  const filteredQuizzes = quizzes.filter((q) => {
    const titleMatch = q.title.toLowerCase().includes(search.toLowerCase());
    const questionMatch = q.questions?.length >= minQuestions;
    const ownMatch = !onlyOwn || (userId && q.authorId === userId);
    return titleMatch && questionMatch && ownMatch;
  });

  return (
    <Layout>
      <div className="quiz-overview-wrapper">
        <div className="quiz-search-wrapper">
          <svg
            className="quiz-search-icon-img"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="quiz-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Suche"
            placeholder="Suche nach Quizze..."
          />

          <button
            className="quiz-filter-button"
            onClick={() => setShowFilter(!showFilter)}
          >
    <svg
      className="filter-icon"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="21" y2="21" />
      <line x1="4" x2="20" y1="14" y2="14" />
      <line x1="4" x2="20" y1="7" y2="7" />
      <line x1="10" x2="10" y1="17" y2="21" />
      <line x1="14" x2="14" y1="10" y2="14" />
      <line x1="8" x2="8" y1="3" y2="7" />
    </svg>
  </button>
</div>

        {showFilter && (
          <div className="quiz-filter-dropdown">
            <label>
              Min. Fragen:
              <input
                type="number"
                min={0}
                value={minQuestions}
                onChange={(e) => setMinQuestions(Number(e.target.value))}
              />
            </label>
            <label>
              <input
                type="checkbox"
                checked={onlyOwn}
                onChange={(e) => setOnlyOwn(e.target.checked)}
              />
              Nur eigene Quizzes
            </label>
          </div>
        )}

        <div className="create-quiz-box-wrapper">
          <Link to="/quiz-erstellen" className="create-quiz-box">
            <div className="plus-icon">＋</div>
            <div className="create-text">Eigenes Quiz erstellen !</div>
          </Link>
        </div>

        <div className="quiz-grid">
          {filteredQuizzes.map((quiz) => (
            <div key={quiz._id} className="quiz-tile-wrapper">
              <Link to={`/quiz/${quiz._id}`} className="quiz-tile">
                <div className="quiz-title">{quiz.title}</div>
                <div className="quiz-questions">
                  {quiz.questions?.length || 0} Fragen
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
