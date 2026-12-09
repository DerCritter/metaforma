import { Arrow } from './Icons';
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Language, translations, paths, alternatePath } from '../translations';
import { DECK_TONE_EVENT } from './Story';

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <img className={className} src="/assets/metaforma_logo_4k.svg" alt="Metaforma" width={113} height={22} />
);

export const Nav: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].nav;
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const home = paths.home[language];

  useEffect(() => { setOpen(false); }, [pathname, hash]);

  // On the home page the bar sits transparent over the full-screen films until they scroll away.
  const isHome = pathname === home || pathname === `${home}/`;
  // The story deck reports whether light page (a diagram) or dark film is behind the bar.
  const [over, setOver] = useState(isHome);
  useEffect(() => {
    if (!isHome) { setOver(false); return; }
    let tone = 'dark';
    // Over the story's stage while it is on screen; the page below is light.
    const update = () => {
      const story = document.querySelector('.story');
      const bottom = story ? story.getBoundingClientRect().bottom : window.innerHeight - window.scrollY;
      setOver(tone !== 'light' && bottom > 80);
    };
    const onTone = (e: Event) => { tone = (e as CustomEvent<string>).detail; update(); };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener(DECK_TONE_EVENT, onTone);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener(DECK_TONE_EVENT, onTone);
    };
  }, [isHome]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { to: paths.projects[language], label: t.projects },
    { to: `${home}#verfahren`, label: t.process },
    { to: `${home}#leistungen`, label: t.services },
    { to: paths.journal[language], label: t.journal },
  ];

  // A language picked here is remembered, so the home page stops following the browser's language.
  const remember = (l: Language) => () => { document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`; };
  const langSwitch = (
    <div className="lang" aria-label="Language">
      <Link to={alternatePath(pathname, 'de')} onClick={remember('de')} hrefLang="de" lang="de" aria-current={language === 'de'}>DE</Link>
      <Link to={alternatePath(pathname, 'en')} onClick={remember('en')} hrefLang="en" lang="en" aria-current={language === 'en'}>EN</Link>
      <Link to={alternatePath(pathname, 'es')} onClick={remember('es')} hrefLang="es" lang="es" aria-current={language === 'es'}>ES</Link>
    </div>
  );

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="nav" data-over={over}>
        <Link className="nav__brand" to={home} aria-label="Metaforma"><Logo /></Link>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} aria-current={l.to === pathname ? 'page' : undefined}>{l.label}</Link>
          ))}
        </nav>
        <div className="nav__end">
          {langSwitch}
          <Link className="btn nav__cta" to={paths.contact[language]}>{t.inquiry}<Arrow className="btn__arrow" /></Link>
          <button className="nav__menu" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(true)}>{t.menu}</button>
        </div>
      </header>

      <div id="sheet" className="sheet" data-open={open} aria-hidden={!open}>
        <div className="sheet__top">
          <Link className="nav__brand" to={home} tabIndex={open ? 0 : -1}><Logo /></Link>
          <button className="nav__menu" style={{ display: 'block' }} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{t.close}</button>
        </div>
        <nav className="sheet__links" aria-label="Mobile">
          {links.map((l) => <Link key={l.to} to={l.to} tabIndex={open ? 0 : -1}>{l.label}</Link>)}
        </nav>
        <div className="sheet__foot">
          {langSwitch}
          <Link className="btn" to={paths.contact[language]} tabIndex={open ? 0 : -1}>{t.inquiry}<Arrow className="btn__arrow" /></Link>
        </div>
      </div>
    </>
  );
};
