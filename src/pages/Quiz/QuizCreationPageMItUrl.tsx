import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function QuizCreationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const payload = {
      title,
      description,
      content,
      videoUrl,
    };

    if (videoUrl.trim() !== "") {
      payload.videoUrl = videoUrl;
    }

    console.log("Sende Daten:", payload);

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.text();
      console.log("response Json:", data);

      if (response.ok) {
        //alert("Quiz erfolgreich erstellt!");
        console.log("Quiz erfolgreich erstellt!");
      } else {
        console.error("Fehler beim Hochladen:", data);
        alert(`Fehler: ${data|| "Unbekannter Fehler"}`);
      }
    } catch (error) {
      console.error("Fehler beim Upload:", error);
      alert("Serverfehler.");
    }
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Quiz Erstellen</h1>

      <form onSubmit={handleUpload}>
        <input
          type="text"
          placeholder="Titel"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Beschreibung"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Inhalt"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <input
          type="url"
          placeholder="Video-URL"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
        <br />
        <button type="submit">
          <Link to="/quiz-list">Quiz hochladen</Link>
        </button>
      </form>
    </div>
  );
}
