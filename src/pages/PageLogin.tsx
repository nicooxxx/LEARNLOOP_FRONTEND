/*
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PageLogin.css';

export default function PageLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        navigate('/home');
      } else {
        setError(data.message || 'Login fehlgeschlagen.');
      }
    } catch (err) {
      setError('Serverfehler. Bitte versuche es erneut.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Willkommen bei LearnLoop</h2>
        <p className="login-subtitle">
          Dein smarter Begleiter fürs tägliche Lernen.<br />
          Melde dich jetzt an und starte deine Lernreise – effizient, motiviert und auf dich zugeschnitten!
        </p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="input-wrapper">
            <input
              type="password"
              placeholder="Passwort"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Lädt...' : 'Login'}
          </button>
        </form>

        <p className="login-footer">
          Du hast noch keinen Account?{' '}
          <Link to="/register" className="login-link">Jetzt registrieren</Link>
        </p>
      </div>
    </div>
  );
}
*/

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PageLogin.css';

export default function PageLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        navigate('/home');
      } else {
        setError(data.message || 'Login fehlgeschlagen.');
      }
    } catch (err) {
      setError('Serverfehler. Bitte versuche es erneut.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="outer-wrapper">
      <div className="gradient-box">
        <div className="login-card">
          <h2>Willkommen bei LearnLoop</h2>
          <p className="login-subtitle">
            Dein smarter Begleiter fürs tägliche Lernen.<br />
            Melde dich jetzt an und starte deine Lernreise – effizient, motiviert und auf dich zugeschnitten!
          </p>

          {error && <div className="error-box">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-wrapper">
            <input
              type="text"
              placeholder="Username"
              className="login-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
            />
            </div>
            <div className="input-wrapper">
            <input
              type="password"
              placeholder="Passwort"
              className="login-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
            </div>
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Lädt...' : 'Login'}
            </button>
          </form>

          <p className="login-footer">
            Du hast noch keinen Account?{' '}
            <Link to="/register" className="login-link">Jetzt registrieren</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
