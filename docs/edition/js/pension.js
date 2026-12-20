// pension.js · IV · The Pension
// edition_v45 (2026-12-20): joined from the files below, in this order. The original files are kept in viz/assets/.

// ======================================================================
// from pension_v40.js
// ======================================================================
// pension_v40.js (2026-12-08) = pension_v38.js + v40 changes:
// - Every wound mark same style as Daniel Horn's (filled red circle with ring)
// - Starr's label "several wounds, places not stated" appears once
// - Move note "Wounds and fractions as written..." into "+ Notes" (still visible)
// - "↑ Change region or period" link at bottom right
{
  const SOLDIERS = [
   {
    "name": "Daniel Horn",
    "state": "NH",
    "rank": "Sergeant",
    "img": "sergeant",
    "quote": "Wounded in his arm in the battle at Hubbardtown, and was made prisoner by the British, and carried back to Ticonderoga, where he was put under the care of a surgeon, who pronounced his wound incurable, and would have taken the arm off, but attempted a cure without it; that in the course of the fifteen months he remained a prisoner, the surgeon took out fourteen pieces of bone from said wound…",
    "frac": "One-third",
    "usd_year": 20.0,
    "usd_month": 1.67,
    "link": "https://catalog.archives.gov/id/54922804?objectPage=4",
    "marks": [
     [
      0.35,
      0.35,
      "left",
      "arm"
     ]
    ]
   },
   {
    "name": "Oswald Kesselbach",
    "state": "PA",
    "rank": "Private",
    "img": "private",
    "quote": "Wounded in action with a part of the British troops in the year 1778, with three bayonet wounds in his private parts, and five in his back; that he was then put into the military hospital at Trenton, and afterwards, discharged by his commanding officer as unfit for duty…",
    "frac": "One-half",
    "usd_year": 30.0,
    "usd_month": 2.5,
    "link": "https://catalog.archives.gov/id/196109580?objectPage=3",
    "marks": [
     [
      0.56,
      0.63,
      "",
      "groin ×3"
     ],
     [
      0.56,
      0.45,
      "",
      "back ×5"
     ]
    ],
    "note": "+ 5 in the back, not shown"
   },
   {
    "name": "Thomas Starr",
    "state": "CT",
    "rank": "Captain",
    "img": "captain",
    "quote": "Wounded by a party of British horse, very badly, at the time when Danbury was burnt by the enemy",
    "frac": "One-third",
    "usd_year": 80.0,
    "usd_month": 6.67,
    "link": "https://catalog.archives.gov/id/144250938?objectPage=3",
    "marks": [
     [
      0.45,
      0.35,
      "",
      "several wounds, places not stated"
     ],
     [
      0.55,
      0.45,
      "",
      ""
     ],
     [
      0.50,
      0.55,
      "",
      ""
     ]
    ]
   }
  ];
  const IMG = { 'meat': 'meat', 'maize': 'maize', 'beans/peas': 'beans', 'butter': 'butter', 'soap': 'soap', 'candles': 'candles', 'lamp oil': 'lamp_oil', 'fuel (firewood)': 'firewood' };
  const ORDER = ['maize', 'beans/peas', 'meat', 'butter', 'soap', 'candles', 'lamp oil', 'fuel (firewood)'];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const usd = v => '$' + Number(v).toFixed(2);
  const short = q => { const w = q.split(/\s+/); return w.length > 26 ? w.slice(0, 26).join(' ') + '…' : q; };
  const box = document.getElementById('pl');
  const baskets = n => { const full = Math.floor(n), part = n - full, out = [];
    for (let i = 0; i < full; i++) out.push('<span class="pl-b"><img src="assets/eng/eng_basket_v1.png" alt=""></span>');
    if (part > 0.005) out.push(`<span class="pl-b pl-b--part"><img class="pl-ghost" src="assets/eng/eng_basket_v1.png" alt=""><span class="pl-cut" style="width:${(part * 100).toFixed(0)}%"><img src="assets/eng/eng_basket_v1.png" alt=""></span></span>`);
    return out.join(''); };
  const render = () => {
    const S = window.EditionState, P = window.PENSIONS; if (!box) return;
    const rows = (S && P && P.regions[S.region] && P.regions[S.region][S.period]) || [];
    const basket = rows.find(x => x.kind === 'basket' && (x.status === 'ok' || x.status === 'estimated'));
    const goods = rows.filter(x => x.kind === 'good').sort((a, b) => ORDER.indexOf(a.item) - ORDER.indexOf(b.item));
    const dR = document.getElementById('dR'), dP = document.getElementById('dP'), edn = (dR ? dR.textContent : '') + ' · ' + (dP ? dP.textContent : '');
    box.innerHTML = `
      <div class="pl-unit">
        <div class="pl-unit__b"><img src="assets/eng/eng_basket_v1.png" alt="A basket of goods"></div>
        <div class="pl-unit__t"><p class="pl-k">The measure · ${esc(edn)}</p>
          <p class="pl-unit__h">One basket = a year of bare necessities for a family of three</p>${basket && basket.place_label ? `<p class="pl-place">${esc(basket.note || basket.place_label)}</p>` : ''}
          <div class="pl-goods">${goods.map(g => `<span class="pl-g${g.status === 'ok' ? '' : g.status === 'estimated' ? ' pl-g--est' : ' pl-g--off'}" title="${esc(g.price_source || g.note || '')}">${IMG[g.item] ? `<img src="assets/basket/basket_${IMG[g.item]}_v1.png" alt="">` : ''}<b>${esc(g.item.replace(' (firewood)', ''))}</b><i>${g.status === 'ok' ? usd(g.family_cost_usd_per_year) : g.status === 'estimated' ? 'est. ' + usd(g.family_cost_usd_per_year) : '—'}</i></span>`).join('')}</div></div>
        <div class="pl-unit__p"><span>cost a year, with rent</span><b>${basket ? usd(basket.family_cost_usd_per_year) : '—'}</b>${basket && basket.status === 'estimated' ? `<span class="pl-est">${esc(String(basket.estimated_share_pct))}% estimated</span>` : ''}</div>
      </div>
      <h3 class="pl-ret">A Return of Invalid Pensioners</h3>
      <p class="pl-ret__d">Three men disabled in the Revolution, as written in the printed lists, and what their pensions bought in a year in this edition.</p>
      <div class="pl-tab">
        <div class="pl-hd"><span>The man</span><span>His wound, as written</span><span>His pension</span><span>Baskets it bought a year</span></div>
        ${SOLDIERS.map(s => { const n = basket ? s.usd_year / basket.family_cost_usd_per_year : null;
          // v40: All marks use the same style (filled red circle with ring) - pb-m class
          const marks = s.marks.map(([x, y, side, lab]) => `<span class="pb-m" style="left:${x * 100}%;top:${y * 100}%" title="${esc(lab)}"></span>`).join('');
          const noteHtml = s.note ? `<p class="pl-note" style="font-size:12px;color:var(--ink-2);margin-top:4px;font-style:italic;">${esc(s.note)}</p>` : '';
          // v40: Wound description - for Starr, show "several wounds, places not stated" only once
          let woundDesc = s.marks.length ? s.marks.map(m => esc(m[3])).filter(Boolean).join(' · ') : 'place of wounds not stated';
          if (s.name === 'Thomas Starr') {
            woundDesc = 'several wounds, places not stated';
          }
          return `<div class="pl-row">
            <div class="pl-man"><div class="pl-fig"><img src="assets/pension/rank_${s.img}_v2.png" alt="">${marks}</div>
              <div><p class="pl-rank">${esc(s.rank)}</p><p class="pl-name">${esc(s.name)}</p><p class="pl-st">${esc(s.state)}</p>${noteHtml}</div></div>
            <div class="pl-q"><p class="pl-where">${woundDesc}</p><p>“${esc(short(s.quote))}”</p><a href="${esc(s.link)}" target="_blank" rel="noopener">Read the file ›</a></div>
            <div class="pl-pen"><p class="pl-frac">${esc(s.frac)}</p><p class="pl-usd">$${s.usd_year.toFixed(0)}</p><p class="pl-yr">a year</p></div>
            <div class="pl-bk">${n === null ? '<p class="small">No basket for this edition.</p>' : `<div class="pl-bs">${baskets(n)}</div><p class="pl-n"><b>${n.toFixed(2)}</b> baskets${n < 1 ? ', not even one family' : n < 1.05 ? ' — barely one family' : ''}</p>`}</div>
          </div>`; }).join('')}
      </div>
      <a class="section-backlink" href="#b3-ed" role="button" tabindex="0">↑ Change region or period</a>`;
  };
  const start = () => { render(); const dR = document.getElementById('dR'), dP = document.getElementById('dP');
    const mo = new MutationObserver(render); [dR, dP].forEach(el => el && mo.observe(el, { childList: true, characterData: true, subtree: true })); };
  if (window.EditionState) start(); else window.addEventListener('load', start);
};
