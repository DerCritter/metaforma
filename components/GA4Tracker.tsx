import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export const MEASUREMENT_ID = 'G-WB3LQRQM78';
export const CONSENT_KEY = 'metaforma_cookie_consent';
export const CONSENT_EVENT = 'metaforma:consent';

const readConsent = () => {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
};

/** Loads gtag.js only after the visitor accepted analytics. Nothing is requested from Google before that. */
const loadAnalytics = () => {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(s);
};

export const trackEvent = (eventName: string, params: Record<string, unknown> = {}) => {
  if (readConsent() === 'accepted' && window.gtag) window.gtag('event', eventName, params);
};

export const GA4Tracker: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const sync = () => { if (readConsent() === 'accepted') loadAnalytics(); };
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  useEffect(() => {
    if (readConsent() !== 'accepted' || !window.gtag) return;
    window.gtag('event', 'page_view', {
      page_location: window.location.href,
      page_path: location.pathname,
      page_title: document.title,
      send_to: MEASUREMENT_ID,
    });
  }, [location.pathname]);

  return null;
};
