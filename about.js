/* A link to one part of "Be part of it", such as about#shops, opens that part. */
const openPart = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', openPart); openPart();
