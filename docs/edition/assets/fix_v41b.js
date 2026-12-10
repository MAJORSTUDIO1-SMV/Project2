// fix_v41b.js (2026-12-08) · quick fixes over v41 (Sara): (1) the period menu of the sticky bar was empty (options had no text): fill it with the period labels; (2) "Not worth a Continental": title as in v40 and one short explainer instead of four boxes (no figures that still need a source); (3) its bill caption and source line go into "+ Notes".
(() => {
  const S = () => window.EditionState;
  function labelPeriods() {
    const sel = document.getElementById('bar-period'); const st = S(); if (!sel || !st || !st.periods) return;
    [...sel.options].forEach(o => { const p = st.periods.find(x => x.id === o.value); const t = p && (p.label || p.years || p.id); if (t && o.textContent.trim() !== t) o.textContent = t; });
  }
  function continental() {
    const m = document.getElementById('money'); if (!m || m.hidden) return;
    const k = m.querySelector('.mc-kick'); if (k && !k.dataset.fx) { k.dataset.fx = 1; k.innerHTML = 'Not worth a <i>Continental</i>'; }
    const b = m.querySelector('.continental-blocks'); if (b && !b.dataset.fx) { b.dataset.fx = 1;
      b.innerHTML = '<p class="cont-lead">Congress paid for the war by printing paper dollars, with no silver behind them. The more it printed, the less each paper dollar was worth: by 1781 it took <b>hundreds of paper dollars</b> to buy one silver dollar. Hence the saying, <i>“not worth a Continental.”</i></p>'; }
  }
  function moneyNotes() {
    const m = document.getElementById('money'); if (!m) return;
    const cap = m.querySelector(':scope .mn-cap'), src = m.querySelector(':scope .mn-src');
    if (!cap && !src) return;
    const d = document.createElement('details'); d.className = 'notes-toggle mn-notes';
    d.innerHTML = '<summary>Notes</summary><div class="notes-content"></div>';
    const c = d.querySelector('.notes-content');
    (src || cap).before(d);
    [cap, src].forEach(p => { if (p) { p.classList.remove('mn-cap', 'mn-src'); p.classList.add('mn-note-p'); c.appendChild(p); } });
  }
  // (4) money_v41 dropped the colonial five-pound bills of v40 (Pennsylvania £5 in Mid-Atlantic, Virginia £5 in South, colonial only): put them back after "One pound", values = 5 × that state's pound.
  const FIVE = { 'Mid-Atlantic': ['Pennsylvania', 'bill_pennsylvania_5l_v1.png', 90], 'South': ['Virginia', 'bill_virginia_5l_v1.png', 72] };  // pence per dollar: Pennsylvania 7s 6d, Virginia 6s (same rates as money_v40)
  function fivePounds() {
    const st = S(); if (!st || st.period !== 'colonial' || !FIVE[st.region]) return;
    const grid = document.querySelector('#money-coins .coins'); if (!grid) return;
    const [state, img, rate] = FIVE[st.region], name = state + ' five pounds';
    if ([...grid.querySelectorAll('h4')].some(h => h.textContent.trim() === name)) return;
    const pound = [...grid.querySelectorAll('.coin')].find(c => (c.querySelector('h4') || {}).textContent === 'One pound'); if (!pound) return;
    const usd5 = 1200 / rate;
    const dollar = [...grid.querySelectorAll('.coin')].find(c => (c.querySelector('h4') || {}).textContent === 'Spanish silver dollar');
    const card = pound.cloneNode(true);
    card.querySelector('.mc-img').innerHTML = `<img src="assets/money/${img}" alt="">`;
    card.querySelector('h4').textContent = name;
    card.querySelector('.then').innerHTML = '$' + usd5.toFixed(2) + '<small>then</small>';
    const now = card.querySelector('.now'), dn = dollar && dollar.querySelector('.now'), nums = dn && dn.firstChild ? dn.firstChild.textContent.match(/\d[\d,]*/g) : null;
    if (nums) now.innerHTML = '≈ ' + nums.map(n => '$' + Math.round(usd5 * parseFloat(n.replace(/,/g, ''))).toLocaleString('en-US')).join('–') + '<small>today</small>';
    card.querySelector('.notes-content').innerHTML = `<p class="mc-what">Paper money of the colony, at its face value.</p><div class="mc-rates"><p>${state}: £5 = $${usd5.toFixed(2)}</p></div>`;
    pound.after(card);
  }
  // (5) Bread, "Flour, a barrel" box: show only the flour price of the notice on the right pan; the change (before → now, %) opens from a small arrow.
  function flourBox() {
    document.querySelectorAll('#bread .side').forEach(bx => {
      const k = bx.querySelector('.k'), v = bx.querySelector('.v');
      if (!k || !v || k.textContent.trim() !== 'Flour, a barrel' || v.dataset.fx) return;
      const txt = v.textContent.trim(), parts = txt.split('→');
      if (parts.length !== 2) { v.dataset.fx = 1; return; }
      const before = parts[0].trim(), rest = parts[1].trim(), m = rest.match(/^(.*?)\s*([▲▼]\s*[\d.]+%)?$/);
      const now = m ? m[1].trim() : rest, chg = m && m[2] ? m[2] : '';
      v.dataset.fx = 1;
      v.innerHTML = now + ` <details class="fx-chg"><summary title="Compare with the notice before">compare</summary><span>before: ${before}${chg ? ` · <span class="up">${chg}</span>` : ''}</span></details>`;
    });
  }
  const run = () => { labelPeriods(); continental(); moneyNotes(); fivePounds(); flourBox(); };
  const start = () => { run(); new MutationObserver(run).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
