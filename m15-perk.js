/* Menu15 everyday perk box, shared by restaurant pages, the menu pop-up and Nearby.
   A perk or offer is { title, details, code, who }. Plain text still works and shows without a code.
   Everyday perks show their code straight away. For a one-time or limited offer add "limited": true, and the code
   shows after an email. Optional "ends": "2027-01-31" shows the last day; after it the offer is hidden (m15-street.js).
   Emails go to Menu15 only (worker.js, /api/perk-email), never to the business, and only on the live site.
   Code pattern: one word from the business name plus 702 (SLICE702). One code per business. */
window.M15Perk = (function () {
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  // Turn SAVING on once the privacy policy covers these emails, and add the PERK_EMAILS storage in wrangler.jsonc.
  // Until then the live site never asks: limited offers show their code like everyday perks. Test links still show the box.
  var SAVING = false;
  var LIVE = location.hostname === 'lv.menu15.com';
  var MAIL = '<a href="mailto:support@sixcrd.com?subject=Menu15%20email%20opt-out">support@sixcrd.com</a>';
  var NOTE = 'Only Menu15 keeps your email. We never share it with businesses, and we may send you one email a month. Opt out any time at ' + MAIL + '.' +
    (LIVE ? '' : ' <b>Test site: nothing is saved.</b>');
  var n = 0, seen = {};
  function key(p) { return 'm15perk:' + p.code; }
  function unlocked(p) { if (seen[p.code]) return true; try { return localStorage.getItem(key(p)) === '1'; } catch (e) { return false; } }
  function day(d) { return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); }
  function codeBox(code) { return '<div class="c" tabindex="-1"><span>Give this code</span><b>' + esc(code) + '</b></div>'; }
  function form(p) {
    var id = 'm15pk-' + (++n);
    return '<form class="ef" data-code="' + esc(p.code) + '"><label for="' + id + '">Enter your email to see the code</label>' +
      '<span class="r"><input id="' + id + '" type="email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required aria-describedby="' + id + 'n"><button type="submit">Show code</button></span>' +
      '<small id="' + id + 'n">' + NOTE + '</small></form>';
  }
  // A perk can be on the page twice (phone and laptop spots), so open every copy of it at once
  document.addEventListener('submit', function (e) {
    var f = e.target.closest && e.target.closest('.m15pk .ef'); if (!f) return;
    e.preventDefault();
    var code = f.getAttribute('data-code'), box = f.parentNode;
    // The code always shows, even if saving fails: someone may be standing at the counter
    if (LIVE && SAVING) fetch('/api/perk-email', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: f.elements.email.value, code: code }) }).catch(function () {});
    seen[code] = true;
    try { localStorage.setItem(key({ code: code }), '1'); } catch (err) {}
    Array.prototype.forEach.call(document.querySelectorAll('.m15pk .ef'), function (o) { if (o.getAttribute('data-code') === code) o.outerHTML = codeBox(code); });
    var c = box.querySelector('.c'); if (c) c.focus();
  });
  var st = document.createElement('style');
  st.textContent = '.m15pk{margin:0 0 12px;padding:14px;background:#fff4e5;border:1px dashed #e0a526;border-radius:10px;color:#1E2930;text-align:left;font:15px/1.5 Lato,system-ui,sans-serif}' +
    '.m15pk .k{display:flex;justify-content:space-between;gap:10px;font:700 13px/1.4 Montserrat,system-ui,sans-serif;color:#8a5a00}' +
    '.m15pk .t{display:block;margin:5px 0 2px;font:700 17px/1.25 Montserrat,system-ui,sans-serif}' +
    '.m15pk p{margin:0}' +
    '.m15pk .c{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;padding:9px 12px;background:#fff;border:1px solid #ecd3a0;border-radius:9px;font-size:14.5px}' +
    '.m15pk .c b{font:800 19px/1.3 Montserrat,system-ui,sans-serif;letter-spacing:.5px;color:#1E2930}' +
    '.m15pk .c:focus{outline:none}' +
    '.m15pk .ef{margin-top:10px}.m15pk .ef label{display:block;margin-bottom:6px;font-weight:700}' +
    '.m15pk .ef .r{display:flex;flex-wrap:wrap;gap:8px}' +
    '.m15pk .ef input{flex:1 1 170px;min-width:0;height:46px;box-sizing:border-box;padding:0 12px;border:1.5px solid #7D8D97;border-radius:8px;background:#fff;color:#1E2930;font:16px Lato,system-ui,sans-serif}' +
    '.m15pk .ef button{flex:0 0 auto;height:46px;padding:0 16px;border:0;border-radius:8px;background:#17365D;color:#fff;font:700 14.5px Montserrat,system-ui,sans-serif;cursor:pointer}' +
    '.m15pk .ef input:focus-visible,.m15pk .ef button:focus-visible{outline:3px solid #176B87;outline-offset:2px}' +
    '.m15pk .ef small{display:block;margin-top:7px;font-size:13px;line-height:1.45;color:#566570}.m15pk .ef small a{color:#176B87}';
  document.head.appendChild(st);
  return function (p) {
    if (!p) return '';
    if (typeof p === 'string') p = { title: p };
    return '<div class="m15pk"><div class="k"><span>' + (p.limited ? 'Limited offer' : 'Everyday perk') + '</span><span>' + esc(p.who || (p.limited ? 'One per person' : 'For everyone')) + '</span></div>' +
      '<strong class="t">' + esc(p.title) + '</strong>' + (p.ends ? '<p><b>Ends ' + day(p.ends) + '.</b></p>' : '') + (p.details ? '<p>' + esc(p.details) + '</p>' : '') +
      (p.code ? (p.limited && (SAVING || !LIVE) && !unlocked(p) ? form(p) : codeBox(p.code)) : '') + '</div>';
  };
})();
