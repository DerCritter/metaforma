import React, { useEffect, useRef, useState } from 'react';
import { Chevrons } from './Icons';
import { Picture } from './Media';

interface RevealProps {
  /** Media keys of the existing-state photo and the visualisation. */
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  label: string;
  className?: string;
  /** Sweep the line in from the right once, on first view. */
  intro?: boolean;
  eager?: boolean;
  sizes?: string;
}

/** Signature interaction: a red line that divides the existing building from its visualisation. */
export const Reveal: React.FC<RevealProps> = ({
  before, after, beforeAlt, afterAlt, beforeLabel, afterLabel, label,
  className = '', intro = false, eager = false, sizes = '100vw',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(intro ? 100 : 50);
  const [animating, setAnimating] = useState(intro);

  useEffect(() => {
    if (!intro) return;
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setPos(50); setAnimating(false); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      window.setTimeout(() => setPos(52), 500);
      window.setTimeout(() => setAnimating(false), 2200);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [intro]);

  const moveTo = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setAnimating(false);
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') { e.preventDefault(); setAnimating(false); setPos((p) => Math.max(0, p - step)); }
    if (e.key === 'ArrowRight') { e.preventDefault(); setAnimating(false); setPos((p) => Math.min(100, p + step)); }
    if (e.key === 'Home') { e.preventDefault(); setPos(0); }
    if (e.key === 'End') { e.preventDefault(); setPos(100); }
  };

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ ['--pos' as string]: `${pos}%` }}
      data-intro={animating}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      aria-valuetext={`${Math.round(100 - pos)}% ${afterLabel}`}
      onKeyDown={onKey}
      onPointerDown={(e) => { dragging.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); moveTo(e.clientX); }}
      onPointerMove={(e) => { if (dragging.current || e.pointerType === 'mouse') moveTo(e.clientX); }}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
    >
      <Picture image={before} alt={beforeAlt} sizes={sizes} eager={eager} />
      <Picture image={after} alt={afterAlt} sizes={sizes} eager={eager} className="reveal__after" />
      <span className="reveal__line" aria-hidden="true" />
      <span className="reveal__knob" aria-hidden="true"><Chevrons /></span>
      <span className="reveal__tag reveal__tag--before label" aria-hidden="true">{beforeLabel}</span>
      <span className="reveal__tag reveal__tag--after label" aria-hidden="true">{afterLabel}</span>
    </div>
  );
};
