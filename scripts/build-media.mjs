// Builds web versions of the originals in media/ into public/media/ and writes content/media.json.
//
// Only media the site actually uses is published: a file is processed when its key
// (path inside media/, without extension, e.g. "wuppertal_fabric/1") appears as a string
// in content/ or components/. Everything else in media/ is ignored, so the folder can
// hold drafts, "_redux" versions and spare takes.
//
//   images (jpg/png/tif/webp) → AVIF + WebP at 800 / 1600 / 2800 px, blurred placeholder
//   videos (mov/mp4/m4v/webm) → H.264 MP4 at 1280 / 1920 / 2560 px (no audio, faststart) + poster
//
// Run with `npm run media`. Unchanged files are skipped.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'media');
const OUT = path.join(root, 'public/media');
const MANIFEST = path.join(root, 'content/media.json');

const WIDTHS = [800, 1600, 2800];
// Video renditions. CRF 21 keeps foliage, brick and water clean at full-screen sizes.
const VIDEO_TIERS = [
  { w: 1280, crf: 23 },
  { w: 1920, crf: 21 },
  { w: 2560, crf: 21 },
];
// Cloudflare Pages serves files up to 25 MiB; keep every rendition under that with some margin.
const MAX_BYTES = 24 * 1024 * 1024;
// Poster time (seconds) for clips that start playing later than t=0 (see `homeStart` in content/projects.ts).
const POSTER_AT = { 'wuppertal_fabric/4_2': 2 };
// Seconds cut from the start of a video when it is encoded (the original stays untouched).
// After changing a value, delete that video's files in public/media so it is encoded again.
// Where the upright 9:16 slice is centred, as a share of the film's width (default 0.5, the middle),
// for films whose subject sits off-centre.
const PORTRAIT_X = { 'wuppertal_fabric/5': 0.68 };
const TRIM_START = { 'wuppertal_fabric/1_2': 1 };
const IMAGE_EXT = /\.(jpe?g|png|tiff?|webp)$/i;
const VIDEO_EXT = /\.(mov|mp4|m4v|webm)$/i;

const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.name.startsWith('.') ? [] : e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])
    : [];

const keyOf = (file) => path.relative(SRC, file).normalize('NFC').replace(/\\/g, '/').replace(/\.[^.]+$/, '');
/** "könig_asperg_mp4_2k/König_Asperg_mp4_3_2k" → "koenig-asperg-mp4-2k/koenig-asperg-mp4-3-2k" */
const slug = (key) => key.split('/').map((part) => part.toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).join('/');
const fresh = (out, src) => fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs;
const plainUrl = (abs) => '/' + path.relative(path.join(root, 'public'), abs).replace(/\\/g, '/');
// A version from the file's mtime, so a re-encoded file gets a new URL and no cache serves the old one.
const url = (abs) => `${plainUrl(abs)}?v=${Math.round(fs.statSync(abs).mtimeMs / 1000).toString(36)}`;

// The site's source; a media key is "used" if it appears in it as a quoted string.
const source = [...walk(path.join(root, 'content')), ...walk(path.join(root, 'components'))]
  .filter((f) => /\.(ts|tsx)$/.test(f))
  .map((f) => fs.readFileSync(f, 'utf8').normalize('NFC'))
  .join('\n');
const isUsed = (key) => ["'", '"', '`'].some((q) => source.includes(q + key + q));

const old = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : { images: {}, videos: {} };
const manifest = { images: {}, videos: {} };
const written = new Set();

async function buildImage(file, key) {
  const base = path.join(OUT, slug(key));
  fs.mkdirSync(path.dirname(base), { recursive: true });

  const meta = await sharp(file).rotate().metadata();
  const width = meta.autoOrient?.width ?? meta.width;
  const height = meta.autoOrient?.height ?? meta.height;
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))];

  const entry = { width, height, avif: [], webp: [] };
  for (const w of widths) {
    for (const fmt of ['avif', 'webp']) {
      const out = `${base}-${w}.${fmt}`;
      written.add(out);
      if (!fresh(out, file)) {
        const img = sharp(file).rotate().resize({ width: w, withoutEnlargement: true });
        await (fmt === 'avif' ? img.avif({ quality: 62, effort: 6 }) : img.webp({ quality: 88, effort: 6, smartSubsample: true })).toFile(out);
      }
      entry[fmt].push({ w, src: url(out) });
    }
  }

  entry.placeholder = old.images[key]?.placeholder && fresh(`${base}-${widths[0]}.webp`, file)
    ? old.images[key].placeholder
    : 'data:image/webp;base64,' + (await sharp(file).rotate().resize(24).webp({ quality: 40 }).toBuffer()).toString('base64');

  manifest.images[key] = entry;
  if (width < 2400) console.warn(`  ! ${key} is only ${width}px wide — supply ≥2400px for sharp full-width display`);
}

const probe = (f) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
  '-show_entries', 'stream=width,height:format=duration', '-of', 'json', f]).toString());

function buildVideo(file, key) {
  const base = path.join(OUT, slug(key));
  fs.mkdirSync(path.dirname(base), { recursive: true });
  const src = probe(file);
  const srcW = src.streams[0].width;
  const tiers = VIDEO_TIERS.filter((t, i) => i === 0 || t.w <= srcW);

  const sources = [];
  for (const t of tiers) {
    const out = `${base}-${t.w}.mp4`;
    written.add(out);
    if (!fresh(out, file) || fs.statSync(out).size > MAX_BYTES) {
      const trim = TRIM_START[key] ? ['-ss', String(TRIM_START[key])] : [];
      // Very busy films (foliage, fine ornament) can outgrow the host's per-file limit: step the
      // quality down until the file fits.
      for (let crf = t.crf; ; crf += 1) {
        console.log(`         → ${t.w}px crf ${crf}`);
        execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...trim, '-i', file,
          '-vf', `scale=${t.w}:-2:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf),
          '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-g', '48', '-an', '-movflags', '+faststart', out]);
        if (fs.statSync(out).size <= MAX_BYTES || crf >= t.crf + 8) break;
      }
    }
    sources.push({ w: t.w, src: url(out), bytes: fs.statSync(out).size });
  }

  // Phones hold the film upright and see only a centre slice of it (object-fit: cover), so a
  // landscape file wastes most of its pixels there. This rendition is that slice, 9:16, at the
  // source's height up to 1920 (1080 × 1920 from 4K): a phone screen's own resolution where it is seen.
  const srcH = src.streams[0].height;
  // 1920 tall is a phone screen's own height in device pixels: taller only adds bytes.
  const ph = Math.min(1920, srcH - (srcH % 2));
  const pw = Math.round((ph * 9) / 16 / 2) * 2;
  const pout = `${base}-p${pw}.mp4`;
  written.add(pout);
  if (!fresh(pout, file)) {
    console.log(`         → ${pw}×${ph} upright`);
    const trim = TRIM_START[key] ? ['-ss', String(TRIM_START[key])] : [];
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...trim, '-i', file,
      '-vf', `crop=ih*9/16:ih:x='min(max(iw*${PORTRAIT_X[key] ?? 0.5}-ow/2\,0)\,iw-ow)':y=0,scale=${pw}:${ph}:flags=lanczos`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '22',
      '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-g', '48', '-an', '-movflags', '+faststart', pout]);
  }
  const portrait = { w: pw, h: ph, src: url(pout), bytes: fs.statSync(pout).size };

  // Poster: first frame (or the frame at POSTER_AT), so the crossfade into the playing video is seamless.
  const poster = `${base}-poster.webp`;
  written.add(poster);
  if (!fresh(poster, file)) {
    const frame = `${base}-poster.png`;
    const at = POSTER_AT[key] || TRIM_START[key] ? ['-ss', String(POSTER_AT[key] ?? TRIM_START[key])] : [];
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...at, '-i', file, '-frames:v', '1', '-vf', 'scale=1920:-2:flags=lanczos', frame]);
    execFileSync('cwebp', ['-quiet', '-q', '82', frame, '-o', poster]);
    fs.rmSync(frame);
  }
  const top = probe(`${base}-${tiers[tiers.length - 1].w}.mp4`);
  manifest.videos[key] = {
    sources,
    portrait,
    poster: url(poster),
    width: top.streams[0].width,
    height: top.streams[0].height,
    duration: Math.round(Number(top.format.duration) * 10) / 10,
  };
}

const files = walk(SRC);
const found = new Set();
for (const file of files) {
  const key = keyOf(file);
  if (!isUsed(key)) continue;
  found.add(key);
  if (IMAGE_EXT.test(file)) { console.log(`image  ${key}`); await buildImage(file, key); }
  else if (VIDEO_EXT.test(file)) { console.log(`video  ${key}`); buildVideo(file, key); }
}

// Remove generated files whose source is gone or no longer used.
for (const f of walk(OUT)) if (!written.has(f)) fs.rmSync(f);

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`\n${Object.keys(manifest.images).length} images, ${Object.keys(manifest.videos).length} videos → content/media.json`);
