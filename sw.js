/* Menu15 service worker: fresh pages and data first, saved copies when offline. */
// Phones that turned on alerts in the earlier site still get them through OneSignal
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (err) {}

const VERSION = 'menu15-v29';
const SHELL = ['/', '/menus', '/nearby', '/pros', '/offers', '/community', '/gallery', '/apartments', '/story', '/share', '/plans', '/tip', '/about', '/map', '/saved', '/offline',
  '/about.js', '/apartments.js', '/app-data.js', '/app.css', '/app.js', '/cards.js', '/community.js', '/daily.js', '/data/apartments.js', '/data/community.js', '/data/gallery.js', '/data/menus.js', '/data/places.js', '/data/pros.js', '/gallery.js', '/home.js', '/list.js', '/lp.js', '/map.js', '/more.js', '/offers.js', '/plans.js', '/pros.css', '/saved.js', '/share.js', '/site.js', '/small-print.js', '/story.js', '/street.js', '/tip.js', '/tools.css',
  '/img/menu15.svg', '/img/menu15-awning.svg', '/img/icon-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate';
  const isCode = url.origin === location.origin && /\.(js|css|webmanifest)$/.test(url.pathname);
  const isMedia = req.destination === 'image' || req.destination === 'font' || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (isPage || isCode) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(isCode ? url.origin + url.pathname : req, copy)); }
      return res;
    }).catch(() => caches.match(isCode ? url.origin + url.pathname : req, { ignoreSearch: isPage }).then(r => r || (isPage ? caches.match('/offline') : undefined))));
    return;
  }
  if (isMedia) {
    e.respondWith(caches.open(VERSION + '-media').then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') {
          c.put(req, res.clone());
          c.keys().then(k => { if (k.length > 120) c.delete(k[0]); });
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })));
  }
});
