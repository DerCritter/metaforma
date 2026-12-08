import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { SmoothScroll, scrollToTarget } from './components/SmoothScroll';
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

/** Scroll to the top on page change, or to the #anchor when one is given. */
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        scrollToTarget(el);
      }, 60);
      return () => window.clearTimeout(t);
    }
    scrollToTarget(0, true);
  }, [pathname, hash]);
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
