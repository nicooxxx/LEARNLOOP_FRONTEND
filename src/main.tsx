import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import './i18n'; // wichtig für die Initialisierung
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { DarkModeProvider } from './components/DarkModeContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DarkModeProvider>
      <I18nextProvider i18n={i18n}>
        <App />
      </I18nextProvider>
    </DarkModeProvider>
  </React.StrictMode>
);