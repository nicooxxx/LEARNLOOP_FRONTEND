import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import './PageProfil.css';

export default function PageProfil() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
const { t } = useTranslation(['profile', 'layout']);


  const [data, setData] = useState<{
    name: string;
    email: string;
    joined: string;
    lastActivity: string;
    level: number;
    xp: number;
    role: string;
  } | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setData({
        name: 'Wahid Mohammadi',
        email: 'wahid@example.com',
        joined: '01. März 2024',
        lastActivity: t('lastActivityValue'),
        level: 4,
        xp: 820,
        role: t('roleValue'),
      });
      setLoading(false);
    }, 1000);
  }, [t]);

  return (
    <div className="profil-container">
      <main className="profil-main">
        {loading ? (
          <div className="loader">{t('loading')}</div>
        ) : (
          <section className="profil-card">
            <div className="profil-avatar">👤</div>
            <h2>{t('title')}</h2>

            <div className="profil-info">
              <p><strong>{t('name')}:</strong> {data?.name}</p>
              <p><strong>{t('email')}:</strong> {data?.email}</p>
              <p><strong>{t('role')}:</strong> {data?.role}</p>
              <p><strong>{t('joined')}:</strong> {data?.joined}</p>
              <p><strong>{t('lastActivity')}:</strong> {data?.lastActivity}</p>
              <p><strong>{t('level')}:</strong> {data?.level}</p>
              <p><strong>{t('xp')}:</strong> {data?.xp} XP</p>
            </div>

            <button className="profil-edit-button">{t('edit')}</button>
          </section>
        )}
      </main>

      <button onClick={() => navigate("/profile/settings")} className="settings-button">
        {t('settings')}
      </button>

      <footer className="profil-footer">
        © 2025 LearnLoop. {t('layout:rights')}
      </footer>
    </div>
  );
}
