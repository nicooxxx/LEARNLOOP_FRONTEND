/*import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./MeineKursePage.css";

interface Course {
  _id: string;
  title: string;
  image?: string; // Bild des Kurses
  createdAt: string;
  participants?: number;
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
          setCourses(
            data.filter(
              (course: any) =>
                course.author === JSON.parse(atob(token.split(".")[1])).userId
            )
          );
        } else {
          console.error("Fehler beim Laden der Kurse");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchCourses();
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

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <Layout>
      <div className="profile-page">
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

        <div
          style={{
            flex: 1,
            padding: "2rem",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div className="profile-card">
            <h1 className="profile-title">Deine Kurse</h1>
            {courses.length === 0 ? (
              <p>Du hast noch keine Kurse erstellt.</p>
            ) : (
              <div className="course-list">
                {courses.map((course) => (
                  <div key={course._id} className="course-card">
                    <div className="course-cover-card">
                    <div className="course-cover-inner">
                      <img
                        src={course.image || "/default-course-cover.png"}
                        alt={course.title}
                        className="course-cover-image"
                      />
                    </div>
                    </div>

                    <div className="course-meta">
                      <p>
                        <strong>Veröffentlicht am:</strong>{" "}
                        {formatDate(course.createdAt)}
                      </p>
                      <p>
                        <strong>Teilnehmer:</strong>{" "}
                        {course.participants ?? "0"}
                      </p>
                    </div>

                    <div className="course-actions">
                      <button
                        className="course-btn"
                        onClick={() => navigate(`/courses/${course._id}`)}
                      >
                        Zum Kurs
                      </button>
                    </div>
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
*/

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./MeineKursePage.css";

interface Course {
  _id: string;
  title: string;
  image?: string; // Bild des Kurses
  createdAt: string;
  participants?: number;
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
          setCourses(
            data.filter(
              (course: any) =>
                course.author === JSON.parse(atob(token.split(".")[1])).userId
            )
          );
        } else {
          console.error("Fehler beim Laden der Kurse");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchCourses();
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
            <button onClick={() => navigate("/profile/drafts")}>
              Entwürfe
            </button>
            <button onClick={() => navigate("/profile/quizzes")}>
              Meine Quizze
            </button>
            <button className="active">Meine Kurse</button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        {/* Content */}
        <div className="profile-content">
          <div className="profile-card scrollable-card">
            <h1 className="profile-title">Deine Kurse</h1>

            <div className="course-list">
              {courses.length === 0 ? (
                <p>Du hast noch keine Kurse erstellt.</p>
              ) : (
                courses.map((course) => (
                  <div key={course._id} className="course-item-row">
                    {/* Left: Course Cover */}
                    <div className="course-card-with-border">
                      <div className="course-card-inner">
                        <img
                          src={course.image || "/default-course-cover.png"}
                          alt="" /* Alt leer lassen, damit kein Text im Bild erscheint */
                          className="course-cover-image"
                        />
                        <h3 className="course-title">{course.title}</h3>
                      </div>
                    </div>

                    {/* Middle: Meta Infos */}
                    <div className="course-description">
                      <p>
                        <strong>Veröffentlicht am:</strong>{" "}
                        {formatDate(course.createdAt)}
                      </p>
                      <p>
                        <strong>Teilnehmer:</strong>{" "}
                        {course.participants ?? "0"}
                      </p>
                    </div>

                    {/* Right: Button */}
                    <div className="course-action">
                      <button
                        onClick={() => navigate(`/courses/${course._id}`)}
                        className="course-btn"
                      >
                        Zum Kurs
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
