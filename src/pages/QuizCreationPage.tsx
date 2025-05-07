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
  const formData = new FormData();

  formData.append("title", title);
  formData.append("description", description);
  formData.append("content", content);
  if (videoFile) {
    formData.append("video", videoFile);
  }

  try {
    const response = await fetch("api/quiz", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (response.ok) {
      alert("Quiz erfolgreich hochgeladen!");
    } else {
      alert("Fehler beim Hochladen.");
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
          type="title"
          placeholder="Titel"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="description"
          placeholder="Beschreibung"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="content"
          placeholder="Inhalt"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <input type="file" accept="video/*" onChange={handleFileChange} />
        <br />
        <button type="submit">Quiz hochladen</button>
      </form>
    </div>
  );
}
