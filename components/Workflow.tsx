import React, { useEffect, useRef, useState } from 'react';
import { Language, translations } from '../translations';
import { Workflow as Scene, WorkflowInput } from '../content/workflows';
import { getImage, getVideo, isVideo, pickSource } from '../content/media';
import { LoopVideo, Picture } from './Media';
import { FILM_CALLOUTS, FilmCallout } from '../content/filmCallouts';

/*
 * Each way of working as a diagram that floats on the page. Scenes are layers of the home
 * page's story (see Story.tsx), which drives them through CSS variables as you scroll:
 *   --a       the scene fades in where it stands
 *   --b --n   hairlines draw into the Metaforma node, the action word appears
 *   --o --f   the line runs on into the result frame, which fills
 *   --d       the result grows to the full screen
 * Nothing moves up or down: everything happens in place.
 */

/* Geometry in % of the viewport. Cards are placed by centre; `w` is width (phone cards render at 58%).
 * The node and the result frame share one horizontal axis, so the diagram reads as a calm line. */
type Slot = { x: number; y: number; r: number; w: number };
type Layout = { cards: Slot[]; node: [number, number]; out: { cx: number; cy: number; w: number } };

const AXIS = 56;
const WIDE: Record<1 | 2 | 3, Layout> = {
  1: { cards: [{ x: 26, y: AXIS, r: -2, w: 28 }], node: [52, AXIS], out: { cx: 77, cy: AXIS, w: 32 } },
  2: {
    cards: [{ x: 18, y: 40, r: -2, w: 24 }, { x: 38, y: 62, r: 2, w: 24 }],
    node: [52, AXIS], out: { cx: 77, cy: AXIS, w: 32 },
  },
  3: {
    cards: [{ x: 13, y: AXIS, r: 0, w: 14 }, { x: 33, y: 32, r: 2, w: 20 }, { x: 33, y: 77, r: 0, w: 19 }],
    node: [52, AXIS], out: { cx: 77, cy: AXIS, w: 32 },
  },
};
const TALL: Record<1 | 2 | 3, Layout> = {
  1: { cards: [{ x: 50, y: 30, r: -2, w: 64 }], node: [50, 54], out: { cx: 50, cy: 74, w: 88 } },
  2: {
    cards: [{ x: 31, y: 28, r: -3, w: 50 }, { x: 74, y: 30, r: 3, w: 40 }],
    node: [50, 54], out: { cx: 50, cy: 74, w: 88 },
  },
  // Phones: two cards up top, the third between their wires, so no wire crosses a card.
  3: {
    cards: [{ x: 17, y: 19, r: 0, w: 28 }, { x: 72, y: 16, r: 2, w: 44 }, { x: 44, y: 37, r: 0, w: 44 }],
    node: [50, 55], out: { cx: 50, cy: 74, w: 88 },
  },
};

const cardW = (s: Slot, f: WorkflowInput['frame']) => (f === 'phone' ? s.w * 0.58 : s.w);
/** Card height as a share of its width (plus any title bar in px), to find its lower edge. */
const RATIO: Record<WorkflowInput['frame'], [number, number]> = {
  phone: [17 / 9, 8], map: [3 / 4, 20], print: [3 / 4, 16], plan: [800 / 780, 0],
  blender: [10 / 16, 20], render: [10 / 16, 20], catalog: [1 / 3, 20], products: [4 / 5, 0],
};

/**
 * Phones play a diagram in two beats: first the source cards, large, between the nav and the statement;
 * then they give way, the action word appears at the centre and the film grows out of it to full screen.
 * Each card gets a slot in that band and shrinks until it fits it with its caption, so nothing
 * overlaps on tall phones or short ones. t / b are the slot's top / bottom in % of the band;
 * w is the widest the card may be (% of width).
 */
type TallSlot = { x: number; t: number; b: number; w: number; r: number };
const TALL_SLOTS: { pair: TallSlot[]; phone: TallSlot[]; other: TallSlot[] } = {
  // two sources side by side, using the whole band
  pair: [{ x: 29, t: 0, b: 100, w: 46, r: -2 }, { x: 74, t: 0, b: 100, w: 34, r: 2 }],
  // site photo and Google Earth side by side, the phone below
  phone: [{ x: 27, t: 0, b: 48, w: 44, r: -2 }, { x: 73, t: 0, b: 48, w: 44, r: 2 }, { x: 50, t: 48, b: 100, w: 32, r: 1 }],
  // footprint and Blender side by side, the furniture below
  other: [{ x: 26, t: 0, b: 46, w: 40, r: 0 }, { x: 71, t: 0, b: 46, w: 44, r: 2 }, { x: 50, t: 46, b: 100, w: 74, r: 0 }],
};
const BAND_TOP = 80; // px: below the 64px nav
const CAPTION = 40; // px: the caption under a card (up to two lines)

const tallLayout = (L: Layout, inputs: WorkflowInput[], [W, H]: [number, number], stmtH: number): Layout => {
  const gap = Math.min(48, Math.max(20, 0.04 * H)) + stmtH + 20; // statement block, px from the bottom
  const band = Math.max(160, H - gap - BAND_TOP);

  // second beat: the action word at the centre of the screen; the film grows out of that point to full screen
  const node: [number, number] = [50, 50];
  const out = { cx: 50, cy: 50, w: 0.1 };
  if (inputs.length < 2) return { ...L, node, out };

  // first beat: the cards
  const slots = inputs.length === 2 ? TALL_SLOTS.pair : inputs.some((i) => i.frame === 'phone') ? TALL_SLOTS.phone : TALL_SLOTS.other;
  const cards = slots.map((sl, i) => {
    const [ratio, bar] = RATIO[inputs[i].frame];
    const top = BAND_TOP + (band * sl.t) / 100;
    const avail = (band * (sl.b - sl.t)) / 100 - CAPTION;
    const wPx = Math.max(48, Math.min((W * sl.w) / 100, (avail - bar) / ratio));
    const h = wPx * ratio + bar;
    const cy = top + (avail - h) / 2 + h / 2;
    const w = ((wPx / W) * 100) / (inputs[i].frame === 'phone' ? 0.58 : 1);
    return { x: sl.x, y: (cy / H) * 100, r: sl.r, w };
  });
  return { cards, node, out };
};

/** The result frame is 16:9 on screen, so its height in % depends on the viewport's shape. */
const outBox = (L: Layout, aspect: number) => {
  const h = L.out.w * aspect * (9 / 16);
  return { l: L.out.cx - L.out.w / 2, t: L.out.cy - h / 2, w: L.out.w, h };
};

/**
 * Hairlines in px, drawn like a clean schematic: every source runs straight out, turns once
 * with a soft radius onto a shared trunk, and the trunk enters the node; one line runs on to the result.
 */
const R = 18;
const wires = (L: Layout, inputs: WorkflowInput[], tall: boolean, [W, H]: [number, number]) => {
  const X = (v: number) => (v * W) / 100;
  const Y = (v: number) => (v * H) / 100;
  const nx = X(L.node[0]);
  const ny = Y(L.node[1]);
  const o = outBox(L, W / H);
  const starts: [number, number][] = [];
  const f = (n: number) => Math.round(n * 10) / 10;

  const ins = L.cards.slice(0, inputs.length).map((s, i) => {
    const frame = inputs[i].frame;
    if (!tall) {
      // out of the card's right edge, along to the trunk, down/up to the axis, into the node
      const sx = X(s.x + cardW(s, frame) / 2) + 10;
      const sy = Y(s.y);
      starts.push([sx, sy]);
      const tx = nx - X(5);
      const dy = ny - sy;
      if (Math.abs(dy) < 1) return `M${f(sx)} ${f(sy)} H${f(nx)}`;
      const d = Math.sign(dy);
      const r = Math.min(R, Math.abs(dy) / 2, (tx - sx) / 2);
      return `M${f(sx)} ${f(sy)} H${f(tx - r)} Q${f(tx)} ${f(sy)} ${f(tx)} ${f(sy + d * r)} V${f(ny - d * r)} Q${f(tx)} ${f(ny)} ${f(tx + r)} ${f(ny)} H${f(nx)}`;
    }
    // out of the card's lower edge, down to a shared bus, across, down into the node
    const [ratio, bar] = RATIO[frame];
    const sx = X(s.x);
    const sy = Y(s.y) + (X(cardW(s, frame)) * ratio + bar) / 2 + 30;
    starts.push([sx, sy]);
    const by = ny - Y(5);
    const dx = nx - sx;
    if (Math.abs(dx) < 1) return `M${f(sx)} ${f(sy)} V${f(ny)}`;
    const d = Math.sign(dx);
    const r = Math.min(R, Math.abs(dx) / 2, (by - sy) / 2);
    return `M${f(sx)} ${f(sy)} V${f(by - r)} Q${f(sx)} ${f(by)} ${f(sx + d * r)} ${f(by)} H${f(nx - d * r)} Q${f(nx)} ${f(by)} ${f(nx)} ${f(by + r)} V${f(ny)}`;
  });
  const out = tall ? `M${f(nx)} ${f(ny)} V${f(Y(o.t))}` : `M${f(nx)} ${f(ny)} H${f(X(o.l))}`;
  return { ins, out, starts };
};

/**
 * Footprint of flat W7 (König, Asperg), traced from the exposé plan (840 × 880 px): outer walls
 * with their window openings, inner walls, glazing, door swings and the entrance.
 */
const PLAN_OUTER = [
  'M55 82V215M55 310V440M55 540V670M55 770V835H630V682H680',
  'M775 682H790V475H645V53.6',
  'M645 53.6L560 57.6M470 61.8L310 69.3M225 73.3L42 82',
];
const PLAN_INNER = ['M375 66V470', 'M470 472H645', 'M446 632H630', 'M345 625V835'];
const PLAN_THIN = [
  'M47 215V310M63 215V310', 'M47 440V540M63 440V540', 'M47 670V770M63 670V770',
  'M560 50.6L470 54.8M560 64.6L470 68.8', 'M310 62.3L225 66.3M310 76.3L225 80.3',
  'M390 472V392A80 80 0 0 1 470 472', 'M360 632V718A86 86 0 0 0 446 632', 'M770 682V590A92 92 0 0 0 678 682',
];
const Plan: React.FC = () => (
  <svg className="wf__plan" viewBox="20 25 805 835" aria-hidden="true">
    {PLAN_OUTER.map((d) => <path key={d} pathLength={1} className="wf__plan-outer" d={d} />)}
    {PLAN_INNER.map((d, i) => <path key={d} pathLength={1} className="wf__plan-inner" d={d} style={{ '--k': i } as React.CSSProperties} />)}
    {PLAN_THIN.map((d, i) => <path key={d} pathLength={1} className="wf__plan-thin" d={d} style={{ '--k': i } as React.CSSProperties} />)}
    <path className="wf__plan-entry" d="M728 712L746 744H710Z" />
  </svg>
);

/* Loose cluster of floating product discs (left, top, diameter: % of the group's width / height; the group is 5:4). */
const PRODUCT_SPOTS = [
  { l: 0, t: 0, w: 36 }, { l: 40, t: 4, w: 30 }, { l: 44, t: 52, w: 30 }, { l: 8, t: 56, w: 30 }, { l: 74, t: 8, w: 24 },
];

const Card: React.FC<{ input: WorkflowInput; language: Language; wide: Slot; tall: Slot; i: number }> = ({ input, language, wide, tall, i }) => {
  const style = {
    '--x': `${wide.x}%`, '--y': `${wide.y}%`, '--r': `${wide.r}deg`, '--w': `${cardW(wide, input.frame)}%`,
    '--mx': `${tall.x}%`, '--my': `${tall.y}%`, '--mr': `${tall.r}deg`, '--mw': `${cardW(tall, input.frame)}%`, '--i': i,
  } as React.CSSProperties;
  if (input.frame === 'products') {
    return (
      <figure className="wf__card wf__card--products" style={style}>
        <div className="wf__products">
          {(input.products ?? []).slice(0, PRODUCT_SPOTS.length).map((item, k) => {
            const p = PRODUCT_SPOTS[k];
            return (
              <div key={item.image} className="wf__product" style={{ left: `${p.l}%`, top: `${p.t}%`, width: `${p.w}%`, '--k': k } as React.CSSProperties}>
                <Picture image={item.image} alt="" sizes="(max-width: 900px) 20vw, 10vw" className="wf__product-img" cutout />
              </div>
            );
          })}
        </div>
        <figcaption className="wf__tag flicker"><span>0{i + 1}</span>{input.label[language]}</figcaption>
      </figure>
    );
  }
  return (
    <figure className={`wf__card wf__card--${input.frame}`} style={style}>
      <div className="wf__float">
        <div className="wf__frame">
          {input.frame === 'map' && <span className="wf__chrome"><i className="wf__pin" /></span>}
          {(input.frame === 'blender' || input.frame === 'render') && <span className="wf__chrome"><i /><i /><i /></span>}
          {input.image
            ? <Picture image={input.image} alt="" sizes="(max-width: 900px) 50vw, 25vw" className="wf__img" />
            : <Plan />}
        </div>
        <figcaption className="wf__tag flicker"><span>0{i + 1}</span>{input.label[language]}</figcaption>
      </div>
    </figure>
  );
};

/*
 * Labels that follow furniture in the result film: each frame, read the playing copy's time,
 * look up the tracked point, and map it through the film's object-fit: cover crop onto the box.
 */
const FilmCallouts: React.FC<{ items: FilmCallout[]; language: Language; ratio: number }> = ({ items, language, ratio }) => {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const marks = [...el.children] as HTMLElement[];
    const at = (track: number[], t: number): [number, number] => {
      const n = track.length / 3;
      if (t <= track[0]) return [track[1], track[2]];
      for (let i = 1; i < n; i++) {
        const t1 = track[i * 3];
        if (t <= t1) {
          const t0 = track[i * 3 - 3];
          const k = (t - t0) / (t1 - t0);
          return [track[i * 3 - 2] + (track[i * 3 + 1] - track[i * 3 - 2]) * k, track[i * 3 - 1] + (track[i * 3 + 2] - track[i * 3 - 1]) * k];
        }
      }
      return [track[n * 3 - 2], track[n * 3 - 1]];
    };
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!box.offsetParent) return; // the story hides this layer
      const vids = box.querySelectorAll('video');
      const upper = vids[1];
      const v = upper && upper.style.opacity === '1' && !upper.paused ? upper : vids[0];
      if (!v) return;
      const t = v.currentTime;
      // object-fit: cover
      const W = box.clientWidth;
      const H = box.clientHeight;
      const w = Math.max(W, H * ratio);
      const h = w / ratio;
      items.forEach((c, i) => {
        const m = marks[i];
        const show = Math.min(1, Math.max(0, (t - c.from) / 0.35), Math.max(0, (c.to - t) / 0.35));
        m.style.setProperty('--c', show.toFixed(3));
        if (!show) return;
        const [x, y] = at(c.track, t);
        m.style.transform = `translate(${((W - w) / 2 + x * w).toFixed(1)}px, ${((H - h) / 2 + y * h).toFixed(1)}px)`;
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [items, ratio]);
  return (
    <div ref={root} className="wf__film-callouts" aria-hidden="true">
      {items.map((c, i) => (
        <span key={i} className="wf__callout" data-side={c.side}>
          <i className="wf__callout-dot" />
          <i className="wf__callout-leg" />
          <span className="wf__callout-label"><b>{c.name}</b>{c.kind[language]}</span>
        </span>
      ))}
    </div>
  );
};

const Wires: React.FC<{ paths: ReturnType<typeof wires>; className: string; size: [number, number] }> = ({ paths, className, size: [w, h] }) => (
  <svg className={`wf__wires ${className}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
    {paths.ins.map((d, i) => (
      <g key={i} style={{ '--i': i } as React.CSSProperties}>
        <path className="wf__wire" d={d} pathLength={1} />
        <path className="wf__pulse" d={d} pathLength={1} />
        <circle className="wf__port" cx={paths.starts[i][0]} cy={paths.starts[i][1]} r={3} />
      </g>
    ))}
    <path className="wf__wire wf__wire--out" d={paths.out} pathLength={1} />
  </svg>
);


const ScrollScene: React.FC<SceneProps> = ({ scene, language, title, step, of }) => {
  const t = translations[language].process;
  const root = useRef<HTMLDivElement | null>(null);
  const pin = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<[number, number]>([1440, 810]);
  const [stmtH, setStmtH] = useState(0);
  const [src, setSrc] = useState<string>();
  const film = isVideo(scene.result) ? getVideo(scene.result) : undefined;

  const n = Math.min(3, Math.max(1, scene.inputs.length)) as 1 | 2 | 3;
  const inputs = scene.inputs.slice(0, 3);
  const W = WIDE[n];
  const M = tallLayout(TALL[n], inputs, size, stmtH);
  const aspect = size[0] / size[1];
  const ow = outBox(W, aspect);
  const om = outBox(M, aspect);

  // Track the pinned viewport's size (for the result frame's shape and the hairlines).
  useEffect(() => {
    const el = pin.current;
    if (!el) return;
    const stmt = el.querySelector<HTMLElement>('.wfs__statement');
    const ro = new ResizeObserver(() => {
      setSize([el.clientWidth || 1440, el.clientHeight || 810]);
      setStmtH(stmt ? stmt.offsetHeight : 0);
    });
    ro.observe(el);
    if (stmt) ro.observe(stmt);
    return () => ro.disconnect();
  }, []);

  // Load the film a screen before it is needed.
  useEffect(() => {
    const el = root.current;
    if (!el || !film) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      // The film ends full screen: size it for that (cover-fitted), upright on phones.
      const [w, h] = [window.innerWidth, window.innerHeight];
      setSrc(pickSource(film, Math.max(w, h * (film.width / film.height)), h / w > 1.3));
    }, { rootMargin: '100% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const geo = {
    '--nx': `${W.node[0]}%`, '--ny': `${W.node[1]}%`, '--mnx': `${M.node[0]}%`, '--mny': `${M.node[1]}%`,
    '--ol': ow.l, '--ot': ow.t, '--ow': ow.w, '--oh': ow.h,
    '--mol': om.l, '--mot': om.t, '--mow': om.w, '--moh': om.h,
  } as React.CSSProperties;

  return (
      <div ref={(el) => { pin.current = el; root.current = el; }} className="wfs__pin" style={geo}>
        {title && <h2 id="process-title" className="h2 wfs__title">{title}</h2>}

        <Wires paths={wires(W, inputs, false, size)} className="wf__wires--wide" size={size} />
        <Wires paths={wires(M, inputs, true, size)} className="wf__wires--tall" size={size} />

        {inputs.map((input, i) => <Card key={i} input={input} language={language} wide={W.cards[i]} tall={M.cards[i]} i={i} />)}

        <div className="wf__node" aria-hidden="true">
          <span className="wf__dot" />
          <span className="wf__action"><span className="hud">{scene.action[language]}</span></span>
        </div>

        <div className="wf__out">
          <span className="wf__tag wf__out-tag flicker"><span>→</span>{t.output}</span>
          <div className="wf__out-media">
            {film
              ? <><LoopVideo className="wf__img" src={src} poster={film.poster} fade />
                  {FILM_CALLOUTS[scene.result] && <FilmCallouts items={FILM_CALLOUTS[scene.result]} language={language} ratio={film.width / film.height} />}</>
              : <Picture image={scene.result} alt="" sizes="100vw" className="wf__img" />}
          </div>
        </div>

        <Statement scene={scene} language={language} step={step} of={of} />
        <FilmCaption scene={scene} language={language} />
      </div>
  );
};

interface SceneProps { scene: Scene; language: Language; title?: string; step: number; of: number }

/** What the section is about: a flickering index line, the statement, and the detail under it. */
const Statement: React.FC<{ scene: Scene; language: Language; step: number; of: number }> = ({ scene, language, step, of }) => (
  <div className="wfs__statement">
    <p className="wfs__index flicker"><span>{String(step).padStart(2, '0')} / {String(of).padStart(2, '0')}</span>{scene.tab[language]}</p>
    <p className="wfs__lead">{scene.statement[language]}</p>
  </div>
);

/** The scene's promise, set over the film once it fills the screen. */
const FilmCaption: React.FC<{ scene: Scene; language: Language }> = ({ scene, language }) => (
  <p className="wf__film-caption"><span>{scene.caption[language]}</span></p>
);

/*
 * Sweep: one photo of the place as it stands; the renovated image from the same viewpoint
 * is swept over it along a slanted edge, under a fixed action word, then opens full screen.
 */
const SLANT = 0.22; // the edge's lean, as a fraction of the frame width

const SweepScene: React.FC<SceneProps> = ({ scene, language, title, step, of }) => {
  const t = translations[language].process;
  const pin = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number]>([1440, 810]);
  const before = scene.inputs[0];
  const img = getImage(scene.result);
  const ratio = img.height / img.width;

  useEffect(() => {
    const el = pin.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width || 1440, e.contentRect.height || 810]));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Frame: left of centre so the statement fits beside it (centred on phones); its height follows the image.
  const [vw, vh] = size;
  const tall = vw <= 900;
  const fw = tall ? 88 : Math.min(56, (62 / ratio) * (vh / vw));
  // Phones: a slightly taller crop (5:4) of the same picture, so the frame has more presence
  // without cutting the room down to its middle; the crop's focus is set in CSS (.sw__media).
  const fh = fw * (tall ? Math.max(ratio, 0.8) : ratio) * (vw / vh);
  const box = { l: (tall ? 50 : 42) - fw / 2, t: (tall ? 49 : 55) - fh / 2, w: fw, h: fh };
  const lean = (Math.atan((SLANT * fw * vw) / (fh * vh)) * 180) / Math.PI;

  const geo = {
    '--ol': box.l, '--ot': box.t, '--ow': box.w, '--oh': box.h,
    '--k': SLANT, '--lean': `${lean}deg`,
  } as React.CSSProperties;

  return (
      <div ref={pin} className="wfs__pin wfs__pin--sweep" style={geo}>
        {title && <h2 id="process-title" className="h2 wfs__title">{title}</h2>}
        <div className="sw">
          <div className="sw__media">
            <Picture image={before.image!} alt="" sizes="(max-width: 900px) 90vw, 60vw" className="wf__img sw__before" />
            <div className="sw__after">
              <Picture image={scene.result} alt="" sizes="100vw" className="wf__img" />
            </div>
          </div>
          <div className="sw__edge" aria-hidden="true" />
          <span className="sw__word"><span className="wf__dot" /><span className="hud">{scene.action[language]}</span></span>
          <span className="wf__tag sw__tag sw__tag--before flicker"><span>01</span>{before.label[language]}</span>
          <span className="wf__tag sw__tag sw__tag--after flicker"><span>→</span>{t.output}</span>
        </div>
        <Statement scene={scene} language={language} step={step} of={of} />
        <FilmCaption scene={scene} language={language} />
      </div>
  );
};

/** One workflow scene as a story layer. */
export const WorkflowScene: React.FC<SceneProps> = (props) =>
  props.scene.kind === 'sweep' ? <SweepScene {...props} /> : <ScrollScene {...props} />;
