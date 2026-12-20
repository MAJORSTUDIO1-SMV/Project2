// bread.js · III · The Assize of Bread: the balance, the loaf row, the detail box, and their text and layout fixes
// edition_v45 (2026-12-20): joined from the files below, in this order. The original files are kept in viz/assets/.

// ======================================================================
// from bread_balance_v41.js
// ======================================================================
// bread_balance_v41.js (2026-12-08) = bread_balance_v40.js + v41 changes:
// - Bread main view: ALL in dollars (oz for one cent)
// - Top left box: "Price fixed by law: one loaf ≈ X¢" (notice's fixed price converted)
// - Top right box: "Flour, a barrel: $A → $B ▲/▼ n%" (two notices on balance)
// - Intro: "The government fixed the price of a loaf by law. It never changed. What changed was the weight: when flour got dearer, the same money bought a smaller loaf."
// - Over each pan: ONLY date and weight ("4.0 oz for one cent")
// - Verdict: "One cent bought n% more/less bread" (keep)
// - Remove small line under verdict (oz→oz, flour→flour)
// - Replace line chart with ROW OF LOAVES: one per notice in date order, size proportional to oz for one cent (exaggerated), oz value above, years under row
// - Estimated loaves paler (loaf_sara_est_v1.png)
// - Two loaves on balance marked with red dot
// - Clicking a loaf puts it on balance against the one before
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- configuration ----------
  const REGIONS = [
    { id: 'new-england', label: 'New England', cities: ['Boston', 'Portland', 'Newport'] },
    { id: 'mid-atlantic', label: 'Mid-Atlantic', cities: ['New York', 'Philadelphia'] },
    { id: 'south', label: 'South', cities: ['Charleston', 'Williamsburg', 'Alexandria', 'Richmond'] },
  ];
  const PERIODS = [
    { id: 'colonial', label: 'Colonial', years: '1770–1775', start: 1770, end: 1775 },
    { id: 'war', label: 'War of Independence', years: '1776–1783', start: 1776, end: 1783 },
    { id: 'confederation', label: 'Confederation', years: '1784–1789', start: 1784, end: 1789 },
    { id: '1790s', label: 'The 1790s', years: '1790–1799', start: 1790, end: 1799 },
    { id: '1800s', label: 'The 1800s', years: '1800–1810', start: 1800, end: 1810 },
  ];
  const USD_NOTE = {
    exact: { approx: false, note: 'printed in this money, no conversion' },
    exact_unit_inferred: { approx: false, note: 'printed amount; the unit is inferred' },
    legal_rate: { approx: true, note: 'provisional: legal rate of the main visualization' },
    provisional_copper: { approx: true, note: 'provisional: coppers at 112 per dollar (no primary source yet)' },
    copper_outside_ny_not_converted: { approx: false, none: true, note: 'coppers outside New York: no rate' },
    wartime_paper_not_converted: { approx: false, none: true, note: 'wartime paper money: not converted' },
    estimated_from_flour: { approx: true, note: 'estimated from the price of flour, not printed' },
  };
  const FLOUR_SOURCE = {
    printed: 'printed in this notice',
    same_notice_reprint: 'from another printing of the same notice',
    same_notice_neighbor: 'from a nearby printing of the same notice',
    range_from_1803_rule: 'estimated from the Alexandria rule of 1 Nov. 1803, not printed',
    price_current_wholesale: "from the newspaper's price current (wholesale), not from this notice",
    cole_1938_monthly_mean: 'monthly mean of wholesale prices collected by Arthur H. Cole (1938)',
  };
  const COIN = { copper: ['copper', 'coppers'], penny: ['penny', 'pence'], cent: ['cent', 'cents'], shilling: ['shilling', 'shillings'] };
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DENSE = 14;

  // ---------- data preparation ----------
  const DATA = (typeof BREAD_DATA !== 'undefined' ? BREAD_DATA : window.BREAD_DATA) || {};
  const ALL = [];
  for (const city of Object.keys(DATA)) for (const n of DATA[city]) ALL.push(Object.assign({ city }, n));
  const EST = (typeof BREAD_ESTIMATED !== 'undefined' ? BREAD_ESTIMATED : window.BREAD_ESTIMATED) || {};
  const EST_META = (typeof BREAD_ESTIMATED_META !== 'undefined' ? BREAD_ESTIMATED_META : window.BREAD_ESTIMATED_META) || { rules: [] };
  for (const city of Object.keys(EST)) for (const n of EST[city]) ALL.push(Object.assign({ city }, n, { estimated: true }));
  const periodOf = d => { const y = +d.slice(0, 4); const p = PERIODS.find(p => y >= p.start && y <= p.end); return p ? p.id : null; };
  ALL.forEach(n => {
    n.period = periodOf(n.date);
    n.opc = (n.weight_oz > 0 && n.price_number > 0) ? n.weight_oz / n.price_number : null;
    n.groupKey = n.city + '|' + n.price_unit + '|' + (n.bread_type || '');
  });
  ALL.sort((a, b) => a.date.localeCompare(b.date) || a.obs_id.localeCompare(b.obs_id));
  const rows = {};
  ALL.forEach(n => { if (n.opc) (rows[n.groupKey] = rows[n.groupKey] || []).push(n); });
  const byGroup = {}, GROUP_META = {};
  for (const k in rows) {
    const list = rows[k], dates = {};
    list.forEach(n => { (dates[n.date] = dates[n.date] || []).push(n); });
    const nd = Object.keys(dates).length;
    const mode = f => { const c = {}; list.forEach(n => { c[n[f]] = (c[n[f]] || 0) + 1; }); return Object.keys(c).sort((x, y) => c[y] - c[x])[0]; };
    const datesWith = (f, v) => Object.values(dates).filter(ds => ds.some(n => String(n[f]) === v)).length;
    const mp = mode('price_number'), mw = mode('weight_oz');
    const field = datesWith('price_number', mp) >= datesWith('weight_oz', mw) ? 'price_number' : 'weight_oz';
    const target = +(field === 'price_number' ? mp : mw);
    if (field === 'weight_oz') {
      const sizes = {};
      list.forEach(n => { (sizes[n.weight_oz] = sizes[n.weight_oz] || []).push(n); });
      for (const w in sizes) {
        const sk = k + '|' + w, seen = new Set();
        byGroup[sk] = sizes[w].filter(n => !seen.has(n.date) && seen.add(n.date));
        byGroup[sk].forEach(n => { n.groupKey = sk; n.loavesInNotice = (dates[n.date] || []).length; n.standardBy = 'size'; });
        GROUP_META[sk] = { size: sizes[w][0].weight_as_printed };
      }
      continue;
    }
    byGroup[k] = Object.keys(dates).sort().map(d => {
      const ds = dates[d];
      const best = ds.slice().sort((x, y) => Math.abs(x[field] - target) - Math.abs(y[field] - target))[0];
      best.loavesInNotice = ds.length; best.standardBy = field;
      return best;
    });
  }
  const same = (x, y) => x.price_number === y.price_number && x.weight_oz === y.weight_oz && x.flour_number === y.flour_number
    && x.flour_low_usd_per_barrel === y.flour_low_usd_per_barrel && x.flour_high_usd_per_barrel === y.flour_high_usd_per_barrel;
  for (const k in byGroup) {
    const out = [];
    byGroup[k].forEach(n => {
      const last = out[out.length - 1];
      if (last && same(last, n)) { last.repeatedUntil = n.last_date || n.date; last.repeats = (last.repeats || 1) + 1; }
      else out.push(n);
    });
    byGroup[k] = out;
  }
  const SHOWN = new Set(); for (const k in byGroup) byGroup[k].forEach(n => SHOWN.add(n));
  ALL.splice(0, ALL.length, ...ALL.filter(n => SHOWN.has(n)));
  const groupMax = {};
  for (const k in byGroup) {
    const g = byGroup[k];
    groupMax[k] = { opc: Math.max(1e-9, ...g.map(n => n.opc)), w: Math.max(1e-9, ...g.map(n => n.weight_oz || 0)) };
  }

  // ---------- small helpers ----------
  const when = d => M[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);
  const longWhen = d => +d.slice(8, 10) + ' ' + LONG[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);
  const fromCole = n => n.flour_source === 'cole_1938_monthly_mean';
  const estWhen = n => n.date_precision === 'month' ? LONG[+n.date.slice(5, 7) - 1] + ' ' + n.date.slice(0, 4) + ' (monthly mean)' : longWhen(n.date);
  const rulesFor = city => ((EST_META.rules_by_city || {})[city]) || EST_META.rules;
  const PENCE = {
    Charleston: 'Charleston pence: sterling, 54 to the dollar, in the colonial years (so the loaf compares with the sterling notices of 1782); South Carolina currency, 56 to the dollar, from 1784.',
    Boston: 'Massachusetts pence, 72 to the dollar.',
  };
  const DEFAULT_PENCE = 'Pence at the legal rate (Pennsylvania 90, New York 96 to the dollar).';
  const coinWord = (u, n) => (COIN[u] || [u, u + 's'])[n === 1 ? 0 : 1];
  const breadLabel = t => t ? t + ' bread' : 'bread type not printed';
  const fmt = (v, d = 1) => v.toFixed(d);
  const pct = r => Math.round(Math.abs(r) * 100);
  function weightText(w) {
    if (!w) return { text: '', note: '' };
    const m = w.match(/^(\d+)\s+(\d+(?:\s+\d+\/\d+)?)\s*\(lb\s*oz\)/i);
    if (!m) return { text: w, note: '' };
    const lb = +m[1], oz = m[2].trim();
    return { text: lb === 0 ? `${oz} oz.` : `${lb} lb. ${oz} oz.`, note: `from the table: lb ${lb}, oz ${oz}` };
  }
  function el(t, a, p) { const e = document.createElementNS(NS, t); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, x, y, s, st, extra) { const t = el('text', Object.assign({ x, y, 'text-anchor': 'middle', style: st }, extra || {}), p); t.textContent = s; return t; }
  function h(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- legal rate helpers ----------
  // Get legal rate (pence per dollar) for a city
  function legalRateForCity(city) {
    const rates = { 'Boston': 72, 'Portland': 72, 'Newport': 72,
                    'New York': 96, 'Philadelphia': 90,
                    'Charleston': 54, 'Williamsburg': 54, 'Alexandria': 90, 'Richmond': 90 };
    return rates[city] || 90;
  }
  // Convert pence to cents using legal rate
  function penceToCents(priceNumber, priceUnit, city) {
    if (priceUnit === 'cent' || priceUnit === 'cents') return priceNumber;
    if (priceUnit === 'penny' || priceUnit === 'pence') {
      const rate = legalRateForCity(city);
      return priceNumber * 100 / rate;
    }
    if (priceUnit === 'shilling' || priceUnit === 'shillings') {
      const rate = legalRateForCity(city);
      return priceNumber * 12 * 100 / rate;
    }
    return priceNumber; // fallback
  }
  // Return cents per single penny for this city (e.g., NY 96 pence/$ → 100/96 ≈ 1.04¢)
  function centsPerPenny(city) {
    const rate = legalRateForCity(city);
    return 100 / rate;
  }
  // Oz of bread per ONE CENT
  function ozPerCent(n, city) {
    const cpp = centsPerPenny(city);
    return cpp > 0 ? n.weight_oz / (n.price_number * cpp) : null;
  }

  // ---------- loaf drawings ----------
  function shape(cx, base, w, hh) {
    return `M${cx - w / 2} ${base} C${cx - w / 2} ${base - hh * 1.05} ${cx - w * 0.18} ${base - hh} ${cx} ${base - hh} C${cx + w * 0.18} ${base - hh} ${cx + w / 2} ${base - hh * 1.05} ${cx + w / 2} ${base} Z`;
  }
  let uid = 0;
  function woodcut(svg, cx, base, w, hh) {
    const sw = Math.max(0.7, w / 50), id = 'bbw' + (++uid);
    el('path', { d: shape(cx, base, w, hh) }, el('clipPath', { id }, svg));
    const g = el('g', { 'clip-path': `url(#${id})` }, svg);
    for (let y = base - hh * 0.58; y < base; y += Math.max(2.2, hh / 9)) el('line', { x1: cx - w * 0.04, x2: cx + w / 2, y1: y, y2: y, stroke: 'currentColor', 'stroke-width': (y > base - hh * 0.3 ? 1.7 : 1) * sw }, g);
    el('path', { d: shape(cx, base, w, hh), fill: 'none', stroke: 'currentColor', 'stroke-width': 2 * sw }, svg);
    if (w > 14) for (let k = -1; k <= 1; k++) { const x = cx + k * w * 0.22; el('path', { d: `M${x - w * 0.07} ${base - hh * 0.62} l${w * 0.12} ${-hh * 0.16}`, stroke: 'currentColor', 'stroke-width': 1.7 * sw }, svg); }
  }
  function engraved(svg, cx, base, w, hh) {
    const id = 'bbe' + (++uid), id2 = 'bbs' + uid;
    el('path', { d: shape(cx, base, w, hh) }, el('clipPath', { id }, svg));
    const g = el('g', { 'clip-path': `url(#${id})` }, svg);
    const rings = Math.max(5, Math.round(w / 4));
    for (let i = 1; i <= rings; i++) {
      const t = i / (rings + 1), rw = w / 2 * (1 - t * 0.05), rh = hh * (1 - t * 0.9);
      el('path', { d: `M${cx - rw} ${base} C${cx - rw} ${base - rh * 1.05} ${cx - rw * 0.36} ${base - rh} ${cx} ${base - rh} C${cx + rw * 0.36} ${base - rh} ${cx + rw} ${base - rh * 1.05} ${cx + rw} ${base}`,
        fill: 'none', stroke: 'currentColor', 'stroke-width': 0.3 + 0.4 * t, opacity: 0.6 }, g);
    }
    el('rect', { x: cx + w * 0.15, y: base - hh - 2, width: w, height: hh + 4 }, el('clipPath', { id: id2 }, svg));
    const sh = el('g', { 'clip-path': `url(#${id2})` }, g);
    for (let x = cx - hh; x < cx + w / 2 + hh; x += 2) el('line', { x1: x, y1: base - hh, x2: x + hh * 0.35, y2: base, stroke: 'currentColor', 'stroke-width': 0.4 }, sh);
    el('path', { d: shape(cx, base, w, hh), fill: 'none', stroke: 'currentColor', 'stroke-width': Math.max(0.7, w / 90) }, svg);
  }
  function outline(svg, cx, base, w, hh) {
    el('path', { d: shape(cx, base, w, hh), fill: 'none', stroke: 'currentColor', 'stroke-width': Math.max(0.8, w / 70), 'stroke-dasharray': w > 30 ? '4 3' : '2 1.5' }, svg);
  }
  const LOAF_AR = 240 / 460;
  function picture(src) {
    return (svg, cx, base, w) => el('image', { href: src, x: cx - w / 2, y: base - w * LOAF_AR, width: w, height: w * LOAF_AR, preserveAspectRatio: 'none' }, svg);
  }
  const loafImg = picture('assets/loaf_sara_v1.png'), loafEstImg = picture('assets/loaf_sara_est_v1.png');
  const loafFn = (n, draw) => n.estimated ? loafEstImg : loafImg;
  const usdRange = n => n.estimated && n.usd_per_lb_low != null ? `$${n.usd_per_lb_low.toFixed(3)}–${n.usd_per_lb_high.toFixed(3)}` : null;
  const ozRange = n => n.estimated && n.weight_oz_low != null ? `${fmt(n.weight_oz_low / n.price_number)}–${fmt(n.weight_oz_high / n.price_number)}` : null;

  // ---------- flour: one unit per row ----------
  function flourUnitKey(n) { return (n.flour_number != null && n.flour_unit) ? n.flour_unit + '|' + (n.flour_money || '') : null; }
  function hasRange(n) { return n.flour_low_usd_per_barrel != null && n.flour_high_usd_per_barrel != null; }
  function chooseFlourUnit(list) {
    const c = {};
    list.forEach(n => { const k = flourUnitKey(n); if (k) c[k] = (c[k] || 0) + 1; if (hasRange(n)) c.EST = (c.EST || 0) + 1; });
    let best = null, bc = 0;
    for (const k in c) if (c[k] > bc || (c[k] === bc && best === 'EST')) { best = k; bc = c[k]; }
    return best;
  }
  function flourValue(n, unit) {
    if (unit && unit !== 'EST' && flourUnitKey(n) === unit) return { kind: 'printed', v: n.flour_number };
    if (unit === 'EST' && hasRange(n)) return { kind: 'range', lo: n.flour_low_usd_per_barrel, hi: n.flour_high_usd_per_barrel };
    if (flourUnitKey(n)) return { kind: 'other', text: n.flour_number + ' ' + n.flour_unit };
    if (hasRange(n)) return { kind: 'other', text: `$${n.flour_low_usd_per_barrel}–$${n.flour_high_usd_per_barrel} a barrel, est.` };
    return { kind: 'none' };
  }
  const unitLabel = u => u === 'EST' ? 'dollars a barrel, estimated' : u ? u.replace('|', ', ') : '';
  const shortUnit = u => u === 'EST' ? '/ bbl est.' : u ? '/ ' + (u.split('|')[0].split('per ')[1] || u.split('|')[0]) : '';
  const valShort = (fv, u) => fv.kind === 'printed' ? (u && u.startsWith('shillings') ? fv.v + 's' : (u && u.startsWith('dollars') ? '$' + fv.v : String(fv.v)))
    : fv.kind === 'range' ? `$${fv.lo}–${fv.hi}` : '';

  function likelyEdge(n) {
    if (!hasRange(n)) return null;
    const g = byGroup[n.groupKey], i = g.indexOf(n);
    for (let j = i - 1; j >= 0; j--) {
      const p = g[j];
      if (p.weight_oz !== n.weight_oz || !hasRange(p)) continue;
      if (p.flour_high_usd_per_barrel === n.flour_low_usd_per_barrel) return { v: n.flour_low_usd_per_barrel, dir: 'up' };
      if (p.flour_low_usd_per_barrel === n.flour_high_usd_per_barrel) return { v: n.flour_high_usd_per_barrel, dir: 'down' };
      return null;
    }
    return null;
  }

  // ---------- choosing what to show ----------
  function groupsFor(region, period) {
    const reg = REGIONS.find(r => r.id === region) || REGIONS[1];
    const out = [];
    for (const city of reg.cities) {
      const found = [];
      for (const k in byGroup) {
        if (k.split('|')[0] !== city) continue;
        const inP = byGroup[k].filter(x => x.period === period), n = inP.length;
        if (n) found.push({ key: k, city, n, est: inP.every(x => x.estimated), unit: k.split('|')[1], bread: k.split('|')[2], size: (GROUP_META[k] || {}).size || null,
          w: +(k.split('|')[3] || 0) });
      }
      found.sort((a, b) => (a.size && b.size) ? b.w - a.w : b.n - a.n).forEach(x => out.push(x));
    }
    return out;
  }

  // ---------- the component ----------
  function mount(root, opts) {
    opts = Object.assign({ region: 'mid-atlantic', period: 'war', style: 'new' }, opts || {});
    const S = { region: opts.region, period: opts.period, city: opts.city || null, group: opts.group || null, notice: opts.notice || null, style: opts.style };
    root.classList.add('bb');

    function pick() {
      const groups = groupsFor(S.region, S.period);
      if (!groups.length) { S.group = null; S.notice = null; return { groups }; }
      if (S.notice) { const n = ALL.find(x => x.obs_id === S.notice); if (n && n.period === S.period && groups.some(g => g.key === n.groupKey)) S.group = n.groupKey; }
      let g = groups.find(x => x.key === S.group);
      if (!g && S.city) g = groups.find(x => x.city === S.city);
      if (!g) g = groups[0];
      S.group = g.key; S.city = g.city;
      const list = byGroup[g.key].filter(n => n.period === S.period);
      let cur = list.find(n => n.obs_id === S.notice);
      // v40: open on FIRST notice of the period (not the last)
      if (!cur) cur = list[0];
      S.notice = cur.obs_id;
      return { groups, g, list, cur };
    }

    function render() {
      const { groups, g, list, cur } = pick();
      root.innerHTML = '';
      const period = PERIODS.find(p => p.id === S.period);
      const region = REGIONS.find(r => r.id === S.region);

      // Section heading
      root.appendChild(h('h3', 'head', 'Assize of Bread'));
      root.appendChild(h('h4', 'kicker kicker--big', 'Weighed <i>by law</i>'));

      if (!groups.length) {
        root.appendChild(h('p', 'body', `No assize of bread was found in the ${esc(region.label)} newspapers for ${esc(period.label)} (${period.years}).`));
        return;
      }

      const gi = byGroup[g.key], ci = gi.indexOf(cur), prev = ci > 0 ? gi[ci - 1] : null;
      const unit1 = coinWord(g.unit, 1);
      const city = g.city;
      const rate = legalRateForCity(city);

      // City and bread choice (only when there is more than one)
      const cities = [...new Set(groups.map(x => x.city))];
      if (cities.length > 1) {
        const p = h('p', 'bb-choose');
        cities.forEach((c, i) => { const b = h('button', 'bb-link' + (c === g.city ? ' on' : ''), esc(c)); b.type = 'button'; b.setAttribute('aria-pressed', String(c === g.city)); b.onclick = () => { S.city = c; S.group = null; S.notice = null; changed(); }; if (i) p.appendChild(document.createTextNode(' · ')); p.appendChild(b); });
        root.appendChild(p);
      }
      const inCity = groups.filter(x => x.city === g.city);
      const label = x => (x.size ? x.size + (x.bread ? ', ' + x.bread : '') : breadLabel(x.bread)) + ', ' + coinWord(x.unit, 2);
      const chooser = (items, cls, prefix) => {
        const p = h('p', 'bb-choose ' + cls);
        if (prefix) p.appendChild(document.createTextNode(prefix));
        items.forEach((x, i) => { const b = h('button', 'bb-link' + (x.key === g.key ? ' on' : ''), esc(label(x) + ' (' + x.n + (x.est ? ' est.' : '') + ')')); b.type = 'button'; b.setAttribute('aria-pressed', String(x.key === g.key)); b.onclick = () => { S.group = x.key; S.notice = null; changed(); }; if (i) p.appendChild(document.createTextNode(' · ')); p.appendChild(b); });
        root.appendChild(p);
      };
      if (inCity.length > 1) {
        const main = inCity.filter(x => x.n > 1 || x.key === g.key), single = inCity.filter(x => x.n === 1 && x.key !== g.key);
        if (main.length > 1 || single.length) chooser(main, 'bb-choose--small');
        if (single.length) chooser(single, 'bb-choose--small bb-choose--single', 'single notices: ');
      }

      // Intro text (same for every city)
      root.appendChild(h('p', 'body bb-intro', `The government fixed the price of a loaf by law. It never changed. What changed was the <i>weight</i>: when flour got dearer, the same money bought a smaller loaf.`));

      // Top boxes: Fixed price (left) and Flour (right)
      const bt = h('div', 'bt');
      // Left box: Fixed price
      const priceCents = penceToCents(cur.price_number, cur.price_unit, city);
      const fixedPriceBox = h('div', 'side');
      fixedPriceBox.innerHTML = `<div class="k">Price fixed by law</div><div class="v">one loaf ≈ ${fmt(priceCents)}¢</div><div class="s">the same in every notice</div>`;
      bt.appendChild(fixedPriceBox);

      // Middle: Intro text (already added above, but we need it between boxes visually)
      // Actually the intro goes full width between the two boxes
      const introPara = root.querySelector('.bb-intro');
      if (introPara) {
        introPara.style.gridColumn = '2';
        bt.insertBefore(introPara, fixedPriceBox.nextSibling);
      }

      // Right box: Flour
      const flourUnit = chooseFlourUnit(list.concat(prev ? [prev] : []));
      let flourText = '', flourChange = '';
      if (prev) {
        const fa = flourValue(prev, flourUnit), fb = flourValue(cur, flourUnit);
        // Format each flour value
        const fmtFlour = (fv) => {
          if (fv.kind === 'printed') return `$${fv.v.toFixed(3)}`;
          if (fv.kind === 'range') return `$${fv.lo.toFixed(3)}–${fv.hi.toFixed(3)} est.`;
          if (fv.kind === 'other') return fv.text;
          return 'not printed';
        };
        flourText = `${fmtFlour(fa)} → ${fmtFlour(fb)}`;
        // Calculate change if both are printed
        if (fa.kind === 'printed' && fb.kind === 'printed') {
          const fr = fb.v / fa.v - 1;
          flourChange = `<span class="up">${fr >= 0 ? '▲' : '▼'} ${pct(fr)}%</span>`;
        }
      } else {
        flourText = 'first notice';
      }
      const flourBox = h('div', 'side');
      flourBox.innerHTML = `<div class="k">Flour, a barrel</div><div class="v">${flourText} ${flourChange}</div><div class="s">in the newspaper's price current</div>`;
      bt.appendChild(flourBox);

      root.appendChild(bt);

      // Balance with arrows
      const li = list.indexOf(cur);
      const word = list.every(n => n.estimated) ? 'estimate' : 'notice';
      const stage = h('div', 'bal');
      const arrow = (txt, ok, go, label) => { const b = h('button', 'arr' + (ok ? '' : ' off'), txt); b.type = 'button'; b.disabled = !ok; b.setAttribute('aria-label', label); b.onclick = go; return b; };
      const bPrev = arrow('‹', li > 0, () => { S.notice = list[li - 1].obs_id; changed(); }, 'earlier ' + word);
      const bNext = arrow('›', li < list.length - 1, () => { S.notice = list[li + 1].obs_id; changed(); }, 'later ' + word);
      stage.appendChild(bPrev);

      // Balance scale
      const scaleDiv = h('div', 'scale');
      // Use the existing scale SVG from bread_balance_v1.css style
      const scaleSvg = el('svg', { viewBox: '0 -14 330 344', role: 'img' });
      const desc = prev ? `${when(prev.date)}: one ${unit1} bought ${fmt(prev.opc)} ounces of bread. ${when(cur.date)}: ${fmt(cur.opc)} ounces.` : `${when(cur.date)}: one ${unit1} bought ${fmt(cur.opc)} ounces of bread. No earlier notice of this bread.`;
      el('title', {}, scaleSvg).textContent = 'Balance of two bread notices'; el('desc', {}, scaleSvg).textContent = desc;
      const flourUnitForScale = chooseFlourUnit(list.concat(prev ? [prev] : []));
      const maxF = Math.max(1e-9, ...list.concat(prev ? [prev] : []).map(n => { const fv = flourValue(n, flourUnitForScale); return fv.kind === 'printed' ? fv.v : fv.kind === 'range' ? fv.hi : 0; }));
      drawScale(scaleSvg, prev, cur, g, unit1, flourUnitForScale, maxF);
      scaleDiv.appendChild(scaleSvg);
      stage.appendChild(scaleDiv);
      stage.appendChild(bNext);
      root.appendChild(stage);

      // Weight labels over pans (handled by drawScale now, but we need to ensure they show "X oz for one cent")
      // The drawScale function will be modified to show oz for one cent

      // Verdict
      if (prev) {
        const r = cur.opc / prev.opc - 1, p = pct(r);
        const verb = cur.estimated ? 'would have bought' : 'bought';
        root.appendChild(h('p', 'verdict', `One cent bought <i>${p}% ${r > 0 ? 'more' : 'less'}</i> bread`));
      } else {
        root.appendChild(h('p', 'verdict', `The <i>first</i> ${cur.estimated ? 'estimate' : 'notice'} of this bread`));
      }

      // Loaf row (replaces line chart)
      const strip = h('section', 'bb-strip'); strip.setAttribute('aria-label', 'Every notice of the period');
      strip.appendChild(h('p', 'row-t', `Every ${word}, ${esc(g.city)}, ${period.years}`));
      strip.appendChild(h('p', 'row-h', 'Each loaf is the bread one cent bought. Bigger loaf, more bread. Click a loaf to put it on the balance.'));

      // Build loaf row
      const loavesDiv = h('div', 'loaves');
      loavesDiv.id = 'loaves-row';
      drawLoafRow(loavesDiv, list, cur, prev, g, city);
      strip.appendChild(loavesDiv);

      // Years under row
      const yearsDiv = h('div', 'yrs');
      const yearSet = new Set();
      list.forEach(n => yearSet.add(n.date.slice(0, 4)));
      const years = [...yearSet].sort();
      years.forEach(y => yearsDiv.appendChild(h('span', '', y)));
      strip.appendChild(yearsDiv);

      // Key
      strip.appendChild(h('p', 'key', 'Pale loaves: estimated from the price of flour, not printed. <span class="plus">+ Notes</span>'));

      root.appendChild(strip);

      // Sources and notes
      const usd = n => { if (n.estimated) return `≈ ${usdRange(n)} a pound, estimated`; const s = USD_NOTE[n.usd_status] || {}; if (s.none || n.usd_per_lb == null) return `no dollar rate (${s.note || 'not converted'})`; return `${s.approx ? '≈ ' : ''}$${n.usd_per_lb.toFixed(3)} a pound`; };
      const srcLine = n => n.estimated
        ? (fromCole(n)
          ? `Estimate for ${estWhen(n)}, from flour at about $${n.flour_number} a barrel in ${esc(n.newspaper_title)} (Cole prints: ${esc(String(n.flour_price_as_printed).replace(' (monthly mean)', ''))})` + (n.repeats > 1 ? ` (same flour price until ${when(n.repeatedUntil)})` : '') + ` · ${usd(n)}` + (n.flour_note ? ` (${esc(n.flour_note)})` : '')
          : `Estimate for ${longWhen(n.date)}, from superfine flour at $${n.flour_number} a barrel in the price current of ${esc(n.newspaper_title)}` + (n.repeats > 1 ? ` (same flour price until ${when(n.repeatedUntil)})` : '') + ` · ${usd(n)}` + (n.flour_note ? ` (${esc(n.flour_note)})` : ''))
        : `<a href="${esc(n.pdf_url)}" target="_blank" rel="noopener">${esc(n.newspaper_title)}, ${longWhen(n.date)}</a>` + (n.repeats > 1 ? ` (same assize printed again until ${when(n.repeatedUntil)})` : n.n_appearances > 1 ? ` (printed ${n.n_appearances} times, to ${when(n.last_date)})` : '') + ` · ${usd(n)}`;
      const notes = [];
      const fl = n => { if (!n.flour_source) return 'flour price not printed'; return 'flour ' + (FLOUR_SOURCE[n.flour_source] || n.flour_source); };
      [prev, cur].filter(Boolean).forEach(n => { if (n.estimated) { notes.push(srcLine(n)); return; } const w = weightText(n.weight_as_printed); notes.push(srcLine(n) + (n.loavesInNotice > 1 ? `; the notice lists ${n.loavesInNotice} loaves, shown: the ${esc(n.standardBy === 'size' ? weightText(n.weight_as_printed).text : n.price_as_printed + ' loaf')}` : '') + `; ${fl(n)}` + (w.note ? `; weight ${w.note}` : '') ); });
      const statuses = [...new Set([prev, cur].filter(Boolean).map(n => (USD_NOTE[n.usd_status] || {}).approx ? (USD_NOTE[n.usd_status].note) : null).filter(Boolean))];
      const rules = rulesFor(g.city);
      const method = [prev, cur].some(n => n && n.estimated) ? '<br>How the estimate is made: in the assize notices the price of a pound of bread rose in a straight line with the price of flour. ' + rules.map(r => `${esc(r.city)} notices from ${r.years} (${r.n})${r.borrowed ? ', borrowed' : ''}: $${r.a.toFixed(4)} + $${r.b.toFixed(5)} for every dollar a hundredweight (${r.flour_cwt_lb || 112} lb) of flour`).join('; ') + (rules.length > 1 ? '. Both rules are applied to the wholesale flour price (a barrel = 196 lb); the loaf drawn is the middle, the range is the two rules. ' : '. The rule is applied to the wholesale flour price (a barrel = 196 lb). ') + (PENCE[g.city] || DEFAULT_PENCE) : '';
      const srcDiv = h('p', 'src', 'Sources: ' + notes.join('<br>') + method + (statuses.length ? '<br>≈ ' + esc(statuses.join('; ')) + '.' : '') + (flourUnit ? `<br>Flour: ${esc(unitLabel(flourUnit))}.` : ''));
      root.appendChild(srcDiv);
      if ([prev, cur].some(n => n && n.estimated)) {
        const notesDiv = h('details', 'notes-toggle');
        notesDiv.innerHTML = `<summary>Notes</summary><div class="notes-content"><p>Loaves marked * are estimated from flour prices, not printed in assize notices. ${method}</p></div>`;
        root.appendChild(notesDiv);
      }
    }

    function drawScale(svg, a, b, g, unit1, flourUnit, maxF) {
      const PX = 165, PY = 82, L = 112, draw = S.style === 'old' ? engraved : woodcut;
      const r = a ? b.opc / a.opc - 1 : 0;
      const ang = Math.round(Math.abs(r) * 100) < 3 ? 0 : Math.sign(r) * Math.min(20, 6 + Math.abs(r) * 90), t = ang * Math.PI / 180;
      const ends = [[PX - L * Math.cos(t), PY - L * Math.sin(t)], [PX + L * Math.cos(t), PY + L * Math.sin(t)]];
      const L1 = 'font-family:var(--label);font-size:12px;letter-spacing:0.06em', D = 'font-family:var(--display);font-size:17px', T = 'font-family:var(--text);font-size:12px;font-style:italic';
      [[a, 58, false], [b, 272, true]].forEach(([n, x, isCur]) => {
        if (!n) { txt(svg, x, 33, 'no earlier notice', T); return; }
        // Over the pans: date once, then weight (no price)
        txt(svg, x, 14, when(n.date), L1 + (isCur ? ';fill:var(--red)' : ''));
        const ozPerCentVal = ozPerCent(n, g.city);
        txt(svg, x, 33, ozPerCentVal != null ? `${fmt(ozPerCentVal)} oz for one cent` : '—', D);
        // No duplicate date at y=50
      });
      const CFG = {
        A: { pivot: [258, 72], hangL: [75, 97], hangR: [428, 97], rim: 305, beam: [48, 52, 462, 96], panL: [0, 86, 166, 354], panR: [344, 86, 505, 354], size: [505, 421], K: 0.46 },
        B: { pivot: [252, 68], hangL: [80, 92], hangR: [430, 92], rim: 297, beam: [52, 40, 465, 92], panL: [0, 82, 172, 348], panR: [343, 82, 515, 348], size: [515, 441], K: 0.45 } };
      const id = 'A', C = CFG[id], K = C.K, IMG = 'assets/eng/scale' + id;
      const P0 = [PX, 56 + C.pivot[1] * K];
      const at = (ix, iy) => [P0[0] + (ix - C.pivot[0]) * K, P0[1] + (iy - C.pivot[1]) * K];
      const img = (src, box, x, y, extra) => el('image', Object.assign({ href: IMG + src, x, y, width: (box[2] - box[0]) * K, height: (box[3] - box[1]) * K }, extra || {}), svg);
      const rot = (ix, iy) => { const dx = (ix - C.pivot[0]) * K, dy = (iy - C.pivot[1]) * K; return [P0[0] + dx * Math.cos(t) - dy * Math.sin(t), P0[1] + dx * Math.sin(t) + dy * Math.cos(t)]; };
      const [bx, by] = at(C.beam[0], C.beam[1]);
      img(id === 'A' ? '_beam_v2.png' : '_beam_v1.png', C.beam, bx, by, { transform: `rotate(${ang} ${P0[0]} ${P0[1]})` });
      const [sx, sy] = at(0, 0);
      el('image', { href: IMG + (id === 'A' ? '_stand_v2.png' : '_stand_v1.png'), x: sx, y: sy, width: C.size[0] * K, height: C.size[1] * K }, svg);
      [[a, C.hangL, C.panL, id === 'A' ? '_pan_l_v2.png' : '_pan_l_v1.png'], [b, C.hangR, C.panR, id === 'A' ? '_pan_r_v2.png' : '_pan_r_v1.png']].forEach(([n, hg, box, src]) => {
        const [hx, hy] = rot(hg[0], hg[1]);
        img(src, box, hx - (hg[0] - box[0]) * K, hy - (hg[1] - box[1]) * K);
        const cx = hx + ((box[0] + box[2]) / 2 - hg[0]) * K;
        if (n) { const pairMax = Math.max(a ? a.opc : 0, b ? b.opc : 0) || n.opc; const lw = 80 * (n.opc / pairMax), base = hy + (C.rim + 6 - hg[1]) * K;
          if (!svg.querySelector('#bb-solid')) { const f = el('filter', { id: 'bb-solid' }, el('defs', {}, svg)); el('feFlood', { 'flood-color': '#f4edda' }, f); el('feComposite', { in2: 'SourceAlpha', operator: 'in' }, f); }
          el('ellipse', { cx, cy: base - 1, rx: lw * 0.52, ry: 3.2, fill: 'rgba(36,28,20,.28)' }, svg);
          loafFn(n, draw)(svg, cx, base, lw, lw * LOAF_AR).setAttribute('filter', 'url(#bb-solid)');
          loafFn(n, draw)(svg, cx, base, lw, lw * LOAF_AR); }
      });
      // Remove flour bars under the balance (now shown in top-right box only)
      if (flourUnit) { txt(svg, 165, 300, 'flour', L1); txt(svg, 165, 315, shortUnit(flourUnit).replace('/ ', 'per '), T); }
    }

    // v41: Draw loaf row (replaces line chart)
    function drawLoafRow(container, list, cur, prev, g, city) {
      if (!list.length) return;
      const mx = groupMax[g.key];
      const LOAF_AR = 240 / 460;
      const draw = S.style === 'old' ? engraved : woodcut;

      // Calculate oz per cent for each notice
      const ozPerCentArr = list.map(n => ozPerCent(n, city));

      // Exaggerate size difference: min 18px, max 56px width
      const minOz = Math.min(...ozPerCentArr), maxOz = Math.max(...ozPerCentArr);
      const scaleWidth = w => {
        if (maxOz === minOz) return 37; // middle
        const ratio = (w - minOz) / (maxOz - minOz);
        return 18 + ratio * 38; // 18 to 56
      };

      const nItems = list.length;
      const ci = list.indexOf(cur);
      const pi = prev ? list.indexOf(prev) : -1;

      list.forEach((x, i) => {
        const isCur = i === ci;
        const isPrev = i === pi;
        const isOnBalance = isCur || isPrev;
        const w = scaleWidth(ozPerCentArr[i]);
        const item = h('div', 'lf' + (x.estimated ? ' est' : '') + (isOnBalance ? ' sel' : ''));
        item.style.flex = '1 0 auto';
        item.style.minWidth = '0';
        item.onclick = () => { S.notice = x.obs_id; changed(); };
        item.innerHTML = `<span class="oz">${fmt(ozPerCentArr[i])}</span><img src="assets/${x.estimated ? 'loaf_sara_est_v1' : 'loaf_sara_v1'}.png" alt="" style="width:${w}px">`;
        container.appendChild(item);
      });
    }

    function changed() { render(); if (opts.onChange) opts.onChange(api.state()); }
    const api = {
      set(o) { Object.assign(S, o); if (o.region || o.period) { if (!o.group) S.group = null; if (!o.notice) S.notice = null; } render(); },
      state() { return { region: S.region, period: S.period, city: S.city, group: S.group, notice: S.notice, style: S.style }; },
    };
    render();
    return api;
  }

  window.BreadBalance = { mount, REGIONS, PERIODS,
    hasNotices: (region, period) => groupsFor(region, period).some(g => !g.est),
    hasBread: (region, period) => groupsFor(region, period).length > 0 };
})();;

// ======================================================================
// from bread_detail_v41.js
// ======================================================================
// bread_detail_v41.js (2026-12-08) = v41: Bread detail panel with its own region/period filters and charts with axes
// - Region and period selects at the top of the detail box (same as the bar)
// - Line chart "Bread for one cent, oz" WITH axes (y labelled, years on x, light grid)
// - Flour chart "Flour, dollars a barrel" WITH axes
// - Sources at the end
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';

  // Configuration (same as bread_balance)
  const REGIONS = [
    { id: 'new-england', label: 'New England', cities: ['Boston', 'Portland', 'Newport'] },
    { id: 'mid-atlantic', label: 'Mid-Atlantic', cities: ['New York', 'Philadelphia'] },
    { id: 'south', label: 'South', cities: ['Charleston', 'Williamsburg', 'Alexandria', 'Richmond'] },
  ];
  const PERIODS = [
    { id: 'colonial', label: 'Colonial', years: '1770–1775', start: 1770, end: 1775 },
    { id: 'war', label: 'War of Independence', years: '1776–1783', start: 1776, end: 1783 },
    { id: 'confederation', label: 'Confederation', years: '1784–1789', start: 1784, end: 1789 },
    { id: '1790s', label: 'The 1790s', years: '1790–1799', start: 1790, end: 1799 },
    { id: '1800s', label: 'The 1800s', years: '1800–1810', start: 1800, end: 1810 },
  ];
  const USD_NOTE = {
    exact: { approx: false, note: 'printed in this money, no conversion' },
    exact_unit_inferred: { approx: false, note: 'printed amount; the unit is inferred' },
    legal_rate: { approx: true, note: 'provisional: legal rate of the main visualization' },
    provisional_copper: { approx: true, note: 'provisional: coppers at 112 per dollar (no primary source yet)' },
    copper_outside_ny_not_converted: { approx: false, none: true, note: 'coppers outside New York: no rate' },
    wartime_paper_not_converted: { approx: false, none: true, note: 'wartime paper money: not converted' },
    estimated_from_flour: { approx: true, note: 'estimated from the price of flour, not printed' },
  };
  const FLOUR_SOURCE = {
    printed: 'printed in this notice',
    same_notice_reprint: 'from another printing of the same notice',
    same_notice_neighbor: 'from a nearby printing of the same notice',
    range_from_1803_rule: 'estimated from the Alexandria rule of 1 Nov. 1803, not printed',
    price_current_wholesale: "from the newspaper's price current (wholesale), not from this notice",
    cole_1938_monthly_mean: 'monthly mean of wholesale prices collected by Arthur H. Cole (1938)',
  };
  const COIN = { copper: ['copper', 'coppers'], penny: ['penny', 'pence'], cent: ['cent', 'cents'], shilling: ['shilling', 'shillings'] };
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Data preparation (shared with bread_balance)
  const DATA = (typeof BREAD_DATA !== 'undefined' ? BREAD_DATA : window.BREAD_DATA) || {};
  const ALL = [];
  for (const city of Object.keys(DATA)) for (const n of DATA[city]) ALL.push(Object.assign({ city }, n));
  const EST = (typeof BREAD_ESTIMATED !== 'undefined' ? BREAD_ESTIMATED : window.BREAD_ESTIMATED) || {};
  const EST_META = (typeof BREAD_ESTIMATED_META !== 'undefined' ? BREAD_ESTIMATED_META : window.BREAD_ESTIMATED_META) || { rules: [] };
  for (const city of Object.keys(EST)) for (const n of EST[city]) ALL.push(Object.assign({ city }, n, { estimated: true }));
  const periodOf = d => { const y = +d.slice(0, 4); const p = PERIODS.find(p => y >= p.start && y <= p.end); return p ? p.id : null; };
  ALL.forEach(n => {
    n.period = periodOf(n.date);
    n.opc = (n.weight_oz > 0 && n.price_number > 0) ? n.weight_oz / n.price_number : null;
    n.groupKey = n.city + '|' + n.price_unit + '|' + (n.bread_type || '');
  });
  ALL.sort((a, b) => a.date.localeCompare(b.date) || a.obs_id.localeCompare(b.obs_id));
  const rows = {};
  ALL.forEach(n => { if (n.opc) (rows[n.groupKey] = rows[n.groupKey] || []).push(n); });
  const byGroup = {}, GROUP_META = {};
  for (const k in rows) {
    const list = rows[k], dates = {};
    list.forEach(n => { (dates[n.date] = dates[n.date] || []).push(n); });
    const nd = Object.keys(dates).length;
    const mode = f => { const c = {}; list.forEach(n => { c[n[f]] = (c[n[f]] || 0) + 1; }); return Object.keys(c).sort((x, y) => c[y] - c[x])[0]; };
    const datesWith = (f, v) => Object.values(dates).filter(ds => ds.some(n => String(n[f]) === v)).length;
    const mp = mode('price_number'), mw = mode('weight_oz');
    const field = datesWith('price_number', mp) >= datesWith('weight_oz', mw) ? 'price_number' : 'weight_oz';
    const target = +(field === 'price_number' ? mp : mw);
    if (field === 'weight_oz') {
      const sizes = {};
      list.forEach(n => { (sizes[n.weight_oz] = sizes[n.weight_oz] || []).push(n); });
      for (const w in sizes) {
        const sk = k + '|' + w, seen = new Set();
        byGroup[sk] = sizes[w].filter(n => !seen.has(n.date) && seen.add(n.date));
        byGroup[sk].forEach(n => { n.groupKey = sk; n.loavesInNotice = (dates[n.date] || []).length; n.standardBy = 'size'; });
        GROUP_META[sk] = { size: sizes[w][0].weight_as_printed };
      }
      continue;
    }
    byGroup[k] = Object.keys(dates).sort().map(d => {
      const ds = dates[d];
      const best = ds.slice().sort((x, y) => Math.abs(x[field] - target) - Math.abs(y[field] - target))[0];
      best.loavesInNotice = ds.length; best.standardBy = field;
      return best;
    });
  }
  const same = (x, y) => x.price_number === y.price_number && x.weight_oz === y.weight_oz && x.flour_number === y.flour_number
    && x.flour_low_usd_per_barrel === y.flour_low_usd_per_barrel && x.flour_high_usd_per_barrel === y.flour_high_usd_per_barrel;
  for (const k in byGroup) {
    const out = [];
    byGroup[k].forEach(n => {
      const last = out[out.length - 1];
      if (last && same(last, n)) { last.repeatedUntil = n.last_date || n.date; last.repeats = (last.repeats || 1) + 1; }
      else out.push(n);
    });
    byGroup[k] = out;
  }
  const SHOWN = new Set(); for (const k in byGroup) byGroup[k].forEach(n => SHOWN.add(n));
  ALL.splice(0, ALL.length, ...ALL.filter(n => SHOWN.has(n)));

  // Helpers
  const when = d => M[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);
  const longWhen = d => +d.slice(8, 10) + ' ' + LONG[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);
  const fromCole = n => n.flour_source === 'cole_1938_monthly_mean';
  const estWhen = n => n.date_precision === 'month' ? LONG[+n.date.slice(5, 7) - 1] + ' ' + n.date.slice(0, 4) + ' (monthly mean)' : longWhen(n.date);
  const rulesFor = city => ((EST_META.rules_by_city || {})[city]) || EST_META.rules;
  const PENCE = {
    Charleston: 'Charleston pence: sterling, 54 to the dollar, in the colonial years (so the loaf compares with the sterling notices of 1782); South Carolina currency, 56 to the dollar, from 1784.',
    Boston: 'Massachusetts pence, 72 to the dollar.',
  };
  const DEFAULT_PENCE = 'Pence at the legal rate (Pennsylvania 90, New York 96 to the dollar).';
  const coinWord = (u, n) => (COIN[u] || [u, u + 's'])[n === 1 ? 0 : 1];
  const breadLabel = t => t ? t + ' bread' : 'bread type not printed';
  const fmt = (v, d = 1) => v.toFixed(d);
  const pct = r => Math.round(Math.abs(r) * 100);
  function weightText(w) {
    if (!w) return { text: '', note: '' };
    const m = w.match(/^(\d+)\s+(\d+(?:\s+\d+\/\d+)?)\s*\(lb\s*oz\)/i);
    if (!m) return { text: w, note: '' };
    const lb = +m[1], oz = m[2].trim();
    return { text: lb === 0 ? `${oz} oz.` : `${lb} lb. ${oz} oz.`, note: `from the table: lb ${lb}, oz ${oz}` };
  }
  function h(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Legal rate helpers
  function legalRateForCity(city) {
    const rates = { 'Boston': 72, 'Portland': 72, 'Newport': 72,
                    'New York': 96, 'Philadelphia': 90,
                    'Charleston': 54, 'Williamsburg': 54, 'Alexandria': 90, 'Richmond': 90 };
    return rates[city] || 90;
  }
  function penceToCents(priceNumber, priceUnit, city) {
    if (priceUnit === 'cent' || priceUnit === 'cents') return priceNumber;
    if (priceUnit === 'penny' || priceUnit === 'pence') {
      const rate = legalRateForCity(city);
      return priceNumber * 100 / rate;
    }
    if (priceUnit === 'shilling' || priceUnit === 'shillings') {
      const rate = legalRateForCity(city);
      return priceNumber * 12 * 100 / rate;
    }
    return priceNumber;
  }

  function groupsFor(region, period) {
    const reg = REGIONS.find(r => r.id === region) || REGIONS[1];
    const out = [];
    for (const city of reg.cities) {
      const found = [];
      for (const k in byGroup) {
        if (k.split('|')[0] !== city) continue;
        const inP = byGroup[k].filter(x => x.period === period), n = inP.length;
        if (n) found.push({ key: k, city, n, est: inP.every(x => x.estimated), unit: k.split('|')[1], bread: k.split('|')[2], size: (GROUP_META[k] || {}).size || null,
          w: +(k.split('|')[3] || 0) });
      }
      found.sort((a, b) => (a.size && b.size) ? b.w - a.w : b.n - a.n).forEach(x => out.push(x));
    }
    return out;
  }

  // ---------- the component ----------
  function mount(root, opts) {
    opts = Object.assign({ region: 'mid-atlantic', period: 'war' }, opts || {});
    const S = { region: opts.region, period: opts.period, city: opts.city || null, group: opts.group || null, notice: opts.notice || null };
    root.classList.add('bread-detail');

    function pick() {
      const groups = groupsFor(S.region, S.period);
      if (!groups.length) { S.group = null; S.notice = null; return { groups }; }
      if (S.notice) { const n = ALL.find(x => x.obs_id === S.notice); if (n && n.period === S.period && groups.some(g => g.key === n.groupKey)) S.group = n.groupKey; }
      let g = groups.find(x => x.key === S.group);
      if (!g && S.city) g = groups.find(x => x.city === S.city);
      if (!g) g = groups[0];
      S.group = g.key; S.city = g.city;
      const list = byGroup[g.key].filter(n => n.period === S.period);
      let cur = list.find(n => n.obs_id === S.notice);
      if (!cur) cur = list[0];
      S.notice = cur.obs_id;
      return { groups, g, list, cur };
    }

    function render() {
      const { groups, g, list, cur } = pick();
      root.innerHTML = '';
      const period = PERIODS.find(p => p.id === S.period);
      const region = REGIONS.find(r => r.id === S.region);

      if (!groups.length) {
        root.appendChild(h('p', 'body', `No assize of bread was found in the ${esc(region.label)} newspapers for ${esc(period.label)} (${period.years}).`));
        return;
      }

      const gi = byGroup[g.key], ci = gi.indexOf(cur), prev = ci > 0 ? gi[ci - 1] : null;
      const city = g.city;

      // Header with region/period selects
      const dHead = h('div', 'd-head');
      dHead.innerHTML = `<span class="n">III · The Assize of Bread · in detail</span>`;
      const edSpan = h('span', 'ed', 'Edition: ');
      const regionSel = document.createElement('select');
      const periodSel = document.createElement('select');
      REGIONS.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.label;
        if (r.id === S.region) opt.selected = true;
        regionSel.appendChild(opt);
      });
      PERIODS.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = `${p.label} (${p.years})`;
        if (p.id === S.period) opt.selected = true;
        periodSel.appendChild(opt);
      });
      regionSel.onchange = () => { S.region = regionSel.value; S.group = null; S.notice = null; render(); };
      periodSel.onchange = () => { S.period = periodSel.value; S.group = null; S.notice = null; render(); };
      edSpan.append(regionSel, periodSel);
      dHead.appendChild(edSpan);
      root.appendChild(dHead);

      // Bread chart: "Bread for one cent, oz"
      const breadChartTitle = h('p', 'chart-title', 'Bread for one cent, oz');
      root.appendChild(breadChartTitle);
      const breadSvg = document.createElementNS(NS, 'svg');
      breadSvg.setAttribute('viewBox', '0 0 1000 300');
      breadSvg.setAttribute('aria-label', 'Line chart: bread for one cent, oz, with axes');
      drawBreadChart(breadSvg, list, cur, prev, city);
      root.appendChild(breadSvg);

      // Flour chart: "Flour, dollars a barrel"
      const flourChartTitle = h('p', 'chart-title', 'Flour, dollars a barrel');
      root.appendChild(flourChartTitle);
      const flourSvg = document.createElementNS(NS, 'svg');
      flourSvg.setAttribute('viewBox', '0 0 1000 220');
      flourSvg.setAttribute('aria-label', 'Bar chart: flour, dollars a barrel, with axes');
      drawFlourChart(flourSvg, list, cur, prev, city);
      root.appendChild(flourSvg);

      // Sources
      const sourcesDiv = h('div', 'sources');
      const usd = n => { if (n.estimated) return `≈ ${usdRange(n)} a pound, estimated`; const s = USD_NOTE[n.usd_status] || {}; if (s.none || n.usd_per_lb == null) return `no dollar rate (${s.note || 'not converted'})`; return `${s.approx ? '≈ ' : ''}$${n.usd_per_lb.toFixed(3)} a pound`; };
      const srcLine = n => n.estimated
        ? (fromCole(n)
          ? `Estimate for ${estWhen(n)}, from flour at about $${n.flour_number} a barrel in ${esc(n.newspaper_title)} (Cole prints: ${esc(String(n.flour_price_as_printed).replace(' (monthly mean)', ''))})` + (n.repeats > 1 ? ` (same flour price until ${when(n.repeatedUntil)})` : '') + ` · ${usd(n)}` + (n.flour_note ? ` (${esc(n.flour_note)})` : '')
          : `Estimate for ${longWhen(n.date)}, from superfine flour at $${n.flour_number} a barrel in the price current of ${esc(n.newspaper_title)}` + (n.repeats > 1 ? ` (same flour price until ${when(n.repeatedUntil)})` : '') + ` · ${usd(n)}` + (n.flour_note ? ` (${esc(n.flour_note)})` : ''))
        : `<a href="${esc(n.pdf_url)}" target="_blank" rel="noopener">${esc(n.newspaper_title)}, ${longWhen(n.date)}</a>` + (n.repeats > 1 ? ` (same assize printed again until ${when(n.repeatedUntil)})` : n.n_appearances > 1 ? ` (printed ${n.n_appearances} times, to ${when(n.last_date)})` : '') + ` · ${usd(n)}`;
      const notes = [];
      const fl = n => { if (!n.flour_source) return 'flour price not printed'; return 'flour ' + (FLOUR_SOURCE[n.flour_source] || n.flour_source); };
      [prev, cur].filter(Boolean).forEach(n => { if (n.estimated) { notes.push(srcLine(n)); return; } const w = weightText(n.weight_as_printed); notes.push(srcLine(n) + (n.loavesInNotice > 1 ? `; the notice lists ${n.loavesInNotice} loaves, shown: the ${esc(n.standardBy === 'size' ? weightText(n.weight_as_printed).text : n.price_as_printed + ' loaf')}` : '') + `; ${fl(n)}` + (w.note ? `; weight ${w.note}` : '') ); });
      const statuses = [...new Set([prev, cur].filter(Boolean).map(n => (USD_NOTE[n.usd_status] || {}).approx ? (USD_NOTE[n.usd_status].note) : null).filter(Boolean))];
      const rules = rulesFor(g.city);
      const method = [prev, cur].some(n => n && n.estimated) ? '<br>How the estimate is made: in the assize notices the price of a pound of bread rose in a straight line with the price of flour. ' + rules.map(r => `${esc(r.city)} notices from ${r.years} (${r.n})${r.borrowed ? ', borrowed' : ''}: $${r.a.toFixed(4)} + $${r.b.toFixed(5)} for every dollar a hundredweight (${r.flour_cwt_lb || 112} lb) of flour`).join('; ') + (rules.length > 1 ? '. Both rules are applied to the wholesale flour price (a barrel = 196 lb); the loaf drawn is the middle, the range is the two rules. ' : '. The rule is applied to the wholesale flour price (a barrel = 196 lb). ') + (PENCE[g.city] || DEFAULT_PENCE) : '';
      sourcesDiv.innerHTML = 'Sources: ' + notes.join('<br>') + method + (statuses.length ? '<br>≈ ' + esc(statuses.join('; ')) + '.' : '');
      root.appendChild(sourcesDiv);
    }

    function drawBreadChart(svg, list, cur, prev, city) {
      // Clear
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      const W = 1000, H = 300, m = { t: 40, r: 40, b: 60, l: 80 };
      const iw = W - m.l - m.r, ih = H - m.t - m.b;

      // Calculate oz per cent for each notice
      const data = list.map(n => {
        const cents = penceToCents(n.price_number, n.price_unit, city);
        const ozPerCent = cents > 0 ? n.weight_oz / cents * 100 : n.opc * 100 / n.price_number;
        return { ...n, ozPerCent };
      });

      const years = [...new Set(data.map(d => +d.date.slice(0, 4)))].sort();
      const minOz = Math.min(...data.map(d => d.ozPerCent));
      const maxOz = Math.max(...data.map(d => d.ozPerCent));
      const pad = (maxOz - minOz) * 0.15 || maxOz * 0.1;

      const x = d3.scalePoint().domain(years).range([0, iw]).padding(0.3);
      const y = d3.scaleLinear().domain([Math.max(0, minOz - pad), maxOz + pad]).nice().range([ih, 0]);

      const g = d3.select(svg).append('g').attr('transform', `translate(${m.l},${m.t})`);

      // Y axis
      g.append('g').attr('class', 'chart-axis')
        .call(d3.axisLeft(y).ticks(5).tickFormat(d => fmt(d)))
        .selectAll('text').style('font-family', 'var(--text)').style('font-size', '14px').style('fill', 'var(--ink)');
      g.append('text').attr('transform', 'rotate(-90)').attr('x', -ih / 2).attr('y', -55)
        .attr('text-anchor', 'middle').style('font-family', 'var(--text)').style('font-size', '16px').style('font-style', 'italic').style('fill', 'var(--ink-2)')
        .text('oz for one cent');

      // X axis
      g.append('g').attr('class', 'chart-axis').attr('transform', `translate(0,${ih})`)
        .call(d3.axisBottom(x).tickFormat(d3.format('d')))
        .selectAll('text').style('font-family', 'var(--label)').style('font-size', '14px').style('fill', 'var(--ink)');
      g.append('text').attr('x', iw / 2).attr('y', 45)
        .attr('text-anchor', 'middle').style('font-family', 'var(--text)').style('font-size', '16px').style('font-style', 'italic').style('fill', 'var(--ink-2)')
        .text('Year');

      // Grid lines
      y.ticks(5).forEach(v => {
        g.append('line').attr('class', 'grid')
          .attr('x1', 0).attr('x2', iw).attr('y1', y(v)).attr('y2', y(v))
          .attr('stroke', 'var(--ink-3)').attr('stroke-width', 0.5);
      });

      // Line
      const line = d3.line()
        .defined(d => d.ozPerCent != null)
        .x(d => x(+d.date.slice(0, 4)))
        .y(d => y(d.ozPerCent))
        .curve(d3.curveLinear);
      g.append('path').attr('d', line(data)).attr('fill', 'none').attr('stroke', 'var(--ink)').attr('stroke-width', 2);

      // Dots
      const ci = list.indexOf(cur);
      const pi = prev ? list.indexOf(prev) : -1;
      g.selectAll('circle').data(data).enter().append('circle')
        .attr('cx', d => x(+d.date.slice(0, 4)))
        .attr('cy', d => y(d.ozPerCent))
        .attr('r', (d, i) => (i === ci || i === pi) ? 7 : 5)
        .attr('fill', (d, i) => {
          if (i === ci || i === pi) return 'var(--red)';
          return d.estimated ? 'var(--paper)' : 'var(--ink)';
        })
        .attr('stroke', 'var(--ink)')
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', d => d.estimated ? '3 2' : null);

      // Year labels
      g.selectAll('text.year').data(years).enter().append('text')
        .attr('class', 'year')
        .attr('x', d => x(d))
        .attr('y', ih + 30)
        .attr('text-anchor', 'middle')
        .style('font-family', 'var(--label)')
        .style('font-size', '14px')
        .style('fill', 'var(--ink)')
        .text(d => d);
    }

    function drawFlourChart(svg, list, cur, prev, city) {
      // Clear
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      const W = 1000, H = 220, m = { t: 40, r: 40, b: 50, l: 80 };
      const iw = W - m.l - m.r, ih = H - m.t - m.b;

      // Flour values
      const flourUnit = chooseFlourUnit(list.concat(prev ? [prev] : []));
      const data = list.map(n => {
        const fv = flourValue(n, flourUnit);
        let val = null;
        if (fv.kind === 'printed') val = fv.v;
        else if (fv.kind === 'range') val = (fv.lo + fv.hi) / 2;
        return { ...n, flourVal: val };
      }).filter(d => d.flourVal != null);

      if (!data.length) return;

      const years = [...new Set(data.map(d => +d.date.slice(0, 4)))].sort();
      const minVal = Math.min(...data.map(d => d.flourVal));
      const maxVal = Math.max(...data.map(d => d.flourVal));
      const pad = (maxVal - minVal) * 0.15 || maxVal * 0.1;

      const x = d3.scalePoint().domain(years).range([0, iw]).padding(0.3);
      const y = d3.scaleLinear().domain([Math.max(0, minVal - pad), maxVal + pad]).nice().range([ih, 0]);

      const g = d3.select(svg).append('g').attr('transform', `translate(${m.l},${m.t})`);

      // Y axis
      g.append('g').attr('class', 'chart-axis')
        .call(d3.axisLeft(y).ticks(5).tickFormat(d => '$' + fmt(d)))
        .selectAll('text').style('font-family', 'var(--text)').style('font-size', '14px').style('fill', 'var(--ink)');
      g.append('text').attr('transform', 'rotate(-90)').attr('x', -ih / 2).attr('y', -55)
        .attr('text-anchor', 'middle').style('font-family', 'var(--text)').style('font-size', '16px').style('font-style', 'italic').style('fill', 'var(--ink-2)')
        .text('dollars a barrel');

      // X axis
      g.append('g').attr('class', 'chart-axis').attr('transform', `translate(0,${ih})`)
        .call(d3.axisBottom(x).tickFormat(d3.format('d')))
        .selectAll('text').style('font-family', 'var(--label)').style('font-size', '14px').style('fill', 'var(--ink)');
      g.append('text').attr('x', iw / 2).attr('y', 40)
        .attr('text-anchor', 'middle').style('font-family', 'var(--text)').style('font-size', '16px').style('font-style', 'italic').style('fill', 'var(--ink-2)')
        .text('Year');

      // Grid lines
      y.ticks(5).forEach(v => {
        g.append('line').attr('class', 'grid')
          .attr('x1', 0).attr('x2', iw).attr('y1', y(v)).attr('y2', y(v))
          .attr('stroke', 'var(--ink-3)').attr('stroke-width', 0.5);
      });

      // Bars
      const bw = x.step() * 0.6;
      g.selectAll('rect').data(data).enter().append('rect')
        .attr('x', d => x(+d.date.slice(0, 4)) - bw / 2)
        .attr('y', d => y(d.flourVal))
        .attr('width', bw)
        .attr('height', d => ih - y(d.flourVal))
        .attr('fill', (d, i) => {
          const ci = list.indexOf(cur);
          const pi = prev ? list.indexOf(prev) : -1;
          return (i === ci || i === pi) ? 'var(--red)' : 'var(--ink)';
        });

      // Year labels
      g.selectAll('text.year').data(years).enter().append('text')
        .attr('class', 'year')
        .attr('x', d => x(d))
        .attr('y', ih + 30)
        .attr('text-anchor', 'middle')
        .style('font-family', 'var(--label)')
        .style('font-size', '14px')
        .style('fill', 'var(--ink)')
        .text(d => d);
    }

    function changed() { render(); if (opts.onChange) opts.onChange(api.state()); }
    const api = {
      set(o) { Object.assign(S, o); if (o.region || o.period) { if (!o.group) S.group = null; if (!o.notice) S.notice = null; } render(); },
      state() { return { region: S.region, period: S.period, city: S.city, group: S.group, notice: S.notice }; },
    };
    render();
    return api;
  }

  window.BreadDetail = { mount, REGIONS, PERIODS };
})();;

// ======================================================================
// from fix_v43b.js
// ======================================================================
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
;

// ======================================================================
// from fix_v43c.js
// ======================================================================
// fix_v43c.js (2026-12-09, Claude chat) · Bread "Price fixed by law" box: "the same in every notice" was written for every city, but in some notices the price changes (Alexandria 36¢ → 38¢). It now reads "in this notice".
(() => {
  const fix = () => document.querySelectorAll('#bread .bt .side .s, #bread-detail .side .s').forEach(s => { if (/the same in every notice/.test(s.textContent)) s.textContent = 'in this notice'; });
  const start = () => { fix(); ['bread', 'bread-detail'].forEach(id => { const r = document.getElementById(id); if (r) new MutationObserver(fix).observe(r, { childList: true, subtree: true }); }); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
  addEventListener('load', fix);
})();
;
