import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Language, translations, paths } from '../translations';
import { CONSENT_EVENT, CONSENT_KEY } from './GA4Tracker';

export const OPEN_CONSENT_EVENT = 'metaforma:open-consent';

export const CookieConsent: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].cookies;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try { if (!localStorage.getItem(CONSENT_KEY)) setVisible(true); } catch { setVisible(true); }
    const open = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  const decide = (value: 'accepted' | 'rejected') => {
    try { localStorage.setItem(CONSENT_KEY, value); } catch { /* storage blocked: keep the choice for this view only */ }
    window.dispatchEvent(new Event(CONSENT_EVENT));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="consentbar" role="dialog" aria-live="polite" aria-label={t.more}>
      <p>{t.text} <Link to={paths.privacy[language]}>{t.more}</Link></p>
      <div className="consentbar__actions">
        <button onClick={() => decide('rejected')}>{t.reject}</button>
        <button onClick={() => decide('accepted')}>{t.accept}</button>
      </div>
    </div>
  );
};
