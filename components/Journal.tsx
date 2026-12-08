import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Article, ArticleBlock, articles } from '../content/articles';
import { Language, translations, paths, articlePath } from '../translations';
import { Seo, SITE_URL } from './Seo';
import { Inquiry } from './InquiryForm';
import { NotFound } from './NotFound';

const sorted = () => [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const articleCover = (a: Article): string => {
  for (const b of a.content.en.blocks) {
    if (b.type === 'synthesis') return b.result;
    if (b.type === 'aerial-integration') return b.result;
    if (b.type === 'comparison') return b.after;
    if (b.type === 'image') return b.src;
  }
  return '/assets/og-image.jpg';
};

const CATEGORY: Record<'de' | 'es', Record<string, string>> = {
  de: { Methodology: 'Methodik', Insights: 'Einblicke', Guide: 'Leitfaden', Workflow: 'Arbeitsweise' },
  es: { Methodology: 'Metodología', Insights: 'Perspectivas', Guide: 'Guía', Workflow: 'Flujo de trabajo' },
};

/** Article data is written in English; show category and reading time in the page language. */
export const articleMeta = (a: Article, language: Language) => {
  if (language === 'en') return { category: a.category, readTime: a.readTime };
  const minutes = a.readTime.match(/\d+/)?.[0];
  const read = language === 'de' ? `${minutes} Min. Lesezeit` : `${minutes} min de lectura`;
  return { category: CATEGORY[language][a.category] ?? a.category, readTime: minutes ? read : a.readTime };
};

const formatDate = (iso: string, language: Language) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString({ en: 'en-GB', de: 'de-DE', es: 'es-CL' }[language], { day: 'numeric', month: 'long', year: 'numeric' });

const labels = {
  en: { raw: 'Existing · photo', ref: 'Style reference', render: 'Visualisation', map: 'Google Maps capture' },
  de: { raw: 'Bestand · Foto', ref: 'Stilreferenz', render: 'Visualisierung', map: 'Google-Maps-Ausschnitt' },
  es: { raw: 'Existente · foto', ref: 'Referencia de estilo', render: 'Visualización', map: 'Captura de Google Maps' },
};

const Block: React.FC<{ block: ArticleBlock; language: Language }> = ({ block, language }) => {
  const l = labels[language];
  switch (block.type) {
    case 'h2': return <h2>{block.content}</h2>;
    case 'h3': return <h3>{block.content}</h3>;
    case 'p':
      return typeof block.content === 'string'
        ? <p dangerouslySetInnerHTML={{ __html: block.content }} />
        : <p>{block.content}</p>;
    case 'callout': return <blockquote>{block.content}</blockquote>;
    case 'image':
      return (
        <figure className={block.size === 'full' || !block.size ? 'wide' : undefined}>
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
          {block.caption && <figcaption className="label">{block.caption}</figcaption>}
        </figure>
      );
    case 'comparison':
      return (
        <figure className="wide">
          <div className="pair">
            <img src={block.before} alt={`${block.label} — ${l.raw}`} loading="lazy" decoding="async" />
            <img src={block.after} alt={`${block.label} — ${l.render}`} loading="lazy" decoding="async" />
          </div>
          <figcaption className="label">{block.label} · {l.raw} / {l.render}</figcaption>
        </figure>
      );
    case 'synthesis':
      return (
        <figure className="wide">
          <div className="synth">
            <img src={block.raw} alt={l.raw} loading="lazy" decoding="async" />
            <img src={block.ref} alt={l.ref} loading="lazy" decoding="async" />
            <img src={block.result} alt={`${block.label} — ${l.render}`} loading="lazy" decoding="async" />
          </div>
          <figcaption className="label">{block.label} · {l.raw} + {l.ref} → {l.render}</figcaption>
        </figure>
      );
    case 'aerial-integration':
      return (
        <figure className="wide">
          <div className="pair">
            <img src={block.map} alt={l.map} loading="lazy" decoding="async" />
            <img src={block.result} alt={`${block.label} — ${l.render}`} loading="lazy" decoding="async" />
          </div>
          <figcaption className="label">{block.label} · {l.map} → {l.render}</figcaption>
        </figure>
      );
    default: return null;
  }
};

export const JournalIndex: React.FC<{ language: Language; path: string }> = ({ language, path }) => {
  const t = translations[language];
  return (
    <>
      <Seo language={language} path={path} title={t.meta.journalTitle} description={t.meta.journalDescription} />
      <section className="page wrap">
        <div className="head grid">
          <h1 className="display head__title">{t.journal.title}</h1>
        </div>
        <div className="index-list">
          {sorted().map((a) => (
            <Link key={a.slug} className="index-item" to={articlePath(language, a.slug)}>
              <div className="index-item__meta label"><time dateTime={a.date}>{formatDate(a.date, language)}</time></div>
              <div className="index-item__title" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h2 className="h3">{a.content[language].title}</h2>
                <p className="body">{a.content[language].description}</p>
              </div>
              <div className="index-item__img"><img src={articleCover(a)} alt="" loading="lazy" decoding="async" /></div>
            </Link>
          ))}
        </div>
      </section>
      <Inquiry language={language} />
    </>
  );
};

export const ArticlePage: React.FC<{ language: Language; path: string }> = ({ language, path }) => {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);
  const t = translations[language];
  if (!article) return <NotFound language={language} path={path} />;

  const c = article.content[language];
  const cover = articleCover(article);
  const coverIndex = c.blocks.findIndex((b) => ['synthesis', 'comparison', 'image', 'aerial-integration'].includes(b.type));
  const others = sorted().filter((a) => a.slug !== article.slug).slice(0, 2);

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: c.title,
    description: c.description,
    image: `${SITE_URL}${cover}`,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: language,
    mainEntityOfPage: `${SITE_URL}${articlePath(language, article.slug)}`,
    author: { '@type': 'Person', name: 'Daniel Boubet' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <>
      <Seo language={language} path={path} title={`${c.title} — Metaforma`} description={c.description} image={cover} type="article" jsonLd={[ld]} />
      <article className="page">
        <header className="article article__head wrap">
          <nav className="crumbs label" aria-label="Breadcrumb">
            <Link to={paths.journal[language]}>{t.journal.back}</Link><span aria-hidden="true">/</span><span>{articleMeta(article, language).category}</span>
          </nav>
          <h1 className="h2">{c.title}</h1>
          <p className="lede" style={{ maxWidth: '52ch' }}>{c.description}</p>
          <div className="label label--mute" style={{ display: 'flex', gap: 18 }}>
            <time dateTime={article.date}>{formatDate(article.date, language)}</time><span>{articleMeta(article, language).readTime}</span><span>Daniel Boubet</span>
          </div>
        </header>
        <div className="article__hero"><img src={cover} alt={c.title} fetchPriority="high" /></div>
        <div className="article prose wrap">
          {c.blocks.map((b, i) => (i === coverIndex && b.type === 'image' ? null : <Block key={i} block={b} language={language} />))}
        </div>
        {others.length > 0 && (
          <section className="section wrap">
            <div className="head grid"><h2 className="h3 head__title">{t.journal.related}</h2></div>
            <div className="index-list">
              {others.map((a) => (
                <Link key={a.slug} className="index-item" to={articlePath(language, a.slug)}>
                  <div className="index-item__meta label"><time dateTime={a.date}>{formatDate(a.date, language)}</time></div>
                  <div className="index-item__title"><h3 className="h3">{a.content[language].title}</h3></div>
                  <div className="index-item__img"><img src={articleCover(a)} alt="" loading="lazy" decoding="async" /></div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
      <Inquiry language={language} />
    </>
  );
};
