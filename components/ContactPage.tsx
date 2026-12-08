import React from 'react';
import { Language, translations } from '../translations';
import { Seo } from './Seo';
import { Inquiry } from './InquiryForm';

export const ContactPage: React.FC<{ language: Language; path: string }> = ({ language, path }) => {
  const t = translations[language];
  return (
    <>
      <Seo language={language} path={path} title={t.meta.contactTitle} description={t.meta.contactDescription} />
      <div style={{ paddingTop: 'var(--nav-h)' }}>
        <Inquiry language={language} headingLevel="h1" />
      </div>
    </>
  );
};
