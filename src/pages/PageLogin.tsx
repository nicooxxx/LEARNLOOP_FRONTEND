import Layout from '../components/Layout';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function PageLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation('login');

  const spinnerStyle = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', username);
        navigate('/home');
      } else {
        setError(data.message || t('errorLogin'));
      }
    } catch (err) {
      setError(t('errorServer'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <>
        <style>{spinnerStyle}</style>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: '#f0f0f0'
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            width: '350px',
            textAlign: 'center'
          }}>
            <h2>{t('title')}</h2>
            <p style={{ marginBottom: '1.5rem' }}>{t('subtitle')}</p>

            {error && (
              <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
            )}

            <form onSubmit={handleLogin} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <input
                type="text"
                placeholder={t('username')}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              />
              <input
                type="password"
                placeholder={t('password')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              />

              {loading && (
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{
                    border: '4px solid #f3f3f3',
                    borderTop: '4px solid #007bff',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    animation: 'spin 1s linear infinite'
                  }} />
                </div>
              )}

              <button type="submit" style={{ padding: '0.5rem 1rem' }} disabled={loading}>
                {loading ? t('loading') : t('login')}
              </button>
            </form>

            <div style={{ marginTop: '3rem', fontSize: '0.9rem', color: '#333' }}>
              {t('noAccount')}{' '}
              <Link to="/register" style={{ color: '#007bff', textDecoration: 'none' }}>
                {t('register')}
              </Link>
            </div>
          </div>
        </div>
      </>
    </Layout>
  );
}
