import React from 'react';
import { Link } from 'react-router-dom';
import { Language, translations, projectPath } from '../translations';
import { projects, Project } from '../content/projects';
import { Picture, Clip } from './Media';
import { HeroFilms } from './HeroFilms';
import { Arrow } from './Icons';
import { Seo } from './Seo';
import { Inquiry } from './InquiryForm';

/* Full, half, half, full — then repeat. */
const SIZES = ['full', 'half', 'half', 'full'] as const;

export const Tile: React.FC<{ project: Project; size: (typeof SIZES)[number]; language: Language }> = ({ project: p, size, language }) => {
  const t = translations[language].projects;
  const href = projectPath(language, p.slug);
  const name = `${p.title[language]}, ${p.location}`;
  return (
    <article className={`tile tile--${size}`}>
      <Link className="tile__media" to={href} aria-label={name}>
        {p.homeFilms && p.homeFilms.length > 1
          ? <HeroFilms films={p.homeFilms} label={name} pauseLabel="" playLabel="" slideLabel="" inline />
          : p.homeFilms?.length || p.films?.length
          ? <Clip video={(p.homeFilms ?? p.films!)[0]} label={name} max={size === 'full' ? 1920 : 1280} start={p.homeStart} fade />
          : <Picture image={p.cover} alt={name} sizes={size === 'full' ? '100vw' : '(max-width: 900px) 100vw, 50vw'} />}
      </Link>
      <div className="tile__text">
        <h3 className="h3"><Link to={href}>{p.title[language]}</Link></h3>
        <span className="label label--mute">{p.location} · {p.category[language]}</span>
        <Link className="link tile__more" to={href}>{t.view} <Arrow /></Link>
      </div>
    </article>
  );
};

/** Every project as tiles, then the inquiry. */
export const ProjectsIndex: React.FC<{ language: Language; path: string }> = ({ language, path }) => {
  const t = translations[language];
  return (
    <>
      <Seo language={language} path={path} title={t.meta.projectsTitle} description={t.meta.projectsDescription} />
      <section className="page wrap">
        <div className="head grid">
          <h1 className="display head__title">{t.projects.title}</h1>
        </div>
        <div className="tiles">
          {projects.map((p, i) => <Tile key={p.slug} project={p} size={SIZES[i % SIZES.length]} language={language} />)}
        </div>
      </section>
      <Inquiry language={language} />
    </>
  );
};
