/* Menu15 everyday perk box, shared by restaurant pages, the menu pop-up and Nearby.
   A perk or offer is { title, details, code, who }. Plain text still works and shows without a code.
   Code pattern: one word from the business name plus 702 (SLICE702). One code per business. */
window.M15Perk = (function () {
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  var st = document.createElement('style');
  st.textContent = '.m15pk{margin:0 0 12px;padding:14px;background:#fff4e5;border:1px dashed #e0a526;border-radius:10px;color:#1E2930;text-align:left;font:15px/1.5 Lato,system-ui,sans-serif}' +
    '.m15pk .k{display:flex;justify-content:space-between;gap:10px;font:700 13px/1.4 Montserrat,system-ui,sans-serif;color:#8a5a00}' +
    '.m15pk .t{display:block;margin:5px 0 2px;font:700 17px/1.25 Montserrat,system-ui,sans-serif}' +
    '.m15pk p{margin:0}' +
    '.m15pk .c{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;padding:9px 12px;background:#fff;border:1px solid #ecd3a0;border-radius:9px;font-size:14.5px}' +
    '.m15pk .c b{font:800 19px/1.3 Montserrat,system-ui,sans-serif;letter-spacing:.5px;color:#1E2930}';
  document.head.appendChild(st);
  return function (p) {
    if (!p) return '';
    if (typeof p === 'string') p = { title: p };
    return '<div class="m15pk"><div class="k"><span>Everyday perk</span><span>' + esc(p.who || 'For everyone') + '</span></div>' +
      '<strong class="t">' + esc(p.title) + '</strong>' + (p.details ? '<p>' + esc(p.details) + '</p>' : '') +
      (p.code ? '<div class="c"><span>Give this code</span><b>' + esc(p.code) + '</b></div>' : '') + '</div>';
  };
})();
