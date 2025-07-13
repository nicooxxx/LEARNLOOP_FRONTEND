import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./PageProfil.css";
import { API_BASE_URL } from "../apiBaseUrl";

export default function PageProfil() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    };
    fetchUser();
  }, []);

  if (!user)
    return (
      <Layout>
        <p className="loading-text">Lädt Profil...</p>
      </Layout>
    );

  return (
    <Layout>
      <div className="profile-wrapper">
        <aside className="profile-sidebar">
          <ul>
            <li className="active">Profil</li>
            <li>Verlauf</li>
            <li>Meine Quizze</li>
            <li>Meine Kurse</li>
            <li>Entwürfe</li>
            <li>Nachrichten</li>
            <li>Einstellungen</li>
          </ul>
        </aside>

        <section className="profile-main">
          <div className="profile-box">
            <div className="profile-picture">
              <img
                src={user.profileImage || "/default-avatar.png"}
                alt="Profil"
              />
            </div>
            <div className="vertical-divider"></div>
            <div className="profile-info">
              <p className="username"><strong>{user.username}</strong></p>
              <p>Level: {user.level}</p>
              <p>Kommentare: {user.commentCount}</p>
              <p>Coins: {user.coins}</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
