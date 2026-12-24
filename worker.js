// Serves every restaurant address (/r/<id>) with the menu page, keeping the address as typed.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/r/') || url.pathname.startsWith('/gallery/')) {
      const page = url.pathname.startsWith('/r/') ? '/menu' : '/gallery';
      const res = await env.ASSETS.fetch(new Request(new URL(page, url.origin), request));
      return new Response(res.body, { status: res.status, headers: res.headers });
    }
    return env.ASSETS.fetch(request);
  }
};
