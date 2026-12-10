// masthead_v9.js (2026-12-03) — the PERIOD is chosen in the masthead, from the start of the page;
// the REGION is chosen in the edition bar that appears at the Assize of Bread (edition_v9.html).
// Uses window.EditionState (edition_v9.js = copy of edition_v6.js) and mirrors region/years into the masthead.
{
  const nav = document.getElementById('mast-per');
  const dR = document.getElementById('dR'), dP = document.getElementById('dP'), dY = document.getElementById('dY');
  const S = window.EditionState, R = window.RECEIPTS;
  if (nav && S && R && dP) {
    const hasData = (region, pid) => { const b = R.by_period.find(x => x.region === region && x.period === pid); return !!(b && b.status === 'data'); };
    const render = () => {
      const cur = S.period, region = S.region;
      nav.innerHTML = '<span class="mast__per-k">Choose the period:</span> ' + S.periods.map(p => {
        const ok = hasData(region, p.id);
        return `<button type="button" data-p="${p.id}" class="${p.id === cur ? 'on' : ''}"${ok ? '' : ' disabled title="No prices printed in our sources for this period in this region"'}>${p.label} <small>${p.start}–${p.end}</small></button>`;
      }).join('<span class="mast__per-sep">·</span>');
      const mR = document.getElementById('m-R'), mY = document.getElementById('m-Y');
      if (mR && dR) mR.textContent = dR.textContent;
      if (mY && dY) mY.textContent = dY.textContent;
    };
    nav.addEventListener('click', e => {
      const b = e.target.closest('button[data-p]'); if (!b || b.disabled) return;
      S.setPeriod(b.dataset.p);
    });
    render();
    const mo = new MutationObserver(render);
    [dR, dP].forEach(el => mo.observe(el, { childList: true, characterData: true, subtree: true }));
  }
}
