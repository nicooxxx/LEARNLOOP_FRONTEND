import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PageHome() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'Gast';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Willkommen zurück, {username}!</h1>
      <p>Das ist dein Homescreen 🏠</p>

      <button onClick={handleLogout} style={{ marginTop: '2rem', padding: '0.5rem 1rem' }}>
        Logout
      </button>
    </div>
  );
}