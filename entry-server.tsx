import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { articles } from './content/articles';
import { projects } from './content/projects';
import { Language, paths, projectPath, articlePath } from './translations';

export function render(url: string, context: any) {
  return ReactDOMServer.renderToString(
    <React.StrictMode>
      <HelmetProvider context={context}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>
  );
}

/** Every indexable route, grouped by page so the sitemap can pair the two languages. */
export function getRoutePairs(): Record<Language, string>[] {
  return [
    ...Object.values(paths).map((p) => ({ en: p.en, de: p.de, es: p.es })),
    ...projects.map((p) => ({ en: projectPath('en', p.slug), de: projectPath('de', p.slug), es: projectPath('es', p.slug) })),
    ...articles.map((a) => ({ en: articlePath('en', a.slug), de: articlePath('de', a.slug), es: articlePath('es', a.slug) })),
  ];
}

export function getRoutes() {
  return [...getRoutePairs().flatMap((p) => [p.en, p.de, p.es]), '/404'];
}
