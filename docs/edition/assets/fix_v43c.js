// fix_v43c.js (2026-12-09, Claude chat) · Bread "Price fixed by law" box: "the same in every notice" was written for every city, but in some notices the price changes (Alexandria 36¢ → 38¢). It now reads "in this notice".
(() => {
  const fix = () => document.querySelectorAll('#bread .bt .side .s, #bread-detail .side .s').forEach(s => { if (/the same in every notice/.test(s.textContent)) s.textContent = 'in this notice'; });
  const start = () => { fix(); ['bread', 'bread-detail'].forEach(id => { const r = document.getElementById(id); if (r) new MutationObserver(fix).observe(r, { childList: true, subtree: true }); }); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
  addEventListener('load', fix);
})();
