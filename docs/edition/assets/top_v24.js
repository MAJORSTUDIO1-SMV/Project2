// top_v24.js (2026-12-06) = top_v22.js + writes the page scale to --zf so the open-detail box (zoom_v9) fits the window on any screen (Sara: receipt / bread detail did not scroll to the end).
// top_v22.js (2026-12-06) — no menus at the top any more: the region is chosen on the map or its legend, the period in the edition bar beside it (per_v16.js).
// Marks the region in the legend, writes the dateline, and scales the 1500px page to the window.
{
  const fit = () => { const z = (window.innerWidth / 1500).toFixed(3); document.documentElement.style.zoom = z; document.documentElement.style.setProperty('--zf', z); };
  fit(); window.addEventListener('resize', fit);
  const start = () => {
    const S = window.EditionState; if (!S) return;
    const dR = document.getElementById('dR'), dP = document.getElementById('dP'), leg = document.getElementById('maplegend'), dl = document.getElementById('dl-ed');
    if (leg) leg.addEventListener('click', e => { const li = e.target.closest('li[data-r]'); if (li) S.setRegion(li.dataset.r); });
    const all = () => {
      if (leg) leg.querySelectorAll('li').forEach(li => li.classList.toggle('on', li.dataset.r === S.region));
      const p = S.periods.find(x => x.id === S.period);
      if (dl && p) dl.textContent = `${S.region} Edition · ${p.label}, ${p.start}–${p.end}`;
    };
    all();
    const mo = new MutationObserver(all); [dR, dP].forEach(el => el && mo.observe(el, { childList: true, characterData: true, subtree: true }));
  };
  if (window.EditionState) start(); else window.addEventListener('load', start);
}
