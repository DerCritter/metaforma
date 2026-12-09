import React from 'react';
import { Link } from 'react-router-dom';
import { Language, translations, paths } from '../translations';
import { Logo } from './Nav';
import { OPEN_CONSENT_EVENT } from './CookieConsent';

export const Footer: React.FC<{ language: Language; dark?: boolean }> = ({ language, dark }) => {
  const t = translations[language];
  const home = paths.home[language];

  return (
    <footer className={`footer wrap grid ${dark ? 'footer--dark' : ''}`}>
      <div className="footer__brand">
        <Logo />
        <p style={{ maxWidth: '34ch', opacity: 0.75 }}>{t.footer.studio}</p>
      </div>
      <div className="footer__col">
        <span className="label label--mute">{t.footer.site}</span>
        <Link to={paths.projects[language]}>{t.nav.projects}</Link>
        <Link to={`${home}#verfahren`}>{t.nav.process}</Link>
        <Link to={`${home}#leistungen`}>{t.nav.services}</Link>
        <Link to={paths.journal[language]}>{t.nav.journal}</Link>
      </div>
      <div className="footer__col">
        <span className="label label--mute">{t.footer.contact}</span>
        <a href="mailto:info@metaforma-ai.com">info@metaforma-ai.com</a>
        <span style={{ opacity: 0.75 }}>Frank-Zappa-Straße 161<br />12681 Berlin<br />{language === 'de' ? 'Deutschland' : language === 'es' ? 'Alemania' : 'Germany'}</span>
        <Link to={paths.contact[language]}>{t.nav.inquiry}</Link>
      </div>
      <div className="footer__col">
        <span className="label label--mute">{t.footer.legal}</span>
        <Link to={paths.imprint[language]}>{t.footer.imprint}</Link>
        <Link to={paths.privacy[language]}>{t.footer.privacy}</Link>
        <a href="#" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event(OPEN_CONSENT_EVENT)); }}>{t.footer.cookies}</a>
      </div>
      <img className="footer__mark" src="/assets/metaforma_logo_4k.svg" alt="" aria-hidden="true" width={280} height={55} loading="lazy" />
      <div className="footer__base">
        <span>© {new Date().getFullYear()} Metaforma · Daniel Boubet</span>
        <span>{language === 'es' ? 'Berlín' : 'Berlin'} – Santiago de Chile</span>
      </div>
    </footer>
  );
};
