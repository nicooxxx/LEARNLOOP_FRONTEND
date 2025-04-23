import React from 'react';
import { Link } from 'react-router-dom';

export default function PageLogin() {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f0f0f0',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
          width: '350px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ color: "#000000" }}>Willkommen bei LearnLoop!</h2>
        <p style={{ color: "#000000", marginBottom: '1.5rem'}}>
        Dein smarter Begleiter fürs tägliche Lernen.
        Melde dich jetzt an und starte deine Lernreise – effizient, motiviert und auf dich zugeschnitten!
        </p>
        <form style={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <input
            type="text"
            placeholder="Username"
            style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
          />
          <input
            type="password"
            placeholder="Password"
            style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
          />
          <button type="submit" style={{ padding: '0.5rem 1rem' }}>
            Login
          </button>
        </form>
        <div style={{ marginTop: '3rem', fontSize: '0.9rem', color: '#333' }}>
            Noch keinen Account?{' '}
            <Link to="/register"
            style={{ color: '#007bff', textDecoration: 'none' }}>
            Jetzt registrieren
            </Link> 
        </div>
      </div>
    </div>
  );
}
