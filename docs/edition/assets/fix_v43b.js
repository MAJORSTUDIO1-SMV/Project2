// fix_v43b.js (2026-12-09, Claude chat) · Bread main view (Sara): new intro (the price could change too, so no "It never changed"); the empty "flour / per barrel" label under the balance is removed and the balance drawing is cropped to the scale, so the penny comparison and the loaf row move up.
(() => {
  const INTRO = 'The law set the price and weight of bread according to the price of flour, and bakers were bound to follow it. Most often the price stayed put and the <i>weight</i> moved: when flour got dearer, the same money bought a smaller loaf.';
  const fix = () => {
    const root = document.getElementById('bread'); if (!root) return;
    const intro = root.querySelector('.bb-intro');
    if (intro && !intro.dataset.v43) { intro.innerHTML = INTRO; intro.dataset.v43 = '1'; }
    root.querySelectorAll('.scale svg').forEach(svg => {
      if (svg.dataset.v43) return;
      svg.querySelectorAll('text').forEach(t => { const y = +t.getAttribute('y'); if (y >= 290) t.remove(); });
      try {
        const bb = svg.getBBox(); const vb = svg.viewBox.baseVal;
        const bottom = Math.min(vb.y + vb.height, bb.y + bb.height + 6);
        if (bb.height > 0) svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.width} ${bottom - vb.y}`);
      } catch (e) {}
      svg.dataset.v43 = '1';
    });
  };
  const start = () => {
    fix();
    const root = document.getElementById('bread'); if (!root) return;
    new MutationObserver(fix).observe(root, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
  addEventListener('load', fix);
})();
