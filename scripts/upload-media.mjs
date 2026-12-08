// Uploads public/media (made by `npm run media`) to the Cloudflare R2 bucket the site reads its films and photos from.
//   npm run media:upload                 every file
//   npm run media:upload -- rastatt      only files whose path contains "rastatt"
// Needs `npx wrangler login` once. Bucket name: R2_BUCKET env, default "metaforma-media".
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve('public/media');
const BUCKET = process.env.R2_BUCKET || 'metaforma-media';
const filter = (process.argv[2] || '').toLowerCase();
const TYPES = { mp4: 'video/mp4', webm: 'video/webm', avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
  d.isDirectory() ? walk(path.join(dir, d.name)) : d.name.startsWith('.') ? [] : [path.join(dir, d.name)]);

const files = walk(ROOT).filter((f) => f.toLowerCase().includes(filter));
console.log(`Uploading ${files.length} files to r2://${BUCKET}`);
files.forEach((file, i) => {
  const key = path.relative(ROOT, file).split(path.sep).join('/');
  const type = TYPES[path.extname(file).slice(1).toLowerCase()] || 'application/octet-stream';
  console.log(`[${i + 1}/${files.length}] ${key}`);
  execFileSync('npx', ['wrangler', 'r2', 'object', 'put', `${BUCKET}/${key}`, '--file', file,
    '--content-type', type, '--cache-control', 'public, max-age=604800', '--remote'], { stdio: ['ignore', 'ignore', 'inherit'] });
});
console.log('Done.');
