/*
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PageRegister.css';

export default function PageRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Bitte fülle alle Felder aus.');
      return;
    }
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) navigate('/login');
      else setError(data.message || 'Fehler');
    } catch {
      setError('Serverfehler');
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Registrier dich bei LearnLoop</h1>
        <p className="subtitle">Erstelle deinen Account und lege direkt los</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleRegister} className="register-form">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="input-wrapper">
            <input
              type="email"
              placeholder="E-Mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="input-wrapper">
            <input
              type="password"
              placeholder="Passwort"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>
          <button type="submit" className="register-button">
            Registrieren
          </button>
        </form>

        <p className="login-text">
          Du hast schon einen Account?{' '}
          <Link to="/login" className="login-link">Zum Login</Link>
        </p>
      </div>
    </div>
  );
}
*/

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PageRegister.css';
import './PageLogin.css'

export default function PageRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Bitte fülle alle Felder aus.');
      return;
    }

    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        navigate('/login');
      } else {
        setError(data.message || 'Fehler');
      }
    } catch {
      setError('Serverfehler');
    }
  };

  return (
    <div className="outer-wrapper">
      <div className="gradient-box">
        <div className="register-card">
          <h1>Registrier dich bei LearnLoop</h1>
          <p className="subtitle">Erstelle deinen Account und lege direkt los</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleRegister} className="register-form">
            <div className="input-wrapper">
            <input
              type="text"
              placeholder="Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
            />
            </div>
            <div className="input-wrapper">
            <input
              type="email"
              placeholder="E-Mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
            </div>
            <div className="input-wrapper">
            <input
              type="password"
              placeholder="Passwort"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
            </div>
            <button type="submit" className="register-button">
              Registrieren
            </button>
          </form>

          <p className="login-text">
            Du hast schon einen Account? <Link to="/login" className="login-link">Zum Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
