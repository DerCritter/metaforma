import { Arrow } from './Icons';
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Language, translations, paths, projectPath } from '../translations';
import { getProject, projects } from '../content/projects';
import { shareImage } from '../content/media';
import { Picture, Clip } from './Media';
import { Reveal } from './Reveal';
import { Seo, SITE_URL } from './Seo';
import { Inquiry } from './InquiryForm';
import { NotFound } from './NotFound';

/* Gallery rhythm: full, half+half, wide, then repeat. */
const RHYTHM = ['g-full', 'g-half', 'g-half', 'g-wide'];
/** A half-width image left without a partner at the end becomes wide. */
const slot = (i: number, total: number) => (i === total - 1 && i % 4 === 1 ? 'g-wide' : RHYTHM[i % 4]);

export const ProjectPage: React.FC<{ language: Language; path: string }> = ({ language, path }) => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProject(slug);
  const t = translations[language];
  if (!project) return <NotFound language={language} path={path} />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const title = `${project.title[language]}, ${project.location}`;
  const films = project.films ?? [];

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: title,
    description: project.summary[language],
    image: [...new Set([project.cover, ...project.gallery.map((g) => g.image)])].map((k) => `${SITE_URL}${shareImage(k)}`),
    creator: { '@id': `${SITE_URL}/#organization` },
    locationCreated: { '@type': 'Place', name: project.location },
    inLanguage: language,
  };

  return (
    <>
      <Seo language={language} path={path} title={`${title} — Metaforma`} description={project.summary[language]} image={shareImage(project.cover)} jsonLd={[ld]} />
      <article className="page wrap">
        <nav className="crumbs label" aria-label="Breadcrumb">
          <Link to={paths.projects[language]}>{t.project.all}</Link><span aria-hidden="true">/</span><span>{project.location}</span>
        </nav>
        <div className="grid" style={{ rowGap: 28, alignItems: 'end' }}>
          <h1 className="display project__title">{project.title[language]}</h1>
          <p className="lede project__lede">{project.summary[language]}</p>
        </div>
        <dl className="facts">
          <div><dt className="label">{t.project.location}</dt><dd>{project.location}</dd></div>
          <div><dt className="label">{t.project.category}</dt><dd>{project.category[language]}</dd></div>
          <div><dt className="label">{t.project.scope}</dt><dd>{project.scope[language]}</dd></div>
        </dl>

        {project.pair ? (
          <>
            <Reveal
              className="project__reveal"
              before={project.pair.before}
              after={project.pair.after}
              sizes="(max-width: 900px) 100vw, 96vw"
              beforeAlt={`${title} — ${project.pair.caption[language]}, ${t.reveal.before}`}
              afterAlt={`${title} — ${project.pair.caption[language]}, ${t.reveal.after}`}
              beforeLabel={t.reveal.before}
              afterLabel={t.reveal.after}
              label={t.reveal.label}
              intro
              eager
            />
            <p className="project__note label">{project.pair.caption[language]} — {t.project.pairNote}</p>
          </>
        ) : !films.length && (
          <figure className="project__reveal" style={{ overflow: 'hidden', background: 'var(--bone-deep)' }}>
            <Picture image={project.cover} alt={title} sizes="96vw" eager />
          </figure>
        )}

        {films.map((f, i) => (
          <figure key={f} className={`project__video${!project.pair && i === 0 ? ' project__video--first' : ''}`}>
            <Clip controls video={f} label={`${title} — ${t.hero.slide} ${i + 1}`} />
          </figure>
        ))}

        <div className="gallery grid">
          {project.gallery.map((g, i) => (
            <figure key={g.image} className={slot(i, project.gallery.length)}>
              <Picture image={g.image} sizes={slot(i, project.gallery.length) === 'g-half' ? '(max-width: 700px) 100vw, 48vw' : '96vw'} alt={g.alt[language]} />
            </figure>
          ))}
        </div>

        <Link className="next" to={projectPath(language, next.slug)}>
          <span className="label label--mute">{t.project.next}</span>
          <span className="h2">{next.title[language]} <Arrow /></span>
        </Link>
      </article>
      <Inquiry language={language} />
    </>
  );
};
