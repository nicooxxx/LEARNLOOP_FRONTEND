
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/Layout";
import "./QuizPageRedesign.css";

export default function QuizOverviewPage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [search, setSearch] = useState("");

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
      } catch (err) {
        console.error(err);
      }
    };

    fetchQuizzes();
  }, []);

  const filteredQuizzes = quizzes.filter((q) =>
    q.title.toLowerCase().includes(search.toLowerCase())
  );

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
        </div>

        <div className="quiz-grid">
            {filteredQuizzes.map((quiz) => (
                <Link key={quiz._id} to={`/quiz/${quiz._id}`} className="quiz-tile">
                    <div className="quiz-icon">📘</div>
                    <div className="quiz-title">{quiz.title}</div>
                    <div className="quiz-description">
                        {quiz.description?.slice(0, 60) || "Kein Beschreibungstext"}
                    </div>
                </Link>
            ))}
        </div>
      </div>
    </Layout>
  );
}
