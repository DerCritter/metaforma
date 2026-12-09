import React, { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { SmoothScroll, scrollToTarget, cutTo } from './components/SmoothScroll';
import { Language, languageOf } from './translations';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { Home } from './components/Home';
import { ProjectPage } from './components/ProjectPage';
import { ProjectsIndex } from './components/Projects';
import { JournalIndex, ArticlePage } from './components/Journal';
import { ContactPage } from './components/ContactPage';
import { ImprintDSGVO } from './components/ImprintDSGVO';
import { NotFound } from './components/NotFound';
import { Seo } from './components/Seo';
import { CookieConsent } from './components/CookieConsent';
import { GA4Tracker } from './components/GA4Tracker';

const Legal: React.FC<{ language: Language; path: string; type: 'impressum' | 'privacy' }> = ({ language, path, type }) => {
  const title = type === 'impressum'
    ? { en: 'Imprint — Metaforma', de: 'Impressum — Metaforma', es: 'Aviso legal — Metaforma' }[language]
    : { en: 'Privacy policy — Metaforma', de: 'Datenschutzerklärung — Metaforma', es: 'Política de privacidad — Metaforma' }[language];
  return (
    <>
      <Seo language={language} path={path} title={title} description={title} />
      <ImprintDSGVO language={language} type={type} />
    </>
  );
};

/**
 * Scroll to the top on page change, or to the #anchor when one is given (every click, even a repeat).
 * On the same page the jump is a cut through black, so the story does not race past;
 * arriving from another page it lands there directly.
 */
const ScrollManager: React.FC = () => {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (!hash) { scrollToTarget(0, true); return; }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let t = 0;
    let last = NaN;
    const go = () => {
      const el = document.getElementById(id);
      if (!el) { if (++tries < 40) t = window.setTimeout(go, 50); return; }
      const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
      // A page that just mounted still grows (the story measures its length after the first paint):
      // wait until the anchor holds still before jumping, or it lands short.
      if (!samePage && top !== last && ++tries < 40) { last = top; t = window.setTimeout(go, 100); return; }
      if (samePage && Math.abs(top - window.scrollY) > window.innerHeight * 1.5) cutTo(top);
      else scrollToTarget(top, !samePage, { through: true });
    };
    t = window.setTimeout(go, samePage ? 0 : 80);
    return () => window.clearTimeout(t);
  }, [pathname, hash, key]);
  return null;
};

const App: React.FC = () => {
  const { pathname } = useLocation();
  const language: Language = languageOf(pathname);
  const p = { language, path: pathname };

  // Pages that end with the dark inquiry block get a dark footer to continue it.
  const darkFooter = !/\/(impressum|privacy|datenschutz|aviso-legal|privacidad)$/.test(pathname);

  return (
    <>
      <SmoothScroll />
      <ScrollManager />
      <GA4Tracker />
      <Nav language={language} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home {...p} />} />
          <Route path="/projects" element={<ProjectsIndex {...p} />} />
          <Route path="/projects/:slug" element={<ProjectPage {...p} />} />
          <Route path="/blog" element={<JournalIndex {...p} />} />
          <Route path="/blog/:slug" element={<ArticlePage {...p} />} />
          <Route path="/contact" element={<ContactPage {...p} />} />
          <Route path="/impressum" element={<Legal {...p} type="impressum" />} />
          <Route path="/privacy" element={<Legal {...p} type="privacy" />} />

          <Route path="/de" element={<Home {...p} />} />
          <Route path="/de/projekte" element={<ProjectsIndex {...p} />} />
          <Route path="/de/projekte/:slug" element={<ProjectPage {...p} />} />
          <Route path="/de/blog" element={<JournalIndex {...p} />} />
          <Route path="/de/blog/:slug" element={<ArticlePage {...p} />} />
          <Route path="/de/contact" element={<ContactPage {...p} />} />
          <Route path="/de/impressum" element={<Legal {...p} type="impressum" />} />
          <Route path="/de/datenschutz" element={<Legal {...p} type="privacy" />} />

          <Route path="/es" element={<Home {...p} />} />
          <Route path="/es/proyectos" element={<ProjectsIndex {...p} />} />
          <Route path="/es/proyectos/:slug" element={<ProjectPage {...p} />} />
          <Route path="/es/blog" element={<JournalIndex {...p} />} />
          <Route path="/es/blog/:slug" element={<ArticlePage {...p} />} />
          <Route path="/es/contacto" element={<ContactPage {...p} />} />
          <Route path="/es/aviso-legal" element={<Legal {...p} type="impressum" />} />
          <Route path="/es/privacidad" element={<Legal {...p} type="privacy" />} />

          <Route path="*" element={<NotFound {...p} />} />
        </Routes>
      </main>
      <Footer language={language} dark={darkFooter} />
      <BackToTop language={language} />
      <CookieConsent language={language} />
    </>
  );
};

export default App;
