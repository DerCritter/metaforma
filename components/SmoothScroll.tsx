import React, { useEffect } from 'react';
import Lenis, { VirtualScrollData } from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/*
 * Eased wheel and trackpad scrolling for the page (Lenis). Touch keeps the phone's native
 * scrolling. Off for people who prefer reduced motion.
 *
 *   LERP    how much of the remaining distance is covered each frame: lower = softer, longer glide
 *   WHEEL   distance per wheel step
 *
 * GSAP's ticker drives it, so ScrollTrigger (the home page's story, Story.tsx) stays in step.
 */
const LERP = 0.1;
const WHEEL = 0.7;

let lenis: Lenis | null = null;

/** The page's smooth scrolling, when it is on. */
export const getLenis = () => lenis;

/**
 * A filter on wheel and trackpad input before it scrolls the page: it may change data.deltaY,
 * or return false to drop the event (it must then prevent the event's default itself).
 */
type WheelFilter = (data: VirtualScrollData) => boolean;
let wheelFilter: WheelFilter | null = null;
export const setWheelFilter = (f: WheelFilter | null) => { wheelFilter = f; };

interface ScrollOptions {
  duration?: number;
  easing?: (t: number) => number;
  onComplete?: () => void;
  /** A long jump (back to top) that passes through the story: it must not settle on the way. */
  through?: boolean;
}

/** True while a `through` jump is under way; the story leaves the scroll alone meanwhile. */
let passing = false;
export const isPassing = () => passing;
/** The reader took over (wheel, touch, keys): the jump is over. */
export const endPassing = () => { passing = false; };

/** Scroll to a position or element, eased when smooth scrolling is on. */
export const scrollToTarget = (target: number | HTMLElement, immediate = false, opts: ScrollOptions = {}) => {
  if (lenis) {
    if (opts.through) passing = true;
    // Lenis caps targets at the page height it last measured: after a page change that can still be
    // the previous (shorter) page, and the jump would stop short.
    lenis.resize();
    lenis.scrollTo(target, {
      immediate, force: true,
      ...(opts.duration ? { duration: opts.duration, easing: opts.easing } : {}),
      onComplete: () => { passing = false; opts.onComplete?.(); },
    });
    return;
  }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
  else target.scrollIntoView();
  opts.onComplete?.();
};

/**
 * A cut, not a ride: for long jumps (back to top, menu anchors) scrolling would play every story
 * scene at speed. The page fades to black, jumps unseen, and fades back in.
 */
export const cutTo = (top: number) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { scrollToTarget(top, true, { through: true }); return; }
  const curtain = document.createElement('div');
  curtain.className = 'page-curtain';
  document.body.appendChild(curtain);
  curtain.getBoundingClientRect(); // start from transparent
  curtain.dataset.on = 'true';
  window.setTimeout(() => {
    scrollToTarget(top, true, { through: true });
    window.setTimeout(() => {
      curtain.dataset.on = 'false';
      window.setTimeout(() => curtain.remove(), 700);
    }, 120);
  }, 420);
};

export const SmoothScroll: React.FC = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const instance = new Lenis({
      lerp: LERP, wheelMultiplier: WHEEL, smoothWheel: true,
      virtualScroll: (data) => (wheelFilter ? wheelFilter(data) : true),
    });
    lenis = instance;

    // One clock for both: GSAP's ticker drives Lenis, and ScrollTrigger reads every smooth-scroll step.
    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      // The mobile menu locks the page by hiding overflow; pause smooth scrolling meanwhile.
      const locked = document.documentElement.style.overflow === 'hidden';
      if (locked && !instance.isStopped) instance.stop();
      else if (!locked && instance.isStopped) instance.start();
      instance.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // The reader taking over ends a long jump.
    window.addEventListener('wheel', endPassing, { passive: true });
    window.addEventListener('touchstart', endPassing, { passive: true });
    return () => {
      gsap.ticker.remove(tick); instance.destroy(); lenis = null;
      window.removeEventListener('wheel', endPassing);
      window.removeEventListener('touchstart', endPassing);
    };
  }, []);
  return null;
};
