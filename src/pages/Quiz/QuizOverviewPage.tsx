import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { Link } from "react-router-dom";
import "./QuizOverviewPage.css";
import MediaRenderer from "../../components/MediaRenderer";
import { API_BASE_URL } from "../../apiBaseUrl";

export default function QuizOverviewPage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [minQuestions, setMinQuestions] = useState(0);
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/quiz/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      setQuizzes(data);
    };
    fetchQuizzes();
  }, []);

  const filteredQuizzes = quizzes.filter((q) =>
    q.title.toLowerCase().includes(search.toLowerCase()) &&
    q.questions.length >= minQuestions &&
    (q.rating || 0) >= minRating
  );

  return (
    <Layout>
      <div className="quiz-overview-wrapper">
        <div className="quiz-search-wrapper">
          <svg className="quiz-search-icon-img" viewBox="0 0 24 24" stroke="white" fill="none" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="quiz-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Quiz suchen"
          />
          <svg
            className="filter-icon"
            viewBox="0 0 24 24"
            stroke="white"
            fill="none"
            strokeWidth="2"
            onClick={() => setShowFilter(!showFilter)}
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
            <circle cx="14" cy="6" r="1.5" fill="none" stroke="white" />
            <circle cx="8" cy="12" r="1.5" fill="none" stroke="white" />
            <circle cx="17" cy="18" r="1.5" fill="none" stroke="white" />
          </svg>
        </div>

        {showFilter && (
          <div className="filter-box">
            <label>
              Anzahl der Fragen: {minQuestions}
              <input
                type="range"
                min={0}
                max={50}
                value={minQuestions}
                onChange={(e) => setMinQuestions(Number(e.target.value))}
              />
            </label>
            <label>
              Bewertung: {minRating}★
              <input
                type="range"
                min={0}
                max={5}
                step={0.5}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
              />
            </label>
          </div>
        )}

        <div className="create-quiz-box-wrapper">
          <Link to="/quiz-erstellen" className="create-quiz-box">
            <div className="plus-icon">＋</div>
            <div className="create-text">Eigenes Quiz erstellen!</div>
          </Link>
        </div>

        <div className="quiz-grid">
          {filteredQuizzes.map((quiz) => (
            <div key={quiz._id} className="quiz-tile-wrapper">
              <Link to={`/quiz/${quiz._id}`} className="quiz-tile">
                <MediaRenderer
                  coverImage={quiz.coverImage}
                  coverFilename={quiz.coverFilename}
                  media={quiz.media}
                  imageClassName="quiz-cover-image"
                  imageStyle={{ maxWidth: 200, borderRadius: 4 }}
                  videoClassName="quiz-preview-video"
                />
                <div className="quiz-title">{quiz.title}</div>
                <div className="quiz-questions">{quiz.questions.length} Fragen</div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
