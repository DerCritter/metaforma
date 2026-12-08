import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/noto-serif-display/wght.css';
import '@fontsource-variable/noto-serif-display/wght-italic.css';
import '@fontsource-variable/schibsted-grotesk';
import '@fontsource/share-tech-mono/latin-400.css';
import './styles.css';

import App from './App';

import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

// Pages are prerendered at build time; hydrate them instead of re-rendering from scratch.
if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
