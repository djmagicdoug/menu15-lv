// Serves every restaurant address (/r/<id>) with the menu page, keeping the address as typed,
// and keeps the emails people enter for limited offers.
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

// One entry per person in the PERK_EMAILS storage: the key is the address, the value lists the offers they opened
async function perkEmail(request, env) {
  if (request.method !== 'POST') return json(405, { saved: false });
  if (request.headers.get('origin') !== new URL(request.url).origin) return json(403, { saved: false });
  if (!env.PERK_EMAILS) return json(200, { saved: false });
  let body;
  try {
    const text = await request.text();
    if (text.length > 1000) return json(413, { saved: false });
    body = JSON.parse(text) || {};
  } catch { return json(400, { saved: false }); }
  const email = String(body.email || '').trim().toLowerCase(), code = String(body.code || '');
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[A-Z0-9]{3,24}$/.test(code)) return json(400, { saved: false });
  const old = await env.PERK_EMAILS.get(email, 'json');
  if (old && (old.offers.includes(code) || old.offers.length >= 200)) return json(200, { saved: true });
  const now = new Date().toISOString();
  await env.PERK_EMAILS.put(email, JSON.stringify({ first: old ? old.first : now, last: now, offers: [...(old ? old.offers : []), code] }));
  return json(200, { saved: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/perk-email') return perkEmail(request, env);
    if (url.pathname.startsWith('/r/') || url.pathname.startsWith('/gallery/')) {
      const page = url.pathname.startsWith('/r/') ? '/menu' : '/gallery';
      const res = await env.ASSETS.fetch(new Request(new URL(page, url.origin), request));
      return new Response(res.body, { status: res.status, headers: res.headers });
    }
    return env.ASSETS.fetch(request);
  }
};
