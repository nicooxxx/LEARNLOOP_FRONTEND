import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function PageRegister() {
  const [name, setname] = useState("");
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setError("Bitte fülle alle Felder aus!");
      return;
    }

    setError('');

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        navigate('/login');
      } else {
        setError(data.message || 'Registrierung fehlgeschlagen');
      }
    } catch (err) {
      setError('Serverfehler. Bitte versuch es später.');
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f0f0f0",
      }}
    >
      <Link
        to="/login"
        style={{
          position: "absolute",
          top: "1rem",
          left: "1rem",
          backgroundColor: "#fff",
          padding: "0.5rem 1rem",
          borderRadius: "6px",
          textDecoration: "none",
          color: "#0f0f0f",
          fontWeight: "bold",
        }}
      >
        ← Zurück
      </Link>

      <div
        style={{
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "350px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#000000" }}>Registrieren bei LearnLoop</h2>
        <p style={{ color: "#000000", marginBottom: "1.5rem" }}>
          Erstelle deinen Account und leg direkt los mit deiner Lernreise!
        </p>

        {error && (
          <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
        )}

        <form
          onSubmit={handleRegister}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="name"
            value={name}
            onChange={(e) => setname(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
          />
          <input
            type="email"
            placeholder="E-Mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
          />
          <input
            type="password"
            placeholder="Passwort"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
          />
          <button
            type="submit"
            style={{ padding: "0.5rem 1rem", width: "40%" }}
          >
            Registrieren
          </button>
        </form>

        <div style={{ marginTop: "3rem", fontSize: "0.9rem", color: "#333" }}>
          Du hast schon einen Account?{" "}
          <Link
            to="/login"
            style={{ color: "#007bff", textDecoration: "none" }}
          >
            Zum Login
          </Link>
        </div>
      </div>
    </div>
  );
}
