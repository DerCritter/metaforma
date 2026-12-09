// Cloudflare Pages Function for "/" only: first-time visitors whose browser asks for German or Spanish
// are sent to /de or /es. A language picked in the menu is remembered (cookie "lang") and always wins.
// Search engines are never redirected, so each language keeps its own indexed URL.
const HOME = { de: '/de', es: '/es' };
const BOTS = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse/i;

export const onRequestGet = async ({ request, next }) => {
  const ua = request.headers.get('user-agent') || '';
  if (BOTS.test(ua)) return next();

  const chosen = /(?:^|;\s*)lang=(en|de|es)\b/.exec(request.headers.get('cookie') || '')?.[1];
  let lang = chosen;
  if (!lang) {
    // Accept-Language, best first: "de-DE,de;q=0.9,en;q=0.8" → de
    const prefs = (request.headers.get('accept-language') || '')
      .split(',')
      .map((part) => {
        const [tag, q] = part.trim().split(';q=');
        return { lang: tag.slice(0, 2).toLowerCase(), q: q ? parseFloat(q) : 1 };
      })
      .sort((a, b) => b.q - a.q);
    lang = prefs.find((p) => ['en', 'de', 'es'].includes(p.lang))?.lang;
  }

  const target = HOME[lang];
  if (!target) {
    const res = await next();
    const out = new Response(res.body, res);
    out.headers.append('Vary', 'Accept-Language, Cookie');
    return out;
  }
  const url = new URL(request.url);
  url.pathname = target;
  return new Response(null, { status: 302, headers: { Location: url.toString(), Vary: 'Accept-Language, Cookie', 'Cache-Control': 'private, no-store' } });
};
