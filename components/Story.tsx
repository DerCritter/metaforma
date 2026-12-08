import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis, isPassing, scrollToTarget } from './SmoothScroll';

gsap.registerPlugin(ScrollTrigger);

/*
 * The home page's story: full-screen scenes on a stage that stays pinned while the page scrolls.
 *
 * How it behaves (the scrubbed, pinned-sections pattern of scroll-driven sites)
 *   - Scrolling is never held, damped or limited: the scroll position is the story's timeline
 *     (GSAP ScrollTrigger), and the page's smooth scrolling (Lenis) gives it weight. Scroll and
 *     things move at once; stop and they stop; scroll back and they play backwards.
 *   - A scene ARRIVES like the next section of a page: it slides up over the previous one at
 *     about the pace of the scroll (ENTER), while the one below recedes a little. So the reader
 *     always feels the page moving under their hand.
 *   - Once it has landed, the scene PLAYS: its own animation is scrubbed over its length, with
 *     still stretches around each composed moment (its "stops") so the text can be read. Then
 *     it HOLDS, finished (the film full screen), for a stretch before the next scene arrives.
 *   - Letting go close to a composed moment eases onto it (like CSS scroll-snap "proximity");
 *     anywhere else the page rests where it was left. Nothing pulls the reader along.
 *   - After the last scene the page simply carries on; the stage scrolls away with it.
 *   - The marks on the right show where you are (each fills as its scene plays) and go to a scene.
 *
 * Each scene has a length (how much scrolling its own animation takes), its stops, and a function
 * that turns its progress (0 → 1, counted from the moment it has landed) into CSS variables on
 * its layer. Layers that are not on stage are not displayed, so their films pause.
 */

export interface StoryScene {
  key: string;
  /** How much scrolling the scene's own animation takes, once it has landed (one unit = UNIT of the screen height). */
  length: number;
  /** How much scrolling the scene stays, finished and still, before the next one arrives. Default: HOLD. */
  hold?: number;
  /** Short name for the scene indicator. */
  label: string;
  /** Anchor id (from the menu) that opens this scene. */
  anchor?: string;
  /** Composed moments, as the scene's own progress (0 → 1). Default: its end. */
  stops?: number[];
  vars: (p: number) => Record<string, number>;
  node: React.ReactNode;
}

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
/**
 * Progress between two points, lightly eased: it starts and lands softly but answers the scroll
 * from the first pixel (a full smoothstep feels dead at both ends when scrubbed by hand).
 */
export const span = (p: number, from: number, to: number) => {
  const t = clamp((p - from) / (to - from));
  return 0.5 * t + 0.5 * t * t * (3 - 2 * t);
};

/** Scrolling per timeline unit, as a share of the screen height. */
const UNIT = 0.52;
/** Timeline units a scene takes to slide in over the previous one (1 / UNIT would be exactly the scroll's pace). */
const ENTER = 1.3;
/** Timeline units a finished scene stays on stage, still, before the next one begins to arrive. */
const HOLD = 1.9;
/** Letting go within this many units of a composed moment eases onto it. */
const NEAR = 0.3;
/** How long after the last input the story may ease onto a moment (ms), and the glide's bounds (s). */
const SETTLE_AFTER = 180;
const GLIDE_MIN = 0.45;
const GLIDE_MAX = 0.9;

/** The story tells the menu whether light or dark page is behind it. */
export const DECK_TONE_EVENT = 'deck:tone';

export const Story: React.FC<{ scenes: StoryScene[]; label: string }> = ({ scenes, label }) => {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const marks = useRef<(HTMLSpanElement | null)[]>([]);
  const goRef = useRef<(i: number) => void>(() => {});
  const [index, setIndex] = useState(0);

  // The timeline: the first scene is simply there; every other one slides in (ENTER), then plays (length).
  const starts: number[] = [];  // where a scene begins to arrive
  const plays: number[] = [];   // where it has landed and its own animation begins
  const total = scenes.reduce((at, s, i) => {
    starts.push(at);
    plays.push(i === 0 ? at : at + ENTER);
    return plays[i] + s.length + (s.hold ?? HOLD);
  }, 0);
  // Every composed moment on the timeline, in order.
  const stops = [0, ...scenes.flatMap((s, i) => (i === 0 ? [] : (s.stops ?? [1]).map((p) => plays[i] + p * s.length)))];
  // Where a mark or a menu link opens its scene: its first composed moment.
  const rest = scenes.map((s, i) => (i === 0 ? 0 : plays[i] + (s.stops?.[0] ?? 1) * s.length));

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── Drawing: timeline position → layers ──────────────────────────
    let tone = '';
    let shown = -1;
    const draw = (at: number) => {
      let topScene = 0;
      let topOpen = 1;
      let current = 0;
      scenes.forEach((s, i) => {
        const start = starts[i];
        const endsAt = plays[i] + s.length + (s.hold ?? HOLD); // played, then held
        const next = scenes[i + 1];
        // The scene on stage: the one that covers most of it.
        if (i === 0 || at > start + ENTER * 0.5) current = i;
        // The indicator fills each scene's mark as it arrives and plays (the hero's is always full).
        const mark = marks.current[i];
        if (mark) mark.style.setProperty('--p', (i === 0 ? 1 : clamp((at - start) / (endsAt - start))).toFixed(4));
        const layer = layers.current[i];
        if (!layer) return;
        const on = (i === 0 || at > start - 0.001) && (!next || at < endsAt + ENTER + 0.001);
        layer.style.display = on ? '' : 'none';
        if (!on) return;
        const e = i === 0 ? 1 : clamp((at - start) / ENTER);        // arriving: linear, so it tracks the scroll
        const vars: Record<string, number> = {
          ...s.vars(clamp((at - plays[i]) / s.length)),
          '--e': e,
          '--h': clamp((at - plays[i] - s.length) / (s.hold ?? HOLD)), // held: the picture keeps drifting in
          '--a': i === 0 ? 1 : span(e, 0.15, 0.85),                 // its content settles in as it arrives
          '--x': next ? clamp((at - endsAt) / ENTER) : 0,           // receding under the next scene
        };
        for (const k in vars) layer.style.setProperty(k, vars[k].toFixed(4));
        if (e > 0.94) { topScene = i; topOpen = vars['--d'] ?? 1; }
      });
      if (current !== shown) { shown = current; setIndex(current); }
      // Light page behind the menu while a scene shows its diagram or framed film; dark over full-screen film.
      const t = topScene > 0 && topOpen < 0.5 ? 'light' : 'dark';
      if (t !== tone) { tone = t; el.dataset.tone = t; window.dispatchEvent(new CustomEvent(DECK_TONE_EVENT, { detail: t })); }
    };

    // ── The timeline: ScrollTrigger maps the scroll through the story to it ──
    // The stage is pinned with position: sticky (CSS); the trigger spans the story until its
    // last scene has played, so after that the page (and the stage with it) scrolls on freely.
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: () => `+=${total * UNIT * st.clientHeight}`,
      onUpdate: (self) => draw(self.progress * total),
      onRefresh: (self) => draw(self.progress * total),
    });
    draw(trigger.progress * total);
    const yOf = (at: number) => trigger.start + (at / total) * (trigger.end - trigger.start);

    // ── Easing onto a composed moment, only when the reader lets go close to one ──
    let lastInput = 0;
    let touching = false;
    let gliding = false;
    const settle = () => {
      if (reduce || gliding || touching || isPassing()) return;
      if (document.documentElement.style.overflow === 'hidden') return; // the mobile menu is open
      if (performance.now() - lastInput < SETTLE_AFTER) return;
      const lenis = getLenis();
      const smooth = !!lenis && lenis.isScrolling === 'smooth';
      if (!smooth && Math.abs(trigger.getVelocity()) > 120) return;   // a touch fling still running
      // Where the scroll is going to rest: the smooth-scroll target, or here.
      const heading = smooth ? lenis!.targetScroll : window.scrollY;
      if (heading < trigger.start + 1 || heading > trigger.end - 1) return; // outside the story
      const at = ((heading - trigger.start) / (trigger.end - trigger.start)) * total;
      const near = stops.reduce((b, m) => (Math.abs(m - at) < Math.abs(b - at) ? m : b), stops[0]);
      const to = yOf(near);
      if (Math.abs(near - at) > NEAR || Math.abs(to - window.scrollY) < 1.5) return;
      gliding = true;
      const dur = Math.min(GLIDE_MAX, Math.max(GLIDE_MIN, (Math.abs(to - window.scrollY) / st.clientHeight) * 3));
      scrollToTarget(to, false, { duration: dur, easing: (t) => 1 - (1 - t) ** 3, onComplete: () => { gliding = false; } });
    };
    gsap.ticker.add(settle);
    const onInput = () => { lastInput = performance.now(); gliding = false; };
    const onTouchStart = () => { touching = true; onInput(); };
    const onTouchEnd = () => { touching = false; onInput(); };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'].includes(e.key)) onInput();
    };
    window.addEventListener('wheel', onInput, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onInput, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);

    // The marks and the menu: go to a scene.
    goRef.current = (i: number) => {
      const to = yOf(rest[i]);
      const dur = Math.min(2, 0.7 + (Math.abs(to - window.scrollY) / st.clientHeight) * 0.2);
      gliding = true;
      scrollToTarget(to, false, { duration: dur, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), onComplete: () => { gliding = false; } });
    };

    return () => {
      gsap.ticker.remove(settle);
      window.removeEventListener('wheel', onInput);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onInput);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      trigger.kill();
      window.dispatchEvent(new CustomEvent(DECK_TONE_EVENT, { detail: 'dark' }));
    };
  }, [scenes.length]);

  return (
    <div
      ref={root}
      className="story"
      data-tone="dark"
      role="region"
      aria-label={label}
      style={{ '--units': total, '--unit': UNIT } as React.CSSProperties}
    >
      {/* Menu anchors sit at their scene's first stop, so a plain link scrolls there. */}
      {scenes.map((s, i) => s.anchor && (
        <span key={s.anchor} id={s.anchor} className="story__anchor" style={{ '--at': rest[i] } as React.CSSProperties} />
      ))}
      <div ref={stage} className="story__stage">
        {scenes.map((s, i) => (
          <div
            key={s.key}
            ref={(el) => { layers.current[i] = el; }}
            className="story__layer"
            role="group"
            aria-label={`${i + 1} / ${scenes.length}: ${s.label}`}
            aria-hidden={i !== index}
            style={i ? { display: 'none' } : undefined}
          >
            {s.node}
          </div>
        ))}
        <div className="story__count">
          <span className="story__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <ol className="story__dots" aria-label={label}>
          {scenes.map((s, i) => (
            <li key={s.key}>
              <button type="button" aria-current={i === index} aria-label={`${i + 1} / ${scenes.length}: ${s.label}`} onClick={() => goRef.current(i)}>
                <span ref={(el) => { marks.current[i] = el; }} className="story__dot" aria-hidden="true" />
                <span className="story__dot-label">{s.label}</span>
              </button>
            </li>
          ))}
          </ol>
          <span className="story__num story__num--total" aria-hidden="true">{String(scenes.length).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
};
