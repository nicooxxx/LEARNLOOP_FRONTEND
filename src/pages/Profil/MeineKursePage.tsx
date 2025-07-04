import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./MeineKursePage.css";

interface Course {
  _id: string;
  title: string;
  description?: string;
  isPublished: boolean;
  createdAt: string;
  participants?: number; // optional falls Teilnehmer gezählt werden
}

export default function MeineKursePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("/api/course/all", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          // Optional: Filter nur eigene Kurse, falls API nicht filtert
          setCourses(data.filter((course: any) => course.author === JSON.parse(atob(token.split('.')[1])).userId));
        } else {
          console.error("Fehler beim Laden der Kurse");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchCourses();
  }, []);

  return (
    <Layout>
      <div className="profile-page">
        <div className="sidebar-container">
          <div className="sidebar">
            <button onClick={() => navigate("/profile")}>Profil</button>
            <button onClick={() => navigate("/profile/quizzes")}>Meine Quizze</button>
            <button
              className="active"
              onClick={() => navigate("/profile/courses")}
            >
              Meine Kurse
            </button>
            <button onClick={() => navigate("/profile/drafts")}>Entwürfe</button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        <div className="profile-content">
          <div className="profile-card">
            <h1 className="profile-title">Deine Kurse</h1>
            {courses.length === 0 ? (
              <p>Du hast noch keine Kurse erstellt.</p>
            ) : (
              <div className="course-list">
                {courses.map((course) => (
                  <div key={course._id} className="course-item">
                    <div className="course-info">
                      <h3>{course.title}</h3>
                      <p>
                        <strong>Veröffentlicht am:</strong>{" "}
                        {new Date(course.createdAt).toLocaleDateString()}
                      </p>
                      <p>
                        <strong>Teilnehmer:</strong>{" "}
                        {course.participants ?? "0"}
                      </p>
                    </div>
                    <button
                      className="course-btn"
                      onClick={() => navigate(`/courses/${course._id}`)}
                    >
                      Zum Kurs
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
