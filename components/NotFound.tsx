import { Arrow } from './Icons';
import React from 'react';
import { Link } from 'react-router-dom';
import { Language, translations, paths } from '../translations';
import { Seo } from './Seo';

export const NotFound: React.FC<{ language: Language; path: string }> = ({ language, path }) => {
  const t = translations[language];
  return (
    <>
      <Seo language={language} path={path} title={t.meta.notFoundTitle} description={t.notFound.text} noindex />
      <section className="page wrap" style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'flex-start' }}>
        <span className="label label--mute">404</span>
        <h1 className="display">{t.notFound.title}</h1>
        <p className="lede">{t.notFound.text}</p>
        <Link className="btn" to={paths.home[language]}>{t.notFound.home}<Arrow className="btn__arrow" /></Link>
      </section>
    </>
  );
};
