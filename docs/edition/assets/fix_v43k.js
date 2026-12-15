// fix_v43k.js (2026-12-14, Claude chat) · Sara: the period list was empty and the region legend squares could not be clicked.
// Cause (old, since v22): per_v16.js and top_v24.js start on window "load" only if EditionState already exists; the engine waits for the map
// files (d3.json from the CDN), so on a slower load EditionState appears AFTER "load" and those two never started. This waits for the engine,
// then draws the period buttons, marks the region in the legend, writes the dateline, and keeps them up to date. Clicks use delegation.
(() => {
  const go = (tries = 0) => {
    const S = window.EditionState, R = window.RECEIPTS;
    if (!S || !R || !S.periods || typeof S.setPeriod !== 'function') { if (tries < 300) setTimeout(() => go(tries + 1), 100); return; }
    const has = (r, p) => { const b = R.by_period.find(x => x.region === r && x.period === p); return !!(b && b.status === 'data'); };
    const render = () => {
      document.querySelectorAll('.per-pick').forEach(nav => {
        const html = S.periods.map(p => `<button type="button" data-p="${p.id}" class="${p.id === S.period ? 'on' : ''}"${has(S.region, p.id) ? '' : ' disabled'}>${p.label}</button>`).join('<span class="mast__per-sep">·</span>');
        if (nav.innerHTML !== html) nav.innerHTML = html;
      });
      const leg = document.getElementById('maplegend');
      if (leg) leg.querySelectorAll('li[data-r]').forEach(li => li.classList.toggle('on', li.dataset.r === S.region));
      const p = S.periods.find(x => x.id === S.period), dl = document.getElementById('dl-ed');
      if (dl && p) { const t = `${S.region} Edition · ${p.label}, ${p.start}–${p.end}`; if (dl.textContent !== t) dl.textContent = t; }
    };
    if (!window.__fixV43k) {
      window.__fixV43k = true;
      document.addEventListener('click', e => {
        const b = e.target.closest('.per-pick button[data-p]');
        if (b && !b.disabled && b.dataset.p !== S.period) S.setPeriod(b.dataset.p);
        const li = e.target.closest('#maplegend li[data-r]');
        if (li && li.dataset.r !== S.region) S.setRegion(li.dataset.r);
      });
      ['setRegion', 'setPeriod', 'updateEdition'].forEach(k => {
        const f = S[k]; if (typeof f !== 'function' || f.__v43k) return;
        const w = function (...a) { const r = f.apply(this, a); setTimeout(render, 0); return r; }; w.__v43k = true; S[k] = w;
      });
      setInterval(render, 1000); // cheap safety net: only writes when something changed
    }
    render();
  };
  go();
})();
