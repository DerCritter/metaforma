import React, { useEffect, useState } from 'react';
import { Language, translations } from '../translations';
import { scrollToTarget } from './SmoothScroll';

/** A round button, bottom right, once the reader is past the story; glides back to the top. */
export const BackToTop: React.FC<{ language: Language }> = ({ language }) => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    // Only below the pinned story (inside it, the button would sit on the scenes' text); there it stays put.
    const onScroll = () => {
      const story = document.querySelector<HTMLElement>('.story');
      const from = story ? story.offsetTop + story.offsetHeight - window.innerHeight * 0.6 : window.innerHeight * 2;
      setShown(window.scrollY > from);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const label = translations[language].nav.top;
  // A cut, not a ride: scrolling back through the whole story plays every scene backwards at speed.
  // The page fades to black, jumps to the top unseen, and the hero fades back in.
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { scrollToTarget(0, true, { through: true }); return; }
    const curtain = document.createElement('div');
    curtain.className = 'page-curtain';
    document.body.appendChild(curtain);
    curtain.getBoundingClientRect(); // start from transparent
    curtain.dataset.on = 'true';
    window.setTimeout(() => {
      scrollToTarget(0, true, { through: true });
      window.setTimeout(() => {
        curtain.dataset.on = 'false';
        window.setTimeout(() => curtain.remove(), 700);
      }, 120);
    }, 420);
  };
  return (
    <button
      type="button"
      className="to-top"
      data-shown={shown}
      aria-label={label}
      title={label}
      tabIndex={shown ? 0 : -1}
      onClick={toTop}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
        <path d="M7 13V1M1.5 6.5 7 1l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </button>
  );
};
