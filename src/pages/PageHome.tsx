import React from "react";
import "./PageHome.css";
import { useTranslation } from "react-i18next";

export default function PageHome() {
  const { t } = useTranslation("home");

  const trending = [
    "Mittelalter",
    "Epochen der Musikgeschichte",
    "Textanalyse und -interpretation",
    "Geometrie",
    "Optik (Licht, Linsen)",
    "Bruchrechnung",
    "Photosynthese",
  ];

  const uploads = [
    "Prozentrechnung",
    "Rechtschreibung und Grammatik",
    "Evolution",
    "Periodensystem",
    "Atom- und Kernphysik",
  ];

  const legends = Array.from({ length: 10 }, (_, i) => ({
    name: `Player #${(i + 1).toString().padStart(5, "0")}`,
    xp: 10000 - i * 500,
  }));

  return (
    <div className="home-wrapper">
      <div className="search-bar">
        <svg className="search-icon" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" stroke="white" strokeWidth="2" fill="none" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="white" strokeWidth="2" />
        </svg>
        <input type="text" placeholder="Suche nach Quizze..." />
      </div>

      <h1 className="welcome-title">Willkommen zurück</h1>
      <h2 className="welcome-subtitle">Spieler #000001</h2>

      
      <section>
        <h3 className="section-title">Im Trend</h3>
        <div className="scroll-container">
          <div className="tile-row">
          <button className="scroll-btn left">&#9664;</button>
          <div className="card-row">
            {trending.map((t, i) => (
              <div className="gradient-card" key={i}>
                {t}
              </div>
            ))}
            </div>
          </div>
          <button className="scroll-btn right">&#9654;</button>
        </div>
      </section>

      
      <section>
        <h3 className="section-title">Neuste Uploads:</h3>
        <div className="scroll-container">
          <div className="tile-row">
          <button className="scroll-btn left">&#9664;</button>
          <div className="card-row">
            {uploads.map((u, i) => (
              <div className="gradient-card" key={i}>
                {u}
              </div>
            ))}
            </div>
          </div>
          <button className="scroll-btn right">&#9654;</button>
        </div>
      </section>

      
      <section>
        <h3 className="section-title">Die Besten der Besten</h3>
        <div className="xp-legend-wrapper">
          <div className="xp-legend-title">XP-Legenden der Woche</div>
          <div className="xp-legend-inner">
            {legends.map((p, i) => (
              <div className="xp-entry" key={i}>
                <span className="xp-name">👤 {p.name}</span>
                <span className="xp-value">{p.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
/*
import React, { useEffect, useState } from "react";
import "./PageHome.css";
import { useTranslation } from "react-i18next";

export default function PageHome() {
  const { t } = useTranslation("home");
  const [trending, setTrending] = useState<string[]>([]);
  const [uploads, setUploads] = useState<string[]>([]);
  const [legends, setLegends] = useState<{ name: string; xp: number }[]>([]);
  const [userName, setUserName] = useState<string>("");

  useEffect(() => {
    const fetchHomeData = async () => {
      const token = localStorage.getItem("token");

      try {
        const res = await fetch("/api/home", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setTrending(data.trending || []);
          setUploads(data.uploads || []);
          setLegends(data.legends || []);
          setUserName(data.user?.name || "Spieler");
        }
      } catch (err) {
        console.error("Fehler beim Laden der Startseite:", err);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="home-wrapper">
      <div className="search-bar">
        <svg className="search-icon" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" stroke="white" strokeWidth="2" fill="none" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="white" strokeWidth="2" />
        </svg>
        <input type="text" placeholder="Suche nach Quizze..." />
      </div>

      <h1 className="welcome-title">Willkommen zurück</h1>
      <h2 className="welcome-subtitle">{userName}</h2>

      <section>
        <h3 className="section-title">Im Trend</h3>
        <div className="scroll-container">
          <div className="tile-row">
            <button className="scroll-btn left">&#9664;</button>
            <div className="card-row">
              {trending.map((t, i) => (
                <div className="gradient-card" key={i}>{t}</div>
              ))}
            </div>
          </div>
          <button className="scroll-btn right">&#9654;</button>
        </div>
      </section>

      <section>
        <h3 className="section-title">Neuste Uploads:</h3>
        <div className="scroll-container">
          <div className="tile-row">
            <button className="scroll-btn left">&#9664;</button>
            <div className="card-row">
              {uploads.map((u, i) => (
                <div className="gradient-card" key={i}>{u}</div>
              ))}
            </div>
          </div>
          <button className="scroll-btn right">&#9654;</button>
        </div>
      </section>

      <section>
        <h3 className="section-title">Die Besten der Besten</h3>
        <div className="xp-legend-wrapper">
          <div className="xp-legend-title">XP-Legenden der Woche</div>
          <div className="xp-legend-inner">
            {legends.map((p, i) => (
              <div className="xp-entry" key={i}>
                <span className="xp-name">👤 {p.name}</span>
                <span className="xp-value">{p.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}*/
