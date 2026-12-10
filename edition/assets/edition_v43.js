// edition_v43.js (2026-12-09, Claude chat) = edition_v41.js + "Compare goods, period by period" drawn as an INDEX (Sara chose option C of mockup_v43_compare.html): base = first period in which every chosen good has a price = 100; dotted line at 100; dollar price in the tooltip.
// edition_v41.js (2026-12-08) = edition_v40.js + v41 changes:
// - Sticky bar with section links and region/period selects
// - Bar section link underlines current section in view
// - Region/period selects in bar wired to EditionState
// - Money section now rendered by money_v41.js (dollars only)
// - Bread main view rendered by bread_balance_v41.js (all in dollars, loaf row)
// - Bread detail panel with its own region/period filters and charts with axes
// - No more "↑ Change region or period" links
(function () {
  const $ = id => document.getElementById(id);

  // ---------- regions & periods from RECEIPTS ----------
  function initFromReceipts() {
    if (!window.RECEIPTS) {
      setTimeout(initFromReceipts, 50);
      return;
    }
    const regions = window.RECEIPTS.regions;
    const periods = window.RECEIPTS.periods;
    const byPeriod = window.RECEIPTS.by_period;
    const sections = window.RECEIPTS.sections || [];

    const regionNames = regions.map(r => r.name);
    const periodIds = periods.map(p => p.id);
    const periodById = Object.fromEntries(periods.map(p => [p.id, p]));
    const byPeriodKey = (r, p) => byPeriod.find(b => b.region === r && b.period === p);

    // Year by Year data
    const yearlyByRP = {};
    (window.RECEIPTS.yearly || []).forEach(row => (row.lines || []).forEach(l => {
      if (l.status !== 'ok' || l.price_usd == null) return;
      ((yearlyByRP[row.region] = yearlyByRP[row.region] || {})[l.product] = yearlyByRP[row.region][l.product] || []).push({ year: row.year, l });
    }));
    const goodLabel = g => (g === 'bread' ? 'ship bread' : g);
    let chosenGood = null;
    let picks = [];
    const MAXPICK = 2;
    function fixPicks() {
      picks = picks.filter(g => (yearlyByRP[selR] || {})[g] || byPeriod.some(b => b.region === selR && (b.lines || []).some(l => l.product === g && l.status === 'ok')));
      if (!picks.length) { const g = chooseGood(); if (g) picks = [g]; }
    }
    function togglePick(g, forceOn) {
      const i = picks.indexOf(g);
      if (i >= 0 && !forceOn) picks.splice(i, 1);
      else if (i < 0) { picks.push(g); if (picks.length > MAXPICK) picks.shift(); }
      chosenGood = picks[0] || null; selectedGood = picks[0] || null;
      drawPicks(); drawHists(); updateYearByYear();
    }
    // Goods chooser
    const openDD = new Set();
    function drawPicks() {
      ['picks', 'picks2'].forEach(id => {
        const box = $(id); if (!box) return;
        box.innerHTML = '';
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'dd__btn';
        btn.innerHTML = (picks.length ? picks.map(g => '<b>' + goodLabel(g) + '</b>').join(' · ') : 'Choose goods') + ' <span class="dd__arr">▾</span>';
        const panel = document.createElement('div'); panel.className = 'dd__panel'; panel.hidden = !openDD.has(id);
        btn.onclick = e => { e.stopPropagation(); if (openDD.has(id)) openDD.delete(id); else openDD.add(id); panel.hidden = !openDD.has(id); };
        panel.onclick = e => e.stopPropagation();
        const note = document.createElement('p'); note.className = 'dd__note';
        note.textContent = picks.length >= MAXPICK ? 'Two goods chosen: untick one to choose another.' : 'Tick up to two goods.';
        panel.appendChild(note);
        const rec = byPeriodKey(selR, selP), seen = new Set();
        (rec ? rec.lines : []).forEach(l => {
          if (seen.has(l.product)) return; seen.add(l.product);
          const ok = l.status === 'ok', on = picks.includes(l.product), full = picks.length >= MAXPICK && !on;
          const lab = document.createElement('label');
          lab.className = 'pick' + (ok ? '' : ' pick--off') + (full ? ' pick--full' : '');
          const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = on; cb.disabled = !ok || full;
          cb.onchange = () => togglePick(l.product);
          lab.title = !ok ? 'Not printed in this period' : full ? 'Two goods already chosen: untick one first' : '';
          lab.append(cb, document.createTextNode(' ' + goodLabel(l.product)));
          panel.appendChild(lab);
        });
        box.append(btn, panel);
      });
    }
    document.addEventListener('click', () => { if (openDD.size) { openDD.clear(); document.querySelectorAll('.dd__panel').forEach(p => { p.hidden = true; }); } });
    function drawHists() {
      const h = $('hist'); if (!h) return;
      h.innerHTML = '';
      if (window.EditionState && picks.length) histLines(picks.slice(0, 2), h);
    }
    function chooseGood() {
      const has = g => !!(g && (yearlyByRP[selR] || {})[g]);
      if (has(chosenGood)) return chosenGood;
      if (has('flour')) return 'flour';
      const rec = byPeriodKey(selR, selP);
      const first = rec && (rec.lines || []).find(l => l.group !== 'trade' && l.status === 'ok' && has(l.product));
      return first ? first.product : null;
    }

    // ---------- URL-driven selection ----------
    const params = new URLSearchParams(location.search);
    let selR = params.get('region');
    let selP = params.get('period');
    let selectedGood = null;
    const hasData = (r, p) => { const b = byPeriodKey(r, p); return !!(b && (b.lines || []).some(l => l.status === 'ok')); };
    function fixPeriod() {
      if (hasData(selR, selP)) return;
      const i = Math.max(0, periodIds.indexOf(selP));
      const cand = periodIds.map((p, j) => [p, Math.abs(j - i), j]).filter(([p]) => hasData(selR, p)).sort((a, b) => a[1] - b[1] || b[2] - a[2]);
      if (cand.length) selP = cand[0][0];
    }
    if (!regionNames.includes(selR)) selR = regionNames.includes('Mid-Atlantic') ? 'Mid-Atlantic' : regionNames[0];
    if (!periodIds.includes(selP)) selP = periodIds.includes('1790s') ? '1790s' : periodIds[0];
    fixPeriod();

    // ---------- Bar region/period selects ----------
    function populateBarSelects() {
      const barRegion = $('bar-region');
      const barPeriod = $('bar-period');
      if (!barRegion || !barPeriod) return;

      // Regions
      barRegion.innerHTML = '';
      regionNames.forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        if (name === selR) opt.selected = true;
        barRegion.appendChild(opt);
      });

      // Periods (filtered by region)
      function updateBarPeriods() {
        const currentRegion = barRegion.value;
        barPeriod.innerHTML = '';
        periodIds.forEach((pid, i) => {
          const p = periodById[pid];
          const opt = document.createElement('option');
          opt.value = pid;
          opt.textContent = p.years;
          if (!hasData(currentRegion, pid)) {
            opt.disabled = true;
            opt.style.opacity = '0.35';
          }
          if (pid === selP) opt.selected = true;
          barPeriod.appendChild(opt);
        });
      }
      barRegion.onchange = () => {
        selR = barRegion.value;
        fixPeriod();
        updateBarPeriods();
        updateURL();
        updateEdition();
        updateBarSectionLinks();
      };
      barPeriod.onchange = () => {
        if (!barPeriod.options[barPeriod.selectedIndex].disabled) {
          selP = barPeriod.value;
          updateURL();
          updateEdition();
          updateBarSectionLinks();
        }
      };
      updateBarPeriods();
    }

    // ---------- Bar section link highlighting ----------
    const sectionIds = ['z-money', 'z-market', 'z-bread', 'pension-iv'];
    const sectionLabels = ['The Money', 'Prices Current', 'The Assize of Bread', 'The Pension'];
    function updateBarSectionLinks() {
      const links = document.querySelectorAll('.bar__link');
      let currentSection = null;
      // Find which section is most visible
      const scrollY = window.scrollY + 100; // offset for sticky bar
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = $(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          currentSection = sectionIds[i];
          break;
        }
      }
      links.forEach((link, i) => {
        const href = link.getAttribute('href').slice(1);
        link.classList.toggle('on', href === currentSection);
      });
    }
    window.addEventListener('scroll', updateBarSectionLinks, { passive: true });

    // ---------- edition chooser in the dateline (legacy, kept for compatibility) ----------
    function showOpts(kind) {
      const o = $('opts');
      o.innerHTML = '';
      const list = kind === 'R' ? regionNames : periodIds.map(id => periodById[id].label);
      list.forEach((x, i) => {
        const s = document.createElement('span');
        s.textContent = x;
        const current = kind === 'R' ? selR : selP;
        const value = kind === 'R' ? x : periodIds[i];
        if (current === value) s.className = 'on';
        if (kind === 'P' && !hasData(selR, value)) {
          s.style.opacity = '0.35'; s.style.cursor = 'default'; s.title = 'No prices printed in our sources for this period';
          o.appendChild(s); return;
        }
        s.onclick = () => {
          if (kind === 'R') { selR = x; fixPeriod(); } else { selP = value; }
          updateURL();
          updateEdition();
          populateBarSelects(); // sync bar selects
        };
        o.appendChild(s);
      });
    }
    $('dR').onclick = () => showOpts('R');
    $('dP').onclick = () => showOpts('P');

    // ---------- URL sync ----------
    function updateURL() {
      const url = new URL(location.href);
      url.searchParams.set('region', selR);
      url.searchParams.set('period', selP);
      history.replaceState(null, '', url);
    }

    // ---------- fmtUSD ----------
    function fmtUSD(x) {
      if (x == null || isNaN(x)) return '';
      if (x >= 1000) return '$' + Math.round(x).toLocaleString('en-US');
      if (x < 0.1) return '$' + x.toFixed(3);
      return '$' + x.toFixed(2);
    }

    // ---------- buildReceipt ----------
    function buildReceipt() {
      const box = $('rec');
      const rec = byPeriodKey(selR, selP);
      const period = periodById[selP];
      const yearSpan = `${period.start}–${period.end}`;
      const region = regions.find(r => r.name === selR);
      const citiesText = region.cities.join(' · ');

      box.innerHTML = '';

      // Title
      const title = document.createElement('p');
      title.className = 'r-title';
      title.textContent = 'Price Current';
      box.appendChild(title);

      // Subtitle
      const sub = document.createElement('p');
      sub.className = 'r-sub';
      sub.textContent = `${citiesText} · ${yearSpan}`;
      box.appendChild(sub);

      if (!rec || rec.status === 'no_data' || !rec.lines || !rec.lines.some(l => l.status === 'ok')) {
        const msg = document.createElement('div');
        msg.className = 'r-empty-note';
        msg.innerHTML = '<p>No prices were printed for this region in this period in our sources.</p>';
        box.appendChild(msg);
        addFooter(box);
        return;
      }

      const householdLines = rec.lines.filter(l => l.group !== 'trade' && l.status === 'ok');
      const tradeLines = rec.lines.filter(l => l.group === 'trade' && l.status === 'ok');
      const householdMissing = rec.lines.filter(l => l.group !== 'trade' && l.status !== 'ok');
      const tradeMissing = rec.lines.filter(l => l.group === 'trade' && l.status !== 'ok');

      const linesBySection = new Map();
      for (const l of householdLines) {
        const sec = l.section || 'Other';
        if (!linesBySection.has(sec)) linesBySection.set(sec, []);
        linesBySection.get(sec).push(l);
      }

      for (const sec of sections) {
        const ls = linesBySection.get(sec);
        if (!ls || !ls.length) continue;
        const secDiv = document.createElement('div');
        secDiv.className = 'sec';
        secDiv.textContent = sec;
        box.appendChild(secDiv);
        for (const l of ls) {
          box.appendChild(drawReceiptLine(l));
          if (l.dearer && l.status === 'ok') {
            box.appendChild(drawDearerLine(l));
          }
        }
      }

      for (const [sec, ls] of linesBySection) {
        if (!sections.includes(sec)) {
          const secDiv = document.createElement('div');
          secDiv.className = 'sec';
          secDiv.textContent = sec;
          box.appendChild(secDiv);
          for (const l of ls) {
            box.appendChild(drawReceiptLine(l));
            if (l.dearer && l.status === 'ok') box.appendChild(drawDearerLine(l));
          }
        }
      }

      // Trade goods section
      let tradeBox = box;
      if (tradeLines.length || tradeMissing.length) {
        const det = document.createElement('details'); det.className = 'r-trade';
        const sum = document.createElement('summary'); sum.className = 'sec r-trade__sum';
        sum.innerHTML = `Trade goods <span class="r-trade__n">(${tradeLines.length}) · click to open</span>`;
        det.ontoggle = () => { sum.querySelector('.r-trade__n').textContent = `(${tradeLines.length}) · click to ${det.open ? 'close' : 'open'}`; };
        det.appendChild(sum); box.appendChild(det); tradeBox = det;
        for (const l of tradeLines) det.appendChild(drawReceiptLine(l));
      }

      if (householdMissing.length) {
        const note = document.createElement('p');
        note.className = 'r-notquoted';
        note.innerHTML = '<span class="r-notquoted__label">Also in the basket, no printed price here: </span>' +
          householdMissing.map(l => l.product).join(', ');
        box.appendChild(note);
      }

      if (tradeMissing.length) {
        const note = document.createElement('p');
        note.className = 'r-notquoted';
        note.innerHTML = '<span class="r-notquoted__label">No printed price here: </span>' +
          tradeMissing.map(l => l.product).join(', ');
        tradeBox.appendChild(note);
      }

      addFooter(box);
    }

    function drawReceiptLine(line) {
      const row = document.createElement('div');
      row.className = 'ln';

      const name = document.createElement('span');
      name.className = 'n';
      name.textContent = line.product === 'bread' ? 'ship bread' : line.product;
      row.dataset.product = line.product;
      row.dataset.group = line.group || '';
      name.onclick = () => {
        row.classList.toggle('off');
        updateBasketPlaceholder();
      };

      const unit = document.createElement('span');
      unit.className = 'u';
      const unitText = line.unit === 'quart' ? 'qt' : line.unit;
      unit.textContent = `per ${unitText}`;
      if (line.converted && line.printed_units && line.printed_units.length) {
        unit.title = `Printed per ${line.printed_units.join(', ')}; shown per ${line.unit} with a sourced conversion factor`;
        const convNote = document.createElement('span');
        convNote.className = 'conv-note';
        convNote.textContent = `printed per ${line.printed_units[0]}`;
        unit.appendChild(document.createTextNode(' '));
        unit.appendChild(convNote);
      }

      const price = document.createElement('span');
      price.className = 'p';
      const prov = line.n_provisional > 0;
      if (prov) price.classList.add('is-prov');
      price.textContent = (prov ? '≈' : '') + fmtUSD(line.price_usd);
      if (prov) price.title = 'Converted from local currency at the legal rate (provisional)';

      const chg = document.createElement('span');
      chg.className = 'c';
      const pct = line.pct_change;
      if (pct == null) {
        chg.textContent = '—';
        chg.title = 'not printed in the previous period';
        chg.classList.add('small');
      } else if (periodIds.indexOf(selP) === 0) {
        chg.textContent = '';
      } else {
        const p = Math.round(pct);
        const arrow = p > 0 ? '▲' : p < 0 ? '▼' : '=';
        chg.textContent = `${arrow}${Math.abs(p)}%`;
        chg.title = `Change from the previous period`;
      }

      const dots = document.createElement('span');
      dots.className = 'd';

      row.append(name, unit, dots, price, chg);

      price.onclick = () => window.EditionState.setSelectedGood(line.product);

      return row;
    }

    function drawDearerLine(line) {
      const d = line.dearer;
      const row = document.createElement('div');
      row.className = 'ln dearer';
      const v = (d.varieties || [])[0] || 'dearer grade';
      row.innerHTML = `<span class="n">  dearer grade · ${v.replace(/[,.]+$/, '')}</span><span class="u"></span><span class="d"></span><span class="p">${fmtUSD(d.price_usd)}</span><span class="c"></span>`;
      row.title = 'Same printed lists: ' + (d.varieties || []).join('; ');
      return row;
    }

    function addFooter(box) {
      const foot = document.createElement('div');
      foot.className = 'r-foot';
      foot.textContent = 'US dollars. Median of the printed prices: month, then year, then period. ▲▼ against the previous period. Click a name to strike it out, a price to see it period by period.';
      box.appendChild(foot);
    }

    // ---------- renderEdition ----------
    function renderEdition() {
      const period = periodById[selP];
      const yearSpan = `${period.start}–${period.end}`;
      $('dR').textContent = selR;
      $('dP').textContent = period.label;
      $('dY').textContent = yearSpan;
      $('m-yrs').textContent = yearSpan;

      // "Prices Current · "
      const leadEl = $('lead');
      const deckEl = $('deck');
      if (leadEl) leadEl.textContent = `Prices Current · ${selR}, ${period.label}`;
      if (deckEl) deckEl.textContent = '';

      const region = regions.find(r => r.name === selR);
      const portsText = region.cities.join(', ');
      $('cap').textContent = 'Main ports: ' + portsText;

      if (window.d3) {
        d3.selectAll('#map .reg').style('fill', function () {
          return this.dataset.r === selR ? 'url(#hr)' : 'var(--paper)';
        });
        d3.selectAll('#map .rl').style('fill', function () {
          return this.dataset.r === selR ? 'var(--ink)' : 'currentColor';
        });
      }

      const intel = period.text || '';
      const intelKicker = period.title || period.label;
      const intelEl = document.querySelector('.col--left .kicker');
      const intelBody = document.querySelector('.col--left .body');
      if (intelEl) intelEl.textContent = intelKicker;
      if (intelBody) intelBody.textContent = intel;

      buildReceipt();

      // v40: "Strike out what you would not buy." above receipt at 1.25× body size
      const strikeHint = $('strike-hint');
      if (strikeHint) {
        strikeHint.innerHTML = '<span class="manicule" aria-hidden="true">☞</span>Strike out what you would not buy.';
      }

      fixPicks(); selectedGood = picks[0] || null;

      updateBasketPlaceholder();
      drawPicks(); drawHists();

      updateBreadBalance();

      updateYearByYear();

      buildPension();

      // Update bar selects to match
      populateBarSelects();
      updateBarSectionLinks();
    }

    // ---------- BreadBalance integration ----------
    let bb = null;
    function mountBreadBalance() {
      const breadEl = $('bread');
      if (!breadEl || !window.BreadBalance) return;
      bb = window.BreadBalance.mount(breadEl, { region: 'mid-atlantic', period: 'confederation', style: 'old' });
    }

    function updateBreadBalance() {
      if (!bb) return;
      const breadEl = $('bread');
      const breadRegions = window.BreadBalance.REGIONS || [];
      const breadRegion = breadRegions.find(r => r.label === selR);
      const slug = breadRegion ? breadRegion.id : null;
      const periodId = selP;
      const hasBread = window.BreadBalance.hasBread || window.BreadBalance.hasNotices;
      if (!slug || !hasBread(slug, periodId)) {
        if (breadEl) {
          breadEl.innerHTML = '';
          breadEl.style.display = 'none';
        }
        const rightCol = document.querySelector('.col--right');
        if (rightCol) {
          let msg = rightCol.querySelector('.no-bread-notices');
          if (!msg) {
            msg = document.createElement('p');
            msg.className = 'no-bread-notices small';
            msg.style.cssText = 'font-style: italic; color: var(--ink-2); text-align: center; margin-top: 1em;';
            msg.textContent = 'No assize of bread notices for this region in this period.';
            rightCol.appendChild(msg);
          }
        }
        return;
      }

      if (breadEl) breadEl.style.display = '';
      const rightCol = document.querySelector('.col--right');
      if (rightCol) {
        const msg = rightCol.querySelector('.no-bread-notices');
        if (msg) msg.remove();
      }
      // v40: open on FIRST notice of the chosen period (not the last)
      bb.set({ region: slug, period: periodId, city: null, notice: null });
    }

    // ---------- VI · The pension ----------
    const PEN_ORDER = ['maize', 'beans/peas', 'meat', 'butter', 'soap', 'candles', 'lamp oil', 'fuel (firewood)'];
    const PEN_GREY = { no_price: 'price not printed', excluded: 'price unclear in our sources' };
    const penUSD = x => '$' + Number(x).toFixed(2);
    const penPct = x => Number(x).toFixed(1);
    function penRows(r, p) {
      const P = window.PENSIONS;
      return (P && P.regions && P.regions[r] && P.regions[r][p]) || [];
    }
    function penEl(tag, cls, text) {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function buildPension() {
      const sec = $('pen');
      if (!sec) return;
      const rows = penRows(selR, selP);
      const basket = rows.find(x => x.kind === 'basket');
      if (!basket) { sec.hidden = true; return; }
      sec.hidden = false;

      const bill = $('pen-bill');
      bill.innerHTML = '';
      bill.appendChild(penEl('p', 'r-title', "Account of a Pensioner's Necessaries"));
      bill.appendChild(penEl('p', 'r-sub', 'Received: $60 a year'));
      const goods = rows.filter(x => x.kind === 'good')
        .sort((a, b) => PEN_ORDER.indexOf(a.item) - PEN_ORDER.indexOf(b.item));
      for (const g of goods) {
        const ok = g.status === 'ok';
        const row = penEl('div', 'ln pen-ln' + (ok ? '' : ' pen-ln--grey'));
        row.dataset.item = g.item;
        row.dataset.status = g.status;
        row.append(
          penEl('span', 'n', `${g.item} · ${g.family_qty} ${g.family_qty_unit}`),
          penEl('span', 'd'),
          ok ? penEl('span', 'p', penUSD(g.family_cost_usd_per_year))
             : penEl('span', 'p pen-grey-lab', PEN_GREY[g.status] || g.status)
        );
        if (!ok && g.note) row.title = g.note;
        bill.appendChild(row);
        if (ok) {
          const word = Number(g.n_obs) === 1 ? 'printed price' : 'printed prices';
          bill.appendChild(penEl('div', 'pen-src', `${g.n_obs} ${word}; ${g.cities}`));
        }
      }
      const tot = penEl('div', 'pen-total');
      tot.append(
        penEl('span', 'pen-total__t', 'A year, for a family of three (with rent): '),
        penEl('span', 'pen-total__v', penUSD(basket.family_cost_usd_per_year)),
        document.createTextNode(' — '),
        penEl('span', 'pen-total__s', penPct(basket.share_of_pension_pct) + '%'),
        document.createTextNode(' of the pension')
      );
      bill.appendChild(tot);

      const fig = $('pen-fig');
      fig.innerHTML = '';
      const isOk = basket.status === 'ok' && basket.pension_60_buys != null && basket.pension_60_buys !== '';
      if (isOk) {
        let label = String(basket.period_label || '').split(' · ').pop();
        if (/^\d{4}s$/.test(label)) label = 'the ' + label;
        fig.append(
          document.createTextNode(`In ${label}, $60 bought `),
          penEl('span', 'pen__big', String(basket.pension_60_buys)),
          document.createTextNode(' minimal subsistence baskets for a family of three.')
        );
        fig.hidden = false;
        $('pen-partial').hidden = true;
      } else {
        fig.hidden = true;
        $('pen-partial').hidden = false;
      }

      const rn = $('pen-region');
      rn.textContent = '';
      if (selR === 'New England') {
        let t = 'Our New England prices come from a few lists printed in Boston and Portland, so these totals rest on few printed prices. Firewood is not priced in our New England papers.';
        const m = per => penRows('New England', per).find(x => x.kind === 'good' && x.item === 'meat' && x.status === 'ok');
        const a = m('1790s'), b = m('1800s');
        if (a && b && Number(b.pension_60_buys) > Number(a.pension_60_buys)) {
          t += ' Beef got cheaper: the same $60 bought more of it in 1800–1810 than in the 1790s.';
        }
        rn.textContent = t;
      } else if (selR === 'South') {
        rn.textContent = 'In the South, Richmond\'s maize prices are read per barrel of five bushels, as the same paper prints them ("CORN, PER BARREL"); one impossible price is left out. Firewood is not priced in our Southern papers.';
      }
      rn.hidden = !rn.textContent;

      // v40: Move pension note to "+ Notes" toggle (fix double "+ +" issue)
      const pbNote = document.querySelector('.pb-note');
      if (pbNote && !pbNote.closest('.notes-toggle')) {
        const notesToggle = document.createElement('details');
        notesToggle.className = 'notes-toggle';
        notesToggle.innerHTML = `<summary>Notes</summary><div class="notes-content">${pbNote.innerHTML}</div>`;
        pbNote.replaceWith(notesToggle);
      }
    }

    // ---------- "Your Market" ----------
    function updateBasketPlaceholder() {
      const M = (window.MARKET_SUMMARY || {})[selR + '|' + selP];
      const big = $('big'), bt = $('bt'), lo = $('lo');
      const hint = 'Click a price to see that good period by period, and year by year below.';
      if (!M || !M.n) {
        big.textContent = '';
        const why = !M ? '' : M.reason === 'first period' ? 'This is the first period: there is nothing earlier to compare with.'
          : M.reason === 'no data this period' ? 'No prices were printed for this region in this period.'
          : `No household good was printed both in this period and in ${periodById[M.prev_period] ? periodById[M.prev_period].label : 'the previous one'}, so there is nothing to compare.`;
        bt.textContent = why; lo.textContent = hint; return;
      }
      const off = new Set([...document.querySelectorAll('#rec .ln.off')].map(r => r.dataset.product));
      const v = M.goods.filter(g => !off.has(g.product)).map(g => g.pct_change).sort((a, b) => a - b);
      const prevLabel = periodById[M.prev_period] ? periodById[M.prev_period].label : 'the previous period';
      if (!v.length) { big.textContent = ''; bt.textContent = 'All goods struck out.'; lo.textContent = hint; return; }
      const k = v.length, med = k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2, m = Math.round(med * 10) / 10;
      const up = v.filter(x => x > 0).length, down = v.filter(x => x < 0).length;
      big.textContent = (m > 0 ? '▲ +' : m < 0 ? '▼ −' : '= ') + Math.abs(m) + '%';
      bt.textContent = `Of ${k} good${k === 1 ? '' : 's'} printed in both periods, ${up} rose and ${down} fell; the typical change (median) against ${prevLabel} was ${m > 0 ? '+' : m < 0 ? '−' : ''}${Math.abs(m)}%.`;
      // v40: "Median of each good's change..." in + Notes; "Click a price..." normal note size
      lo.innerHTML = `<details class="notes-toggle"><summary>Notes</summary><div class="notes-content"><p>Median of each good's change; goods count the same, no quantities.</p></div></details><p class="hint"><span class="manicule" aria-hidden="true">☞</span>${hint}</p>`;
    }

    // ---------- Year by Year ----------
    function updateYearByYear() {
      drawYby(picks[0] || selectedGood, $('evo'), $('evo-title'));
      const e2 = $('evo2'), t2 = $('evo2-title');
      const box2 = $('evo2-box');
      if (e2 && t2 && box2) { const g2 = picks[1]; box2.hidden = !g2; if (g2) drawYby(g2, e2, t2); else d3.select(e2).selectAll('*').remove(); }
    }
    function drawYby(good, evoSvg, titleEl) {
      if (!evoSvg) return;
      const all = good ? ((yearlyByRP[selR] || {})[good] || []) : [];
      const unit = all.length ? all[0].l.unit : null;
      const data = all.filter(d => d.l.unit === unit).sort((a, b) => a.year - b.year);
      const unitText = unit === 'quart' ? 'qt' : unit;
      if (titleEl) titleEl.textContent = good ? `Year by Year · ${goodLabel(good)}` + (unit ? `, US dollars per ${unitText}` : '') : 'Year by Year';

      const W = 1000, H = 300, m = { t: 26, r: 20, b: 58, l: 64 };
      const svg = d3.select(evoSvg);
      svg.selectAll('*').remove();
      svg.attr('viewBox', `0 0 ${W} ${H}`).attr('class', 'chart-svg');
      document.querySelectorAll('.chart-tip').forEach(t => t.remove());
      if (!data.length) {
        svg.append('text').attr('x', W / 2).attr('y', H / 2).attr('text-anchor', 'middle').attr('class', 'chart-noprice')
          .text(good ? `No yearly prices for ${goodLabel(good)} in ${selR}.` : `No yearly prices in ${selR}.`);
        return;
      }
      const pers = window.RECEIPTS.periods || [];
      const x = d3.scaleLinear().domain([d3.min(pers, p => p.start), d3.max(pers, p => p.end) + 1]).range([m.l, W - m.r]);
      const y = d3.scaleLinear().domain([0, d3.max(data, d => d.l.price_usd)]).nice().range([H - m.b, m.t]);
      const cur = periodById[selP];
      const inCur = yr => yr >= cur.start && yr <= cur.end;
      const X = d => x(d.year + 0.5), Y = d => y(d.l.price_usd);

      pers.forEach(p => {
        const x0 = x(p.start), x1 = x(p.end + 1), isCur = p.id === selP;
        if (isCur) svg.append('rect').attr('class', 'chart-band is-current').attr('x', x0).attr('y', m.t - 10)
          .attr('width', x1 - x0).attr('height', H - m.b - m.t + 10);
        svg.append('line').attr('x1', x0).attr('x2', x0).attr('y1', m.t - 10).attr('y2', H - m.b)
          .attr('stroke', 'currentColor').attr('stroke-width', 0.6).attr('stroke-dasharray', '2 3').attr('opacity', 0.5);
        svg.append('text').attr('class', 'chart-band-label' + (isCur ? ' is-current' : '')).attr('x', (x0 + x1) / 2)
          .attr('y', H - m.b + 40).attr('text-anchor', 'middle').text(p.label);
        if (!data.some(d => d.year >= p.start && d.year <= p.end)) svg.append('text').attr('class', 'chart-noprice')
          .attr('x', (x0 + x1) / 2).attr('y', H - m.b - 8).attr('text-anchor', 'middle').text('no prices');
      });

      svg.append('g').attr('class', 'chart-axis').attr('transform', `translate(0,${H - m.b})`)
        .call(d3.axisBottom(x).tickValues(d3.range(1770, 1811, 5)).tickFormat(d3.format('d')));
      svg.append('g').attr('class', 'chart-axis').attr('transform', `translate(${m.l},0)`)
        .call(d3.axisLeft(y).ticks(5).tickFormat(v => fmtUSD(v)));

      let seg = [];
      data.forEach((d, i) => {
        seg.push(d);
        if (!data[i + 1] || data[i + 1].year !== d.year + 1) {
          if (seg.length > 1) svg.append('path').attr('d', d3.line().x(X).y(Y)(seg)).attr('fill', 'none')
            .attr('stroke', 'currentColor').attr('stroke-width', 2);
          seg = [];
        }
      });

      const prov = d => d.l.n_provisional > 0;
      svg.append('g').selectAll('circle').data(data).join('circle').attr('class', 'chart-dot')
        .attr('cx', X).attr('cy', Y).attr('r', 5).attr('stroke-width', 1.5)
        .attr('stroke', d => (inCur(d.year) ? 'var(--red)' : 'currentColor'))
        .attr('fill', d => (prov(d) ? 'var(--paper)' : inCur(d.year) ? 'var(--red)' : 'currentColor'))
        .on('mouseenter', function (e, d) {
          d3.select(this).attr('r', 7);
          const tip = document.createElement('div');
          tip.className = 'chart-tip is-on';
          const n = d.l.n_obs;
          tip.innerHTML = `<strong>${d.year} · ${prov(d) ? '≈' : ''}${fmtUSD(d.l.price_usd)} per ${unitText}</strong><br>` +
            `Median of ${n} printed price${n === 1 ? '' : 's'}` + ((d.l.cities || []).length ? ` · ${d.l.cities.join(', ')}` : '');
          document.body.appendChild(tip);
          const r = e.target.getBoundingClientRect();
          tip.style.left = (r.left + 12) + 'px';
          tip.style.top = (r.top - tip.offsetHeight - 8) + 'px';
        })
        .on('mouseleave', function () {
          d3.select(this).attr('r', 5);
          document.querySelectorAll('.chart-tip').forEach(t => t.remove());
        });

      const boxes = [], FS = 8.5, CW = 4.4;
      const hit = b => boxes.some(o => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0) ||
        data.some(o => { const cx = X(o), cy = Y(o); return cx > b.x0 - 5 && cx < b.x1 + 5 && cy > b.y0 - 5 && cy < b.y1 + 5; });
      data.filter(d => inCur(d.year)).forEach(d => {
        const txt = (prov(d) ? '≈' : '') + fmtUSD(d.l.price_usd), w = txt.length * CW;
        for (const yy of [Y(d) - 10, Y(d) + 10 + FS]) {
          const b = { x0: X(d) - w / 2, x1: X(d) + w / 2, y0: yy - FS, y1: yy + 2 };
          if (hit(b) || b.y0 < 0) continue;
          boxes.push(b);
          svg.append('text').attr('class', 'chart-median-label is-current').attr('x', X(d)).attr('y', yy)
            .attr('text-anchor', 'middle').attr('fill', 'var(--red)').style('font-size', FS + 'px').text(txt);
          break;
        }
      });
    }

    // ---------- updateEdition ----------
    function updateEdition() {
      renderEdition();
    }

    // Expose for later steps
    window.EditionState = {
      get region() { return selR; },
      get period() { return selP; },
      get periodObj() { return periodById[selP]; },
      get regions() { return regions; },
      get periods() { return periods; },
      get byPeriod() { return byPeriod; },
      get sections() { return sections; },
      get selectedGood() { return selectedGood; },
      setRegion: r => { selR = r; fixPeriod(); updateURL(); updateEdition(); },
      setPeriod: p => { if (hasData(selR, p)) { selP = p; updateURL(); updateEdition(); } },
      setSelectedGood: g => togglePick(g, true),
      renderEdition,
      buildPension,
      updateEdition,
      fmtUSD,
      buildReceipt,
      drawReceiptLine,
      drawDearerLine,
    };

    // Initialize bar selects after EditionState is available
    populateBarSelects();
    updateBarSectionLinks();

    mountBreadBalance();
    updateEdition();
  }

  // ---------- engraved map ----------
  const G = { '09': 'New England', '23': 'New England', '25': 'New England', '33': 'New England', '44': 'New England', '50': 'New England',
    '34': 'Mid-Atlantic', '36': 'Mid-Atlantic', '42': 'Mid-Atlantic', '10': 'Mid-Atlantic', '24': 'Mid-Atlantic', '11': 'Mid-Atlantic',
    '51': 'South', '54': 'South', '37': 'South', '45': 'South', '13': 'South', '21': 'South', '47': 'South', '28': 'South', '01': 'South' };
  if (window.d3 && window.topojson) {
    Promise.all([
      d3.json('https://cdn.jsdelivr.net/npm/us-atlas@3.0.1/states-10m.json'),
      d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json'),
    ]).then(([us, w]) => {
      const svg = d3.select('#map');
      const frame = { type: 'MultiPoint', coordinates: [[-92, 24.5], [-64, 24.5], [-92, 47.5], [-64, 47.5]] };
      const pr = d3.geoConicConformal().parallels([30, 45]).rotate([80, 0]).fitExtent([[0, 0], [640, 440]], frame);
      const pa = d3.geoPath(pr);
      const st = topojson.feature(us, us.objects.states).features;
      const cs = topojson.feature(w, w.objects.countries).features;
      const defs = svg.append('defs');
      const p = defs.append('pattern').attr('id', 'hr').attr('width', 7).attr('height', 7).attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)');
      p.append('rect').attr('width', 7).attr('height', 7).style('fill', 'var(--paper)');
      p.append('line').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 7).style('stroke', 'var(--red)').attr('stroke-width', 2.6);
      defs.append('clipPath').attr('id', 'fc').append('rect').attr('width', 640).attr('height', 440);
      const g = svg.append('g').attr('clip-path', 'url(#fc)');
      const land = { type: 'FeatureCollection', features: [
        ...st.filter(f => !['02', '15', '72', '78', '60', '66', '69'].includes(f.id)),
        ...cs.filter(c => ['124', '484', '192', '44'].includes(String(c.id)))] };
      for (let k = 8; k >= 1; k--) {
        g.append('path').attr('d', pa(land)).attr('fill', 'none').style('stroke', 'currentColor').attr('stroke-width', k * 14 + 1.6).attr('stroke-opacity', k > 5 ? 0.3 : 0.7);
        g.append('path').attr('d', pa(land)).attr('fill', 'none').style('stroke', 'var(--paper)').attr('stroke-width', k * 14);
      }
      g.append('path').attr('d', pa(land)).style('fill', 'var(--paper)').style('stroke', 'currentColor').attr('stroke-width', 1.8);
      g.selectAll('.reg').data(st.filter(f => G[f.id])).join('path').attr('class', 'reg').attr('d', pa)
        .attr('data-r', f => G[f.id]).style('cursor', 'pointer')
        .on('click', (e, f) => {
          const r = G[f.id];
          window.EditionState.setRegion(r);
        });
      g.append('path').attr('d', pa(topojson.mesh(us, us.objects.states, (a, b) => a !== b && G[a.id] !== G[b.id])))
        .attr('fill', 'none').style('stroke', 'currentColor').attr('stroke-width', 2.2);
      g.append('path').attr('d', pa(topojson.mesh(us, us.objects.states, (a, b) => a !== b && G[a.id] === G[b.id] && G[a.id])))
        .attr('fill', 'none').style('stroke', 'currentColor').attr('stroke-width', 0.9).attr('stroke-dasharray', '3 4');
      [['New England', [-68.0, 40.7], 'N. England'], ['Mid-Atlantic', [-77.8, 41.6], 'Mid-Atlantic'], ['South', [-80.6, 34.0], 'South']].forEach(([n, ll, t]) => {
        const xy = pr(ll);
        g.append('text').attr('class', 'rl').attr('data-r', n).attr('x', xy[0]).attr('y', xy[1]).attr('text-anchor', 'middle')
          .style('font-family', "'IM Fell English SC', serif").attr('font-size', 34).attr('letter-spacing', 1).text(t);
      });
      const uk = { type: 'FeatureCollection', features: cs.filter(c => ['826', '372'].includes(String(c.id))) };
      const bx = [470, 10, 160, 140];
      const ip = d3.geoMercator().fitExtent([[bx[0] + 16, bx[1] + 34], [bx[0] + bx[2] - 16, bx[1] + bx[3] - 10]], uk);
      svg.append('rect').attr('x', bx[0]).attr('y', bx[1]).attr('width', bx[2]).attr('height', bx[3]).style('fill', 'var(--paper)').style('stroke', 'currentColor').attr('stroke-width', 1.8);
      svg.selectAll('.uk').data(uk.features).join('path').attr('class', 'reg').attr('data-r', f => String(f.id) === '826' ? 'Britain' : 'x')
        .attr('d', d3.geoPath(ip)).style('stroke', 'currentColor').attr('stroke-width', 1.2).style('cursor', 'pointer')
        .on('click', (e, f) => { if (String(f.id) === '826') { window.EditionState.setRegion('Britain'); } });
      svg.append('text').attr('class', 'rl').attr('data-r', 'Britain').attr('x', bx[0] + 10).attr('y', bx[1] + 28)
        .style('font-family', "'IM Fell English SC', serif").attr('font-size', 28).text('Britain');

      initFromReceipts();
    }).catch(() => { $('cap').textContent = '(The map needs the map files from the web.)'; initFromReceipts(); });
  } else {
    initFromReceipts();
  }

  // ---------- histLines ----------
  function histLines(goods, el) {
    const S = window.EditionState; if (!S || !el) return;
    const selR = S.region, selP = S.period, fmtUSD = S.fmtUSD;
    const byPK = (r, p) => S.byPeriod.find(b => b.region === r && b.period === p);
    const P = S.periods.map(p => p.id);
    const SHORT = { colonial: 'Colonial', war: 'War', confederation: 'Confed.', '1790s': '1790s', '1800s': '1800s' };
    const COL = ['var(--ink)', 'var(--red)'];
    const series = goods.map((g, i) => {
      let unit = null;
      const pts = P.map(pid => { const l = byPK(selR, pid)?.lines?.find(x => x.product === g && x.status === 'ok'); if (l && !unit) unit = l.unit;
        return { pid, v: l ? l.price_usd : null }; });
      const sel = pts.find(d => d.pid === selP && d.v != null) || pts.find(d => d.v != null);
      return { g, i, unit: unit === 'quart' ? 'qt' : (unit || 'lb'), pts, base: sel, name: g === 'bread' ? 'ship bread' : g };
    });
    // v43: always an index. Base = first period in which every chosen good has a price (= 100), so two goods start together.
    const index = true;
    const basePid = P.find(pid => series.every(s => s.pts.find(d => d.pid === pid && d.v != null)));
    if (!basePid) { el.innerHTML = '<p class="small">Not printed in this region.</p>'; return; }
    series.forEach(s => { s.base = s.pts.find(d => d.pid === basePid); });
    const val = (s, d) => d.v == null ? null : d.v / s.base.v * 100;
    const all = series.flatMap(s => s.pts.map(d => val(s, d)).filter(v => v != null));
    if (!all.length) { el.innerHTML = '<p class="small">Not printed in this region.</p>'; return; }
    const W = 420, H = 270, m = { top: 48, right: 22, bottom: 34, left: 62 }, iw = W - m.left - m.right, ih = H - m.top - m.bottom;
    const lo = Math.min(...all), hi = Math.max(...all), pad = (hi - lo) * 0.12 || hi * 0.1;
    const y = d3.scaleLinear().domain([Math.max(0, lo - pad), hi + pad]).nice().range([ih, 0]);
    const x = d3.scalePoint().domain(P).range([0, iw]).padding(0.35);
    const fmt = v => index ? Math.round(v) : fmtUSD(v);
    el.innerHTML = '';
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('class', 'hl');
    const leg = svg.append('g').attr('transform', `translate(${m.left},16)`);
    let lx = 0;
    series.forEach(s => {
      const gg = leg.append('g').attr('transform', `translate(${lx},0)`);
      gg.append('line').attr('x1', 0).attr('x2', 22).attr('y1', -4).attr('y2', -4).attr('stroke', COL[s.i]).attr('stroke-width', 2.4).attr('stroke-dasharray', s.i ? '6 3' : null);
      const t = gg.append('text').attr('x', 28).attr('y', 0).style('font-family', 'var(--label)').style('font-size', '15px').style('fill', COL[s.i]).text(`${s.name} — per ${s.unit}`);
      lx += 28 + t.node().getComputedTextLength() + 22;
    });
    const g = svg.append('g').attr('transform', `translate(${m.left},${m.top})`);
    g.append('g').attr('class', 'axis').call(d3.axisLeft(y).ticks(5).tickFormat(fmt)).selectAll('text').style('font-family', 'var(--mono)').style('font-size', '13px');
    g.append('g').attr('class', 'axis').attr('transform', `translate(0,${ih})`).call(d3.axisBottom(x).tickFormat(d => SHORT[d] || d))
      .selectAll('text').style('font-family', 'var(--label)').style('font-size', '12px').style('font-weight', d => d === selP ? 'bold' : null);
    g.append('text').attr('transform', 'rotate(-90)').attr('x', -ih / 2).attr('y', -50).attr('text-anchor', 'middle')
      .style('font-family', 'var(--text)').style('font-size', '13px').style('font-style', 'italic').style('fill', 'var(--ink-2)')
      .text(`index, ${SHORT[basePid] || basePid} = 100`);
    g.append('line').attr('x1', x(selP)).attr('x2', x(selP)).attr('y1', -6).attr('y2', ih).attr('stroke', 'var(--ink)').attr('stroke-dasharray', '5 4').attr('opacity', 0.45);
    g.append('line').attr('x1', 0).attr('x2', iw).attr('y1', y(100)).attr('y2', y(100)).attr('stroke', 'var(--ink-2)').attr('stroke-dasharray', '2 3').attr('opacity', 0.7);
    series.forEach(s => {
      const pts = s.pts.map(d => ({ ...d, y: val(s, d) }));
      const line = d3.line().defined(d => d.y != null).x(d => x(d.pid)).y(d => y(d.y)).curve(d3.curveLinear);
      const known = pts.filter(d => d.y != null);
      g.append('path').attr('d', d3.line().x(d => x(d.pid)).y(d => y(d.y))(known)).attr('fill', 'none').attr('stroke', COL[s.i]).attr('stroke-width', 1).attr('stroke-dasharray', '2 4').attr('opacity', 0.5);
      g.append('path').attr('d', line(pts)).attr('fill', 'none').attr('stroke', COL[s.i]).attr('stroke-width', 2.4).attr('stroke-dasharray', s.i ? '6 3' : null);
      known.forEach(d => {
        const on = d.pid === selP;
        g.append('circle').attr('cx', x(d.pid)).attr('cy', y(d.y)).attr('r', on ? 5.5 : 3.8).attr('fill', on ? COL[s.i] : 'var(--paper)').attr('stroke', COL[s.i]).attr('stroke-width', 1.8)
          .append('title').text(`${s.name}, ${SHORT[d.pid]}: ${Math.round(d.y)} (${SHORT[basePid]} = 100) · ${fmtUSD(d.v)} per ${s.unit}`);
        if (series.length === 1 || on) g.append('text').attr('x', x(d.pid)).attr('y', y(d.y) + (s.i ? 18 : -10)).attr('text-anchor', 'middle')
          .style('font-family', 'var(--mono)').style('font-size', '13px').style('font-weight', on ? 'bold' : null).style('fill', COL[s.i])
          .text(Math.round(d.y));
      });
      if (series.length === 1) pts.filter(d => d.y == null).forEach(d => g.append('text').attr('x', x(d.pid)).attr('y', ih - 6).attr('text-anchor', 'middle')
        .style('font-family', 'var(--text)').style('font-size', '11px').style('font-style', 'italic').style('fill', 'var(--ink-2)').text('not printed'));
    });
    d3.select(el).append('p').attr('class', 'small hl-note').text(`Each good's price in the ${SHORT[basePid] || basePid} period = 100: 200 means twice as dear, 50 half the price. Point at a dot for the price in dollars.`);
  }

  // ---------- hist ----------
  function hist(product, quiet, target) {
    const S = window.EditionState;
    if (!S) return;
    if (!quiet) S.setSelectedGood(product);
    const selR = S.region, selP = S.period;
    const byPeriodKey = (r, p) => S.byPeriod.find(b => b.region === r && b.period === p);
    const periodIds = S.periods.map(p => p.id);
    const periodById = Object.fromEntries(S.periods.map(p => [p.id, p]));
    const fmtUSD = S.fmtUSD;
    const rec = byPeriodKey(selR, selP);
    let unit = 'lb';
    if (rec && rec.lines) {
      const line = rec.lines.find(l => l.product === product && l.status === 'ok');
      if (line) unit = line.unit;
    }
    const unitText = unit === 'quart' ? 'qt' : unit;
    const histEl = target || $('hist');
    if (!histEl) return;

    const periodData = periodIds.map(pid => {
      const recP = byPeriodKey(selR, pid);
      const line = recP?.lines?.find(l => l.product === product && l.status === 'ok');
      return {
        period: pid,
        label: periodById[pid].label,
        price: line?.price_usd ?? null,
        hasData: !!line
      };
    });

    const width = 420, height = 250;
    const margin = { top: 34, right: 10, bottom: 46, left: 62 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const prices = periodData.filter(d => d.hasData).map(d => d.price);
    const maxPrice = prices.length ? Math.max(...prices) : 1;
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const pad = (maxPrice - minPrice) * 0.1 || maxPrice * 0.1;
    const yScale = d3.scaleLinear()
      .domain([minPrice - pad, maxPrice + pad])
      .range([innerH, 0]);
    const xScale = d3.scaleBand()
      .domain(periodData.map(d => d.period))
      .range([0, innerW])
      .padding(0.3);

    histEl.innerHTML = '';
    const svg = d3.select(histEl).append('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    g.append('g')
      .attr('class', 'axis')
      .call(d3.axisLeft(yScale).tickFormat(fmtUSD).ticks(5))
      .selectAll('text').style('font-family', 'var(--mono)').style('font-size', '14px');

    g.append('g')
      .attr('class', 'axis')
      .attr('transform', `translate(0,${innerH})`)
      .call(d3.axisBottom(xScale).tickFormat(d => ({ colonial: 'Colonial', war: 'War', confederation: 'Confed.', '1790s': '1790s', '1800s': '1800s' })[d] || periodById[d].label))
      .selectAll('text').style('font-family', 'var(--label)').style('font-size', '11px');

    g.append('text')
      .attr('x', innerW / 2)
      .attr('y', -10)
      .attr('text-anchor', 'middle')
      .style('font-family', 'var(--label)')
      .style('font-size', '15px')
      .style('letter-spacing', '0.06em')
      .text(`${product === 'bread' ? 'ship bread' : product} — per ${unitText}`);

    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -innerH / 2)
      .attr('y', -50)
      .attr('text-anchor', 'middle')
      .style('font-family', 'var(--text)')
      .style('font-size', '14px')
      .style('font-style', 'italic')
      .style('fill', 'var(--ink-2)')
      .text('US dollars');

    g.selectAll('.hist-bar')
      .data(periodData)
      .enter().append('g')
      .attr('class', d => `hist-bar ${d.hasData ? 'has-data' : 'no-data'}`)
      .attr('transform', d => `translate(${xScale(d.period)},0)`)
      .each(function (d) {
        const barG = d3.select(this);
        const bw = xScale.bandwidth();

        if (d.hasData) {
          const y = yScale(d.price);
          const h = innerH - y;
          barG.append('rect')
            .attr('x', 0)
            .attr('y', y)
            .attr('width', bw)
            .attr('height', h)
            .attr('fill', d.period === selP ? 'var(--ink)' : 'currentColor')
            .attr('opacity', d.period === selP ? 1 : 0.6);

          barG.append('text')
            .attr('x', bw / 2)
            .attr('y', y - 4)
            .attr('text-anchor', 'middle')
            .style('font-family', 'var(--mono)')
            .style('font-size', '14px')
            .style('fill', d.period === selP ? 'var(--ink)' : 'currentColor')
            .style('font-weight', d.period === selP ? 'bold' : 'normal')
            .text(fmtUSD(d.price));
        } else {
          barG.append('rect')
            .attr('x', 0)
            .attr('y', innerH - 30)
            .attr('width', bw)
            .attr('height', 30)
            .attr('fill', 'none')
            .attr('stroke', 'currentColor')
            .attr('stroke-width', 1)
            .attr('stroke-dasharray', '4 4');

          barG.append('text')
            .attr('x', bw / 2)
            .attr('y', innerH - 10)
            .attr('text-anchor', 'middle')
            .style('font-family', 'var(--text)')
            .style('font-size', '12px')
            .style('font-style', 'italic')
            .style('fill', 'var(--ink-2)')
            .text('not printed');
        }
      });

    const selX = xScale(selP) + xScale.bandwidth() / 2;
    g.append('line')
      .attr('x1', selX)
      .attr('y1', 0)
      .attr('x2', selX)
      .attr('y2', innerH)
      .attr('stroke', 'var(--ink)')
      .attr('stroke-width', 1.5)
      .attr('stroke-dasharray', '6 4')
      .attr('opacity', 0.5);
  }
})();