
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../pages/Quiz/QuizPageRedesign.css"; 
import "./KursListPage.css";

export default function KursListPage() {
  const [kurse, setKurse] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchQuizzes = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("/api/course/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data = await res.json();
        setKurse(data);
      } catch (err) {
        console.error("Fehler beim Laden der Quizze:", err);
        setError("Kurse konnten nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []); // leerer Array → wird nur einmal beim Mount ausgeführt

  if (loading){
    return <p style={{ textAlign: "center" }}>Lädt…</p>;
  }
  if (error){
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  }

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Alle Kurse</h1>

      {kurse.length === 0 ? (
        <p style={{ textAlign: "center" }}>Keine Quizze gefunden.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {kurse.map((kurs) => (
            <li key={kurs._id}>
              <h2>
                <Link to={`/kurs/${kurs._id}`}>
                  {kurs.title}
                </Link>
              </h2>
              <p>{kurs.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
