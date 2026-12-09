import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Language, alternatePath } from '../translations';

export const SITE_URL = 'https://metaforma-ai.com';

interface SeoProps {
  language: Language;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  jsonLd?: object[];
  noindex?: boolean;
}

const abs = (p: string) => (p.startsWith('http') ? p : `${SITE_URL}${p}`);

export const Seo: React.FC<SeoProps> = ({ language, path, title, description, image = '/assets/og-cover.jpg', type = 'website', jsonLd = [], noindex }) => {
  const clean = path.replace(/\/+$/, '') || '/';
  const en = alternatePath(clean, 'en');
  const de = alternatePath(clean, 'de');
  const es = alternatePath(clean, 'es');

  return (
    <Helmet>
      <html lang={language} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={abs(clean)} />}
      {!noindex && <link rel="alternate" hrefLang="en" href={abs(en)} />}
      {!noindex && <link rel="alternate" hrefLang="de" href={abs(de)} />}
      {!noindex && <link rel="alternate" hrefLang="es" href={abs(es)} />}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={abs(en)} />}

      <meta property="og:site_name" content="Metaforma" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={abs(clean)} />
      <meta property="og:image" content={abs(image)} />
      <meta property="og:image:secure_url" content={abs(image)} />
      <meta property="og:image:type" content={/\.webp(\?|$)/.test(image) ? 'image/webp' : /\.png(\?|$)/.test(image) ? 'image/png' : 'image/jpeg'} />
      {image.endsWith('og-cover.jpg') && <meta property="og:image:width" content="1200" />}
      {image.endsWith('og-cover.jpg') && <meta property="og:image:height" content="630" />}
      <meta name="twitter:image" content={abs(image)} />
      <meta property="og:locale" content={{ en: 'en_GB', de: 'de_DE', es: 'es_CL' }[language]} />
      <meta name="twitter:card" content="summary_large_image" />

      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(data)}</script>
      ))}
    </Helmet>
  );
};

export const organizationLd = (language: Language) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Metaforma',
  url: SITE_URL,
  logo: `${SITE_URL}/assets/metaforma_logo_4k.svg`,
  image: `${SITE_URL}/assets/og-cover.jpg`,
  email: 'info@metaforma-ai.com',
  description:
    {
      en: 'Photorealistic architectural visualisation for heritage, existing and new-build projects, from studios in Berlin and Santiago de Chile.',
      de: 'Fotorealistische Architekturvisualisierung für Denkmal, Bestand und Neubau, aus Studios in Berlin und Santiago de Chile.',
      es: 'Visualización arquitectónica fotorrealista para patrimonio, edificios existentes y obra nueva, desde estudios en Berlín y Santiago de Chile.',
    }[language],
  founder: { '@type': 'Person', name: 'Daniel Boubet' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Frank-Zappa-Straße 161',
    postalCode: '12681',
    addressLocality: 'Berlin',
    addressCountry: 'DE',
  },
  location: [
    { '@type': 'Place', name: 'Metaforma Berlin', address: { '@type': 'PostalAddress', addressLocality: 'Berlin', addressCountry: 'DE' } },
    { '@type': 'Place', name: 'Metaforma Santiago de Chile', address: { '@type': 'PostalAddress', addressLocality: 'Santiago', addressRegion: 'Región Metropolitana', addressCountry: 'CL' } },
  ],
  areaServed: ['DE', 'AT', 'CH', 'CL'],
  knowsLanguage: ['de', 'en', 'es'],
});
