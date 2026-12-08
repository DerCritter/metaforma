import { Arrow } from './Icons';
import React from 'react';
import { Link } from 'react-router-dom';
import { Language, translations, paths, projectPath } from '../translations';
import { projects, HERO_FILMS } from '../content/projects';
import { liveWorkflows } from '../content/workflows';
import { OPENING, CHAPTER_PROJECTS, show } from '../content/chapters';
import { Chapter } from './Chapter';
import { HeroFilms } from './HeroFilms';
import { WorkflowScene } from './Workflow';
import { Story, StoryScene, span } from './Story';
import { Seo, organizationLd } from './Seo';
import { Inquiry } from './InquiryForm';
import { Picture } from './Media';
import { shareImage } from '../content/media';
import { scrollToTarget } from './SmoothScroll';

const CLIENTS = [
  { name: 'Deutsche Monumentum', href: 'https://www.deutsche-monumentum.de/', logo: '/assets/clients/deutsche-monumentum.png', w: 216, h: 50 },
  { name: 'BPT Invest', href: 'https://www.bptinvest.de/', logo: '/assets/clients/bpt-invest.png', w: 700, h: 140 },
];

const Hero: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].hero;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroFilms films={HERO_FILMS} label={t.project} pauseLabel={t.pause} playLabel={t.play} slideLabel={t.slide} />
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__body">
        <h1 id="hero-title" className="display hero__title rise" dangerouslySetInnerHTML={{ __html: t.title }} />
        <p className="hero__lead rise rise--2">{t.lead}</p>
        <div className="hero__foot rise rise--3">
          <div className="hero__actions">
            <Link className="btn btn--light" to={paths.contact[language]}>{t.cta}<Arrow className="btn__arrow" /></Link>
            <a className="link hero__skip" href="#leistungen" onClick={(e) => {
              const el = document.getElementById('leistungen');
              if (!el) return;
              e.preventDefault();
              scrollToTarget(el.getBoundingClientRect().top + window.scrollY - 64, false, { duration: 1.4, easing: (x) => 1 - (1 - x) ** 4, through: true });
            }}>{t.skip} <Arrow className="hero__skip-arrow" /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Intro: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language];
  return (
    <section className="intro wrap grid" aria-labelledby="intro-title">
      <h2 id="intro-title" className="label section__label intro__label">{t.intro.label}</h2>
      <p className="intro__text">{t.intro.text}</p>
      <p className="intro__body">{t.intro.body}</p>
      <div className="intro__clients">
        <span className="label label--mute">{t.clients.label}</span>
        <ul className="clients__names">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <a href={c.href} target="_blank" rel="noopener" aria-label={c.name}>
                <img className="clients__logo" src={c.logo} alt={c.name} width={c.w} height={c.h} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/** Right after the story: one way to all the projects, and one to start your own. */
const ProjectsBand: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language];
  return (
    <section className="section wrap band" aria-labelledby="projects-title">
      <h2 id="projects-title" className="label section__label">{t.projects.title}</h2>
      <div className="band__body">
        <p className="band__lead">{t.projects.lead}</p>
        <div className="band__actions">
          <Link className="btn" to={paths.projects[language]}>{t.projects.all}<Arrow className="btn__arrow" /></Link>
          <Link className="link" to={paths.contact[language]}>{t.nav.inquiry} <Arrow /></Link>
        </div>
      </div>
      <ul className="band__thumbs">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link to={projectPath(language, p.slug)} className="band__thumb">
              <span className="band__frame"><img src={shareImage(p.cover)} alt="" loading="lazy" className="band__img" /></span>
              <span className="band__name">{p.title[language]}</span>
              <span className="label label--mute">{p.location} · {p.category[language]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

/*
 * Scroll timing of each kind of scene: progress 0 → 1 over the scene's own length, counted from
 * the moment it has slid in and landed (see Story.tsx). Around each composed moment nothing
 * moves for a stretch, so the text can be read; between them the scroll drives the animation.
 */
/** A project film: framed beside its title, it opens to full screen; then the link appears. */
const chapterVars = (p: number) => ({ '--d': span(p, 0.1, 0.62), '--m': span(p, 0.6, 0.82) });
/** The opening chapter (yoga) arrives already full screen; then the link appears. */
const openChapterVars = (p: number) => ({ '--d': 1, '--m': span(p, 0, 0.4) });
const wideDiagramVars = (p: number) => ({
  '--b': span(p, 0.06, 0.3),   // hairlines into the node
  '--n': span(p, 0.16, 0.32),  // node and action word
  '--o': span(p, 0.3, 0.4),    // line into the result
  '--f': span(p, 0.36, 0.5),   // result fills
  '--d': span(p, 0.58, 0.98),  // result opens to full screen
});
/** Phones, in two beats: the cards alone; then the action word at the centre, and the film grows out of it. */
const tallDiagramVars = (p: number) => ({
  '--b': span(p, 0.14, 0.28),  // the cards give way
  '--n': span(p, 0.2, 0.32),   // the action word, centred, held a moment
  '--o': 1,
  '--f': 1,
  '--d': span(p, 0.4, 0.9),    // the film grows from the centre to full screen
});
const narrowQuery = typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)') : undefined;
const isNarrow = () => !!narrowQuery?.matches;
const diagramVars = (p: number) => (isNarrow() ? tallDiagramVars(p) : wideDiagramVars(p));
const sweepVars = (p: number) => ({ '--n': span(p, 0, 0.1), '--s': span(p, 0.12, 0.62), '--d': span(p, 0.68, 0.99) });

/* Composed moments of each kind of scene: letting go near one eases onto it (see Story.tsx). */
const CHAPTER_STOPS = [0.04, 1];      // the framed film beside its title; open, with its link
const DIAGRAM_STOPS = [0.55, 1];      // the diagram complete, result filled; result full screen
const TALL_DIAGRAM_STOPS = [0.06, 1]; // phones: the cards; the film full screen
const SWEEP_STOPS = [0.06, 0.68, 1];  // the photo as it stands; swept to the result; full screen

/** Hero → yoga → ways of working → König, on one stage pinned while the page scrolls. */
const HomeStory: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language];
  const scenes: StoryScene[] = [
    { key: 'hero', length: 0.1, hold: 0.15, label: 'Metaforma', vars: () => ({}), node: <Hero language={language} /> },
  ];
  OPENING.filter(show).forEach((c) => {
    const label = c.title[language].replace(/<[^>]+>/g, '');
    scenes.push({
      key: c.id, length: 0.8, hold: 1.3, label, vars: openChapterVars,
      node: <Chapter films={c.films} starts={c.starts} kicker={c.kicker[language]} title={c.title[language]}
        label={label} link={{ to: projectPath(language, c.project), text: t.projects.view }} />,
    });
  });
  liveWorkflows.forEach((w, i) => scenes.push({
    key: `wf-${w.id}`, length: w.kind === 'sweep' ? 2.5 : 2.2, label: w.tab[language], anchor: i === 0 ? 'verfahren' : undefined,
    vars: w.kind === 'sweep' ? sweepVars : diagramVars, stops: w.kind === 'sweep' ? SWEEP_STOPS : isNarrow() ? TALL_DIAGRAM_STOPS : DIAGRAM_STOPS,
    node: <WorkflowScene scene={w} language={language} title={i === 0 ? t.process.title : undefined} step={i + 1} of={liveWorkflows.length} />,
  }));
  CHAPTER_PROJECTS.forEach((slug) => {
    const p = projects.find((x) => x.slug === slug)!;
    const films = p.homeFilms ?? p.films ?? [];
    scenes.push({
      key: `p-${slug}`, length: 2, hold: 1.4, label: p.title[language], vars: chapterVars, stops: CHAPTER_STOPS,
      node: <Chapter films={films} starts={p.homeStart ? { [films[0]]: p.homeStart } : undefined}
        kicker={`${p.location} · ${p.category[language]}`} title={p.title[language]}
        label={`${p.title[language]}, ${p.location}`} link={{ to: projectPath(language, p.slug), text: t.projects.view }} />,
    });
  });
  return <Story scenes={scenes} label={t.process.title} />;
};

const Services: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].services;
  const cta = translations[language].nav.inquiry;
  return (
    <section className="section wrap services" id="leistungen" aria-labelledby="services-title">
      <h2 id="services-title" className="label section__label">{t.title}</h2>
      <ol className="services__list">
        {t.items.map((s, i) => (
          <li key={s.name} className="services__item">
            <span className="services__num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="services__name">{s.name}</h3>
            <p className="services__text">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="services__uses"><span className="label label--mute">{t.formatsLabel}</span> {t.formats.join(' · ')}</p>
      <p className="services__uses"><span className="label label--mute">{t.usesLabel}</span> {t.uses.join(' · ')}</p>
      <Link className="btn services__cta" to={paths.contact[language]}>{cta}<Arrow className="btn__arrow" /></Link>
    </section>
  );
};

/** Growth: a short note on the digital side (websites, film campaigns, visibility). */
const Growth: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].growth;
  const roman = ['I', 'II', 'III'];
  return (
    <section className="growth" aria-labelledby="growth-title">
      <Picture image="growth/phone_ad" alt="" sizes="100vw" className="growth__bg" />
      <div className="growth__shade" aria-hidden="true" />
      <div className="wrap growth__body">
      <div className="growth__head">
        <h2 id="growth-title" className="growth__title" dangerouslySetInnerHTML={{ __html: t.title }} />
        <p className="growth__lead">{t.lead}</p>
      </div>
      <ol className="growth__list">
        {t.pillars.map((p, i) => (
          <li key={p.name} className="growth__item">
            <span className="services__num">{roman[i]}</span>
            <h3 className="growth__name">{p.name}</h3>
            <p className="services__text">{p.text}</p>
          </li>
        ))}
      </ol>
      <Link className="link growth__cta" to={paths.contact[language]}>{t.cta} <Arrow /></Link>
      </div>
    </section>
  );
};

/** A few plain answers; also given to search engines as FAQPage data. */
const Faq: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].faq;
  return (
    <section className="section wrap faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="label section__label">{t.title}</h2>
      <div className="faq__list">
        {t.items.map((f) => (
          <details key={f.q} className="faq__item">
            <summary className="faq__q">{f.q}</summary>
            <p className="faq__a">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

const faqLd = (language: Language) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: translations[language].faq.items.map((f) => ({
    '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const Home: React.FC<{ language: Language; path: string }> = ({ language, path }) => {
  const t = translations[language];
  return (
    <>
      <Seo language={language} path={path} title={t.meta.homeTitle} description={t.meta.homeDescription} jsonLd={[organizationLd(language), faqLd(language)]} />
      <HomeStory language={language} />
      <ProjectsBand language={language} />
      <Intro language={language} />
      <Services language={language} />
      <Growth language={language} />
      <Faq language={language} />
      <Inquiry language={language} />
    </>
  );
};
