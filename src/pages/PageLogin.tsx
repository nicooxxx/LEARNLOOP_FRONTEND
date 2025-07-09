
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDarkMode } from '../components/DarkModeContext';
import { useTranslation } from 'react-i18next';
import './PageLogin.css';
import { API_BASE_URL } from '../apiBaseUrl';

export default function PageLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { darkMode } = useDarkMode();
  const { t } = useTranslation('login');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        navigate('/home');
      } else {
        setError(t('errorLogin'));
      }
    } catch {
      setError(t('errorServer'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`outer-wrapper ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="gradient-box">
        <div className="login-card">
          <h2>{t('title')}</h2>
          <p className="login-subtitle">{t('subtitle')}</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-wrapper">
              <input
                type="text"
                placeholder={t('username')}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="input-wrapper">
              <input
                type="password"
                placeholder={t('password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? t('loading') : t('login')}
            </button>
          </form>

          <p className="login-text">
            {t('noAccount')}{' '}
            <Link to="/register" className="login-link">
              {t('register')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
