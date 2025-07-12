import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDarkMode } from '../components/DarkModeContext';
import { useTranslation } from 'react-i18next';
import './PageRegister.css';
import './PageLogin.css';
import { API_BASE_URL } from '../apiBaseUrl';

export default function PageRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode } = useDarkMode();
  const { t } = useTranslation('register');

  // Prüfe, ob der User von der Verifizierungs-URL kommt
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('verified') === 'true') {
      setSuccessMessage('Dein Account wurde bestätigt. Du kannst dich jetzt einloggen.');
    }

    setName('');
    setEmail('');
    setPassword('');
  }, [location.search]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError(t('errorFields'));
      return;
    }

    setError('');
    setSuccessMessage('');
    try {
      const res = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        // Erfolg: Zeige Hinweis und leite zur Login-Seite
        setSuccessMessage('Registriert! Bitte bestätige deine E-Mail.');
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        setError(data.error || t('errorRegister'));
      }
    } catch {
      setError(t('errorServer'));
    }
  };

  return (
    <div className={`outer-wrapper ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="gradient-box">
        <div className="register-card">
          <h1>{t('title')}</h1>
          <p className="subtitle">{t('subtitle')}</p>

          {successMessage && <div className="success-message">{successMessage}</div>}
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleRegister} className="register-form">
            <div className="input-wrapper">
              <input
                type="text"
                placeholder={t('name')}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="new-name"
              />
            </div>
            <div className="input-wrapper">
              <input
                type="email"
                placeholder={t('email')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="new-email"
              />
            </div>
            <div className="input-wrapper">
              <input
                type="password"
                placeholder={t('password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>
            <button type="submit" className="register-button">
              {t('submit')}
            </button>
          </form>

          <p className="login-text">
            {t('alreadyAccount')}{' '}
            <Link to="/login" className="login-link">{t('loginLink')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
