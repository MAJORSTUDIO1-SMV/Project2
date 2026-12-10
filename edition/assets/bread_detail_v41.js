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
})();