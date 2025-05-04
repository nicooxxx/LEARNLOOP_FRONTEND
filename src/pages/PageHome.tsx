import React from 'react';
import './PageHome.css';

export default function PageHome() {
  return (
    <div className="app-container">
      <header className="main-header">
        <div className="header-logo">LearnLoop</div>
        
        <nav className="header-nav">
          <span className="nav-item active">Home</span>
          <span className="nav-item">Kurs</span>
          <span className="nav-item">Quiz</span>
          <span className="nav-item">Shop</span>
        </nav>
      </header>

      <main className="homepage-main">
        <section className="left-section">
          <h2 className="slogan">
            Spielerisch.<br />
            <strong>Flexibel.</strong><br />
            <strong>Gemeinsam Lernen.</strong>
          </h2>
          <div className="infinity-icon">∞</div>
        </section>

        <section className="profile-section">
          <div className="profile-card">
            <div className="avatar-placeholder" />
            <div className="vertical-line" />
            <div className="user-info">
              <span>Username</span>
              <span>Level</span>
              <span>Kommentare</span>
              <span>Coins</span>
            </div>
          </div>
        </section>
      </main>

      <section className="continue-section">
        <p>Weitermachen wo du aufgehört hast</p>
        <div className="course-tiles">
          <div className="course-tile active">
            <span className="code-icon">&lt;/&gt;</span>
            <p>Programmieren</p>
          </div>
          <div className="course-tile"></div>
          <div className="course-tile"></div>
          <div className="course-tile"></div>
          <div className="course-tile"></div>
        </div>
      </section>
    </div>
  );
}