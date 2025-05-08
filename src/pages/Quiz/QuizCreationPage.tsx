import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function QuizCreationPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setVideoFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    console.log("Token in Frontend:", token); // Logge das Token
    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("content", content);
    if (videoFile) {
      formData.append("video", videoFile);
    }

	// Logge die FormData, um zu sehen, was gesendet wird
	for (let pair of formData.entries()) {
		console.log(pair[0] + ": " + pair[1]);
	  }

    try {
      const response = await fetch("http://localhost:5000/api/quiz", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        alert("Quiz erfolgreich hochgeladen!");
      } else {
        const errorData = await response.json();
        console.error("Fehler beim Hochladen:", errorData.error);
        alert(`Fehler: ${errorData.error || "Unbekannter Fehler"}`);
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
        <input type="file" accept="video/*" onChange={handleFileChange} />
        <br />
        <button type="submit">
          <Link to="/quiz-creator-mit-url">Quiz hochladen</Link>
        </button>
      </form>
    </div>
  );
}
