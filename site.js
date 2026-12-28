/* Saves pages for offline use, and counts taps (no personal data). */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
document.addEventListener('click', e => {
  if (!window.gtag) return;
  const tile = e.target.closest('[data-id]');
  if (tile) gtag('event', 'listing_open', { listing: tile.dataset.id });
  const a = e.target.closest('a[href]'); if (!a) return;
  const h = a.getAttribute('href'), label = a.textContent.trim().slice(0, 60);
  const name = /^tel:/.test(h) ? 'call_click' : /^sms:/.test(h) ? 'text_click' : /^mailto:/.test(h) ? 'email_click' : /\/maps\/dir\//.test(h) ? 'directions_click'
    : /^plans/.test(h) ? 'plans_click' : /order/i.test(label) ? 'order_click' : /reserv/i.test(label) ? 'reservation_click' : /^https?:/.test(h) ? 'outbound_click' : '';
  if (name) gtag('event', name, { link_text: label });
}, true);
