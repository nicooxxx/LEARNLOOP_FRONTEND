/*import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProfilePage.css";
import Layout from "../../components/Layout";

interface User {
  name: string;
  xp: number;
  badges: string[];
  loginStreak: number;
  profileImage?: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("/api/user/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          console.error("Fehler beim Laden der Nutzerdaten");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchUserData();
  }, []);

  if (!user) return <div>Lade Profil...</div>;

  return (
    <Layout>
      <div className="profile-page">
        <div className="sidebar-container">
          <div className="sidebar">
            <button
              className="active"
              onClick={() => navigate("/profile")}
            >
              Profil
            </button>
            <button
              onClick={() => navigate("/profile/drafts")}
            >
              Entwürfe
            </button>
            <button
              onClick={() => navigate("/profile/quizzes")}
            >
              Meine Quizze
            </button>
            <button
              onClick={() => navigate("/profile/courses")}
            >
              Meine Kurse
            </button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        <div className="profile-content">
          <div className="profile-card">
            <h1 className="profile-title">Dein Profil</h1>

            <div className="profile-info-section">
              <img
                src={user.profileImage || "/default-avatar.png"}
                alt="Profil"
                className="profile-img"
              />

              <div className="vertical-line" />

              <div className="profile-details">
                <p className="profile-username">{user.name}</p>
                <p><strong>Level:</strong> {user.xp}</p>
              </div>
            </div>

            <div className="badges-box-inside">
              <h3>Deine freigeschalteten Badges:</h3>
              <div className="badge-list">
                {user.badges.map((badge, index) => {
                  const isQuiz = badge.includes("quiz");
                  return (
                    <span
                      key={index}
                      className={`badge ${isQuiz ? "quiz" : "kurs"}`}
                    >
                      {badge}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
*/
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProfilePage.css";
import Layout from "../../components/Layout";

interface User {
  name: string;
  xp: number;
  badges: string[];
  loginStreak: number;
  profileImage?: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("/api/user/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          console.error("Fehler beim Laden der Nutzerdaten");
        }
      } catch (error) {
        console.error("Netzwerkfehler:", error);
      }
    };

    fetchUserData();
  }, []);

  if (!user) return <div>Lade Profil...</div>;

  return (
    <Layout>
      <div className="profile-page">
        {/* Sidebar nur auf Desktop anzeigen */}
        <div className="sidebar-container desktop-only">
          <div className="sidebar">
            <button
              className="active"
              onClick={() => navigate("/profile")}
            >
              Profil
            </button>
            <button
              onClick={() => navigate("/profile/drafts")}
            >
              Entwürfe
            </button>
            <button
              onClick={() => navigate("/profile/quizzes")}
            >
              Meine Quizze
            </button>
            <button
              onClick={() => navigate("/profile/courses")}
            >
              Meine Kurse
            </button>
          </div>
          <div className="sidebar-border"></div>
        </div>

        <div className="profile-content">
          <div className="profile-card">
            <h1 className="profile-title">Dein Profil</h1>

            <div className="profile-info-section">
              <img
                src={user.profileImage || "/default-avatar.png"}
                alt="Profil"
                className="profile-img"
              />

              <div className="vertical-line" />

              <div className="profile-details">
                <p className="profile-username">{user.name}</p>
                <p><strong>Level:</strong> {user.xp}</p>
              </div>
            </div>

            <div className="badges-box-inside">
              <h3>Deine freigeschalteten Badges:</h3>
              <div className="badge-list">
                {user.badges.map((badge, index) => {
                  const isQuiz = badge.includes("quiz");
                  return (
                    <span
                      key={index}
                      className={`badge ${isQuiz ? "quiz" : "kurs"}`}
                    >
                      {badge}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

