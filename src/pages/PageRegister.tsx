import React from 'react';
import { Link } from 'react-router-dom';

export default function PageRegister() {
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
        <Link
        to="/login"
        style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          backgroundColor: '#fff',
          padding: '0.5rem 1rem',
          borderRadius: '6px',
          textDecoration: 'none',
          color: '#0f0f0f',
          fontWeight: 'bold',
        }}
        >
        ← Zurück
        </Link>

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
            <h2 style={{ color: '#000000' }}>Registrieren bei LearnLoop</h2>
            <p style={{ color: '#000000', marginBottom: '1.5rem' }}>
              Erstelle deinen Account und leg direkt los mit deiner Lernreise!
            </p>
            <form style={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <input
                type="text"
                placeholder="Username"
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem'}}
              />
              <input
                type="email"
                placeholder="E-Mail"
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              />
              <input
                type="password"
                placeholder="Passwort"
                style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem' }}
              />
              <button type="submit" style={{ padding: '0.5rem 1rem', width: '40%' }}>
                Registrieren
              </button>
            </form>
            <div style={{ marginTop: '3rem', fontSize: '0.9rem', color: '#333' }}>
              Du hast schon einen Account?{' '}
              <Link to="/login" style={{ color: '#007bff', textDecoration: 'none' }}>
                Zum Login
              </Link>
            </div>
          </div>
        </div>
      );
}