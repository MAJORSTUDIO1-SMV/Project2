// fix_v41c.js (2026-12-09) · map region names: they were large (34px) and overlapped each other and the Britain box. Smaller (22px), moved to the sea beside their region, with a paper halo.
(() => {
  const POS = { 'New England': [468, 182], 'Mid-Atlantic': [392, 214], 'South': [318, 300] };
  function fix() {
    document.querySelectorAll('#map text.rl[data-r]').forEach(t => {
      const p = POS[t.dataset.r]; if (!p || t.dataset.fx) return;
      t.dataset.fx = 1; t.setAttribute('x', p[0]); t.setAttribute('y', p[1]); t.setAttribute('font-size', 22); t.setAttribute('text-anchor', 'start');
    });
  }
  const start = () => { fix(); const m = document.getElementById('map'); if (m) new MutationObserver(fix).observe(m, { childList: true, subtree: true }); };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
