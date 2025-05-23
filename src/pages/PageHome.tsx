import React from 'react';
import './PageHome.css';
import { useTranslation } from 'react-i18next';

export default function PageHome() {
  const { t } = useTranslation('home');

  return (
    <div className="app-container">
      <main className="homepage-main">
        <section className="left-section">
          <h2 className="slogan">
            {t('playful')}<br />
            <strong>{t('flexible')}</strong><br />
            <strong>{t('learnTogether')}</strong>
          </h2>
          <div className="infinity-icon">∞</div>
        </section>

        <section className="profile-section">
          <div className="profile-card">
            <div className="avatar-placeholder" />
            <div className="vertical-line" />
            <div className="user-info">
              <span>{t('username', { ns: 'profile' })}</span>
              <span>{t('level', { ns: 'profile' })}</span>
              <span>{t('comments', { ns: 'profile' })}</span>
              <span>{t('coins', { ns: 'profile' })}</span>
            </div>
          </div>
        </section>
      </main>

      <section className="continue-section">
        <p>{t('continue')}</p>
        <div className="course-tiles">
          <div className="course-tile active">
            <span className="code-icon">&lt;/&gt;</span>
            <p>{t('programming')}</p>
          </div>
          <div className="course-tile" />
          <div className="course-tile" />
          <div className="course-tile" />
          <div className="course-tile" />
        </div>
      </section>
    </div>
  );
}

