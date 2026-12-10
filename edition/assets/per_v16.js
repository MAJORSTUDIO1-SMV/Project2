// per_v16.js (2026-12-05) — a period chooser for the edition bar (same buttons as masthead_v9.js #mast-per), so region AND period can be changed wherever they apply.
{
  const start = () => {
    const S = window.EditionState, R = window.RECEIPTS, dR = document.getElementById('dR'), dP = document.getElementById('dP');
    const boxes = document.querySelectorAll('.per-pick'); if (!S || !R || !boxes.length) return;
    const hasData = (region, pid) => { const b = R.by_period.find(x => x.region === region && x.period === pid); return !!(b && b.status === 'data'); };
    const render = () => boxes.forEach(nav => {
      nav.innerHTML = S.periods.map(p => `<button type="button" data-p="${p.id}" class="${p.id === S.period ? 'on' : ''}"${hasData(S.region, p.id) ? '' : ' disabled'}>${p.label}</button>`).join('<span class="mast__per-sep">·</span>');
    });
    boxes.forEach(nav => nav.addEventListener('click', e => { const b = e.target.closest('button[data-p]'); if (b && !b.disabled) S.setPeriod(b.dataset.p); }));
    render();
    const mo = new MutationObserver(render); [dR, dP].forEach(el => el && mo.observe(el, { childList: true, characterData: true, subtree: true }));
  };
  if (window.EditionState) start(); else window.addEventListener('load', start);
}
