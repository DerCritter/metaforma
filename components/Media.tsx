import React, { useEffect, useRef, useState } from 'react';
import { getImage, getVideo, pickSource, srcSet } from '../content/media';

interface PictureProps {
  /** Media key: path inside /media without extension. */
  image: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  /** A cut-out on a transparent background: no blurred placeholder behind it. */
  cutout?: boolean;
}

/** Responsive image: AVIF with WebP fallback, sized by the browser, blurred placeholder while loading. */
export const Picture: React.FC<PictureProps> = ({ image, alt, sizes, className, eager, cutout }) => {
  const m = getImage(image);
  const fallback = m.webp.find((s) => s.w >= 1600) ?? m.webp[m.webp.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(m.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(m.webp)} sizes={sizes} />
      <img
        className={className}
        src={fallback.src}
        alt={alt}
        width={m.width}
        height={m.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        style={cutout ? undefined : { backgroundImage: `url(${m.placeholder})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />
    </picture>
  );
};

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Seconds over which a looping film fades into its own beginning. */
const LOOP_FADE = 1.2;

interface LoopVideoProps {
  src?: string;
  poster?: string;
  className?: string;
  width?: number;
  height?: number;
  /** Seconds to start at; the loop also returns here instead of to 0. */
  start?: number;
  /** Accessible name; without one the film is decorative. */
  label?: string;
  /** Show player controls when motion is reduced (not inside links). */
  controls?: boolean;
  /** Fade each loop into its beginning instead of cutting back to it. */
  fade?: boolean;
  /** The (first) video element, for callers that measure it. */
  videoRef?: React.RefObject<HTMLVideoElement | null>;
}

/**
 * A silent film that loops and plays while on screen (also when the home page's story shows or
 * hides its layer). With `fade`, a second copy of the film runs the loop: shortly before the end
 * the other copy starts from the beginning and the two crossfade, so there is no cut. The copies
 * stay stacked: the upper one fades in or out, the lower one stays opaque, so the picture never
 * dips. The second copy loads once the first one plays.
 */
export const LoopVideo: React.FC<LoopVideoProps> = ({ src, poster, className, width, height, start = 0, label, controls, fade = false, videoRef }) => {
  const a = useRef<HTMLVideoElement | null>(null);
  const b = useRef<HTMLVideoElement | null>(null);
  const cur = useRef(0);
  const [reduced, setReduced] = useState(false);
  const [second, setSecond] = useState(false);
  const crossfade = fade && !reduced;

  useEffect(() => setReduced(reducedMotion()), []);

  // Play the visible copy while on screen.
  useEffect(() => {
    const el = a.current;
    if (!el || !src || reduced) return;
    const io = new IntersectionObserver(([e]) => {
      const v = cur.current ? b.current : a.current;
      if (!v) return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [src, reduced]);

  // Crossfade loop.
  useEffect(() => {
    const v0 = a.current;
    const v1 = b.current;
    if (!crossfade || !src || !v0 || !v1) return;
    const vids = [v0, v1];
    const ms = LOOP_FADE * 1000;
    let busy = false;
    let timer = 0;
    const swap = () => {
      if (busy) return;
      busy = true;
      const from = vids[cur.current];
      const to = vids[1 - cur.current];
      cur.current = 1 - cur.current;
      if (Math.abs(to.currentTime - start) > 0.3) to.currentTime = start;
      to.play().catch(() => {});
      v1.style.opacity = to === v1 ? '1' : '0';
      v1.animate([{ opacity: to === v1 ? 0 : 1 }, { opacity: to === v1 ? 1 : 0 }], { duration: ms, easing: 'ease-in-out' });
      timer = window.setTimeout(() => { from.pause(); from.currentTime = start; busy = false; }, ms + 50);
    };
    const check = (e: Event) => {
      const v = e.currentTarget as HTMLVideoElement;
      if (v !== vids[cur.current] || !v.duration) return;
      if (e.type === 'ended' || v.currentTime >= v.duration - LOOP_FADE) swap();
    };
    const onPlaying = () => setSecond(true);
    vids.forEach((v) => { v.addEventListener('timeupdate', check); v.addEventListener('ended', check); });
    v0.addEventListener('playing', onPlaying);
    if (!v0.paused) onPlaying();
    return () => {
      vids.forEach((v) => { v.removeEventListener('timeupdate', check); v.removeEventListener('ended', check); });
      v0.removeEventListener('playing', onPlaying);
      window.clearTimeout(timer);
    };
  }, [crossfade, src, start]);

  // Start offset: seek before the first frame shows; without the crossfade, loop by hand back to it.
  const toStart = start ? (e: React.SyntheticEvent<HTMLVideoElement>) => { e.currentTarget.currentTime = start; } : undefined;
  const restart = start && !crossfade
    ? (e: React.SyntheticEvent<HTMLVideoElement>) => { e.currentTarget.currentTime = start; e.currentTarget.play().catch(() => {}); }
    : undefined;

  return (
    <>
      <video
        ref={(el) => { a.current = el; if (videoRef) videoRef.current = el; }}
        className={className}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop={!crossfade && !start}
        onLoadedMetadata={toStart}
        onEnded={restart}
        playsInline
        preload={src ? 'auto' : 'none'}
        controls={reduced && controls}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        tabIndex={label ? undefined : -1}
      />
      {crossfade && (
        <video
          ref={(el) => { if (el && !b.current) el.style.opacity = '0'; b.current = el; }}
          className={className}
          src={second ? src : undefined}
          width={width}
          height={height}
          muted
          onLoadedMetadata={toStart}
          playsInline
          preload={second ? 'auto' : 'none'}
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </>
  );
};

interface ClipProps {
  /** Media key of a video, e.g. "wuppertal_fabric/4". */
  video: string;
  label: string;
  className?: string;
  /** Largest rendition to use; tiles on the home page do not need 2560 px. */
  max?: number;
  /** Show player controls when motion is reduced (not inside links). */
  controls?: boolean;
  /** Seconds to start at; the loop also returns here instead of to 0. */
  start?: number;
  /** Fade each loop into its beginning instead of cutting back to it. */
  fade?: boolean;
}

/**
 * Short silent loop. The server renders the poster only; the browser picks a rendition
 * for the box size, loads it when the clip comes near the viewport and plays it while visible.
 */
export const Clip: React.FC<ClipProps> = ({ video, label, className, max, controls = false, start, fade }) => {
  const v = getVideo(video);
  const ref = useRef<HTMLVideoElement | null>(null);
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // A clip that is not displayed yet has no size: it will fill the screen, so size it for that.
    const rect = el.getBoundingClientRect();
    const box = rect.width ? rect : { width: window.innerWidth, height: window.innerHeight };
    const rendered = Math.max(box.width, box.height * (v.width / v.height));
    const list = max ? { ...v, sources: v.sources.filter((s) => s.w <= max) } : v;
    const chosen = pickSource(list.sources.length ? list : v, rendered, box.height / box.width > 1.3);
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      setSrc(chosen);
    }, { rootMargin: '50% 0px' });
    near.observe(el);
    return () => near.disconnect();
  }, [video]);

  return (
    <LoopVideo
      videoRef={ref}
      className={className}
      src={src}
      poster={v.poster}
      width={v.width}
      height={v.height}
      start={start}
      label={label}
      controls={controls}
      fade={fade}
    />
  );
};
