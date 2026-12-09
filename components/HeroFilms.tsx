import React, { useCallback, useEffect, useRef, useState } from 'react';
import { getVideo, pickSource } from '../content/media';

const FADE = 1.4; // seconds of overlap between two films

interface HeroFilmsProps {
  films: string[];
  label: string;
  pauseLabel: string;
  playLabel: string;
  slideLabel: string;
  /** Compact use inside a page (project tiles): load only near the viewport, no controls. */
  inline?: boolean;
  /** Seconds to start a film at, by film (e.g. to skip a slow opening). */
  starts?: Record<string, number>;
}

/**
 * Full-screen slideshow of short films with a crossfade.
 * Only the playing film and the next one are loaded; everything pauses off-screen,
 * in a background tab, and by default for people who prefer reduced motion.
 */
export const HeroFilms: React.FC<HeroFilmsProps> = ({ films, label, pauseLabel, playLabel, slideLabel, inline = false, starts }) => {
  const entries = films.map(getVideo);
  const root = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const chosen = useRef<string[]>([]);
  const [srcs, setSrcs] = useState<(string | undefined)[]>(() => films.map(() => undefined));
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const visible = useRef(true);
  const switching = useRef(false);

  const load = useCallback((i: number) => {
    setSrcs((s) => (s[i] ? s : s.map((x, j) => (j === i ? chosen.current[i] : x))));
  }, []);

  // Pick renditions for this screen and start the first film.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // A scene that is not on stage yet has no size (display: none): it will fill the screen, so size it for that.
    const rect = el.getBoundingClientRect();
    const r = rect.width ? rect : { width: window.innerWidth, height: window.innerHeight };
    chosen.current = entries.map((v) => pickSource(v, Math.max(r.width, r.height * (v.width / v.height)), r.height / r.width > 1.3));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPaused(reduce);
    if (!inline) { load(0); return; }
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      load(0);
    }, { rootMargin: '50% 0px' });
    near.observe(el);
    return () => near.disconnect();
  }, []);

  const activeRef = useRef(0);
  const goTo = useCallback((next: number) => {
    const n = vids.current[next];
    const prev = activeRef.current;
    if (!n || next === prev) return;
    load(next);
    switching.current = true;
    n.currentTime = starts?.[films[next]] ?? 0;
    n.play().catch(() => {});
    activeRef.current = next;
    setActive(next);
    const old = vids.current[prev];
    window.setTimeout(() => {
      if (activeRef.current !== prev) old?.pause();
      switching.current = false;
    }, FADE * 1000 + 100);
  }, [load]);

  // Play / pause the active film.
  useEffect(() => {
    const v = vids.current[active];
    if (!v || !srcs[active]) return;
    if (paused || !visible.current) v.pause();
    else v.play().catch(() => {});
  }, [active, paused, srcs]);

  // Fetch the next film halfway through the current one (in time for the crossfade, but not for
  // a visitor who scrolls on at once); advance before it ends.
  useEffect(() => {
    const v = vids.current[active];
    if (!v) return;
    const next = (active + 1) % films.length;
    const onPlaying = () => setReady(true);
    const onTime = () => {
      if (switching.current || !v.duration) return;
      if (v.currentTime >= v.duration * 0.4) load(next);
      if (v.currentTime >= v.duration - FADE) goTo(next);
    };
    const onEnded = () => goTo(next);
    v.addEventListener('playing', onPlaying);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnded);
    if (!v.paused) onPlaying();
    return () => {
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnded);
    };
  }, [active, films.length, goTo, load]);

  // Progress bars follow the playing film.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = vids.current[active];
      bars.current.forEach((b, i) => {
        if (!b) return;
        const p = i === active && v?.duration ? Math.min(1, v.currentTime / (v.duration - FADE)) : 0;
        b.style.transform = `scaleX(${p})`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  // Pause when scrolled away or the tab is hidden.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const apply = () => {
      const v = vids.current[active];
      if (!v || !srcs[active]) return;
      if (visible.current && !paused && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; apply(); }, { threshold: 0.05 });
    io.observe(el);
    document.addEventListener('visibilitychange', apply);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', apply); };
  }, [active, paused, srcs]);

  return (
    <div ref={root} className="films" data-ready={ready} aria-label={label} role={inline ? 'img' : 'region'}>
      <img className="films__poster" src={entries[0].poster} alt="" fetchPriority={inline ? undefined : 'high'} loading={inline ? 'lazy' : undefined} decoding="async" />
      {entries.map((v, i) => (
        <video
          key={films[i]}
          ref={(el) => { vids.current[i] = el; }}
          className="films__v"
          data-active={i === active}
          src={srcs[i]}
          poster={v.poster}
          muted
          playsInline
          preload={srcs[i] ? 'auto' : 'none'}
          onLoadedMetadata={starts?.[films[i]] ? (e) => { if (e.currentTarget.currentTime < 0.1) e.currentTarget.currentTime = starts[films[i]]; } : undefined}
          aria-hidden="true"
          tabIndex={-1}
        />
      ))}
      {!inline && <div className="films__ui">
        <ol className="films__bars">
          {films.map((f, i) => (
            <li key={f}>
              <button
                type="button"
                aria-label={`${slideLabel} ${i + 1} / ${films.length}`}
                aria-current={i === active}
                onClick={() => { if (i !== active) goTo(i); }}
              >
                <span className="films__track"><span ref={(el) => { bars.current[i] = el; }} className="films__fill" /></span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="films__toggle" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? playLabel : pauseLabel}>
          {paused
            ? <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
            : <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" /></svg>}
        </button>
      </div>}
    </div>
  );
};
