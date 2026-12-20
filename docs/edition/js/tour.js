// tour.js · the welcome card and the guided tour
// edition_v45 (2026-12-20): joined from the files below, in this order. The original files are kept in viz/assets/.

// ======================================================================
// from tour_v7c.js
// ======================================================================
// tour_v7c.js (2026-12-09, Claude chat) = tour_v7b.js + Prices Current in ONE step (receipt, Your Market and the chart together); bread loaves drawn in full ink while the tour runs (tour_v7c.css), the slip says which are estimates.
// was: tour_v7b.js (2026-12-09, Claude chat) = tour_v7.js + the bread step frames down to the loaf row (Sara: the loaves were cut off).
// was: tour_v7.js (2026-12-09, Claude chat) = tour_v5.js + no grey side strip (the page around the frame is dimmed, slip on the dim area), slip width and zoom area fit any window, region+period in one step, one Money step + Continental step, receipt and Your Market in one step, bread title inside the frame, union steps respect maxH.
// was: tour_v5.js (2026-12-08) = tour_v4.js + the pension period step says what changed (baskets before and after) + the two bread steps (same view, felt like a double click) merged into one + the slip lives in its own grey strip on the right (it never covers the page) + fixes from Sara's test: an open detail box (opened by the tour OR by the reader) now really closes on Next/Back/Leave (the page has two .z-x buttons, v4 clicked the wrong one); Leave the tour goes back to Your Edition at the top; while the tour runs the detail box sits on the left so the slip never covers it (tour_v3.css).
// was: tour_v4.js (2026-12-08) = tour_v3.js + Sara's notes: an open detail box closes when you move on; the "Explore more" steps open the detail FOR the reader (Money, Bread); receipt step frames only the visible receipt (full receipt optional); Your Market frames the whole block; the notices step shows the left column (news of the period), not the faded ads.
// was: tour_v3.js (2026-12-08) = tour_v2.js + frames measured from the screen (were misplaced), slip placed right next to the framed part, bigger overview (top of the page), smaller labels, and the tour runs on a demo edition (Mid-Atlantic, 1790s: every section has data) and puts the reader's edition back at the end.
// was: tour_v2.js (2026-12-08) · guided tour MOCKUP 2 (Sara: guide every section; some steps done FOR the reader; extra steps behind "Explore more in this section").
// The page zooms out, a frame points at the exact control, a slip explains it. Back / Next / Skip to next section / Leave; Esc and arrow keys.
// Steps with x:true are extras: Next jumps over them; "Explore more in this section" walks them. Steps with act() change the page and undo it when you leave the step.
(() => {
  const ES = () => window.EditionState;
  const STEPS = [
    { ch: 'The page', sel: null, t: 'How this paper is made',
      p: 'Four stories fill the middle of the page, built from prices printed in the newspapers of the time. The side columns carry real news and notices from the same region and years.',
      maxH: 2700, frames: [['.col--left', 'News of the times'], ['.center', 'The four stories'], ['.col--side', 'Notices of the day']] },
    { ch: 'Your edition', union: ['.b3-reg', '.b3-per'], sel: ['.b3-reg'], t: 'Choose a region and a period', p: 'Click a region on the map or in the list, then a period. Every price, coin and notice on the page changes with your choice.' },
    { ch: 'I · The Money', sel: ['#money-coins:not([hidden])', '#z-money'], t: 'The money in your pocket', p: 'Americans still priced goods in pounds, shillings and pence. Each coin or bill shows what it was worth in dollars then, and about what that is in today\'s dollars.' },
    { ch: 'I · The Money', sel: ['#money:not([hidden])', '#z-money'], maxH: 1100, t: 'Not worth a Continental', p: 'During the war Congress paid its bills by printing paper dollars, with no gold or silver behind them, only a promise of future taxes. It kept printing, and the money lost its value.',
      act: () => { const S = ES(); if (!S) return null; const orig = S.period; const w = (S.periods || []).find(x => /war/i.test(x.id + ' ' + (x.label || ''))); if (!w || w.id === orig) return null; S.setPeriod(w.id); return { w: 'We changed the period to the War of Independence for you.', undo: () => S.setPeriod(orig) }; } },
    { ch: 'I · The Money', x: true, zoom: '#z-money .zt', t: 'The full story', p: 'Every Open › shows a story large, over the page. Close it with ✕ or Esc.', act: () => openZoom('#z-money .zt', 'We opened The Money for you.') },
    { ch: 'II · Prices Current', union: ['#z-market .rec-wrap', '#z-market .basket'], sel: ['#z-market .rec-wrap', '#rec'], maxH: 1000, t: 'Strike out what you would not buy', p: 'Click the name of a good to strike it out. Your Market shows how much the goods you kept rose or fell against the period before. Click any price to follow that good, period by period.',
      act: () => { const r = [...document.querySelectorAll('#rec .ln:not(.off)')].find(l => l.querySelector('.n')) ; if (!r) return null; r.querySelector('.n').click(); r.classList.add('tour-pulse'); return { w: `We struck out ${r.dataset.product} for you.`, undo: () => { r.classList.remove('tour-pulse'); if (r.classList.contains('off')) r.querySelector('.n').click(); } }; } },
    { ch: 'II · Prices Current', x: true, sel: ['#yby'], maxH: 900, t: 'Year by year', p: 'The same goods, year after year, with the newspaper each price came from.',
      act: () => { const d = document.getElementById('yby'); if (!d || d.open) return null; d.open = true; return { undo: () => { d.open = false; } }; } },
    { ch: 'III · The Assize of Bread', union: ['#z-bread > .zt', '#z-bread > .kicker', '#bread .bt', '#bread .bal', '#bread .verdict', '#bread .bb-strip'], sel: ['#bread', '#z-bread'], t: 'Weighed by law', p: 'The law set the price and weight of bread by the price of flour, and bakers had to follow it. The balance shows how much bread the same money bought. Loaves worked out from the price of flour are estimates.' },
    { ch: 'III · The Assize of Bread', x: true, zoom: '#z-bread .rec-more', t: 'Every notice', p: 'The balance large, with every assize notice behind it.', act: () => openZoom('#z-bread .rec-more', 'We opened the bread for you.') },
    { ch: 'IV · The Pension', sel: ['.pl-unit', '#pension-iv'], t: 'The measure', p: 'One basket: a year of bare necessities for a family of three, priced in your edition.' },
    { ch: 'IV · The Pension', sel: ['.pl-row', '#pension-iv'], t: 'One man', p: 'His wound as written in the printed list, his pension, and how many baskets it bought in a year.' },
    { ch: 'IV · The Pension', sel: ['.pl-tab', '#pension-iv'], maxH: 950, t: 'Same pension, another period', p: 'The pension stayed the same; prices did not. Look at the first man.',
      act: () => { const S = ES(); if (!S) return null; const orig = S.period; const bs = [...document.querySelectorAll('.per-pick button[data-p]')]; const on = bs.findIndex(b => b.classList.contains('on')); const nx = bs.slice(on + 1).find(b => !b.disabled && b.dataset.p !== orig) || bs.find(b => !b.disabled && b.dataset.p !== orig); if (!nx) return null; const read = () => { const r = document.querySelector('.pl-row'); return r ? { b: (r.querySelector('.pl-n b') || {}).textContent, usd: (r.querySelector('.pl-usd') || {}).textContent } : null; }; const before = read(), was = (bs[on] || {}).textContent; S.setPeriod(nx.dataset.p); const w = () => { const after = read(); return before && after && before.b && after.b ? `We changed the period from ${was} to ${nx.textContent.trim()} for you. The same ${after.usd} a year bought ${before.b} baskets in the ${was}, and ${after.b} in the ${nx.textContent.trim()}.` : `We changed the period to ${nx.textContent.trim()} for you.`; }; return { w, undo: () => S.setPeriod(orig) }; } },
    { ch: 'The news', union: ['.col--left #news', '.col--left > .kicker', '.col--left > .body'], sel: ['.col--left'], maxH: 1100, t: 'News of the times', p: 'What happened in your region in these years. Further down, and on the right, real advertisements printed in the same papers.' },
    { ch: 'Your turn', sel: null, t: 'Now read the paper', p: 'Blue titles open each story. Begin with your edition.' },
  ];
  const paper = document.querySelector('.paper'); if (!paper) return;
  let i = -1, saved = null, slip = null, frames = null, live = null, side = null;
  const zf = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  const find = sels => { for (const s of sels || []) { const el = paper.querySelector(s); if (el && el.offsetWidth) return el; } return null; };
  const box = el => { const pr = paper.getBoundingClientRect(), r = el.getBoundingClientRect(), k = pr.width / paper.offsetWidth; return { x: (r.left - pr.left) / k, y: (r.top - pr.top) / k, w: r.width / k, h: r.height / k }; };
  let demo = null;
  function demoEdition() { const S = ES(); if (!S) return; demo = { r: S.region, p: S.period }; const p = (S.periods || []).find(x => /1790/.test(x.label || x.id)); if (S.region !== 'Mid-Atlantic') S.setRegion('Mid-Atlantic'); if (p && S.period !== p.id) S.setPeriod(p.id); }
  function readerEdition() { const S = ES(); if (!S || !demo) return; if (S.region !== demo.r) S.setRegion(demo.r); if (S.period !== demo.p) S.setPeriod(demo.p); demo = null; }
  const zoomOpen = () => document.body.classList.contains('z-open');
  const closeZoom = () => { if (!zoomOpen()) return; document.querySelectorAll('.z-box').forEach(bx => { if (!bx.hidden) { const x = bx.querySelector(':scope > .z-x'); x && x.click(); } }); if (zoomOpen()) { const bk = document.querySelector('.z-back:not([hidden])'); bk && bk.click(); } };
  function openZoom(sel, w) { const t = document.querySelector(sel); if (!t) return null; t.click(); return { w, undo: closeZoom }; }
  const nextMain = n => { let k = n + 1; while (k < STEPS.length && STEPS[k].x) k++; return k; };
  const prevStep = n => { let k = n - 1; while (k > 0 && STEPS[k].x && !(STEPS[n].x)) k--; return k; };
  const nextChapter = n => { let k = n + 1; while (k < STEPS.length && (STEPS[k].ch === STEPS[n].ch || STEPS[k].x)) k++; return k; };

  function start() {
    if (i >= 0) return;
    demoEdition();
    window.scrollTo(0, 0);
    saved = { w: paper.offsetWidth, l: paper.offsetLeft, t: paper.offsetTop };
    document.body.classList.add('tour-on');
    Object.assign(paper.style, { width: saved.w + 'px', left: saved.l + 'px', top: saved.t + 'px', transform: 'translate(0px,0px) scale(1)' });
    void paper.offsetWidth;
    frames = document.createElement('div'); frames.className = 'tour-frames'; paper.appendChild(frames);
    slip = document.createElement('div'); slip.className = 'tour-slip'; slip.setAttribute('role', 'dialog'); slip.setAttribute('aria-label', 'Guided tour');
    slip.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (a) act(a.dataset.a); });
    document.body.appendChild(slip);
    go(0);
  }
  function undo() { if (live && live.undo) live.undo(); live = null; }
  function act(a) {
    if (a === 'next') { const k = STEPS[i].x ? i + 1 : nextMain(i); k < STEPS.length ? go(k) : end(null); }
    else if (a === 'more') go(i + 1);
    else if (a === 'skip') { const k = nextChapter(i); k < STEPS.length ? go(k) : end(null); }
    else if (a === 'back' && i > 0) go(prevStep(i));
    else if (a === 'quit') end(paper.querySelector('.band3') || null);
  }
  function go(n) {
    undo(); closeZoom(); i = n; const st = STEPS[n];
    if (st.act) { try { live = st.act(); } catch (e) { console.warn('tour step action failed', e); live = null; } }
    setTimeout(() => layout(n), st.act ? 350 : 0);
  }
  function layout(n) {
    if (i !== n) return;
    const st = STEPS[n];
    const z = zf(), VW = innerWidth / z, VH = innerHeight / z, M = 30, slipW = 340, gap = 34;
    // on small screens the whole page is scaled down (top_v24.js); the slip is scaled back up so it stays readable
    const ks = Math.max(1, Math.min(1.5, 0.85 / z));
    slip.style.width = slipW + 'px'; slip.style.maxHeight = ((VH - M * 2) / ks) + 'px';
    slip.style.transformOrigin = 'right center'; slip.style.transform = `translateY(-50%) scale(${ks})`;
    const panelW = slipW * ks + M * 2, areaW = VW - panelW - M, areaH = VH - M * 2;
    document.body.style.setProperty('--tour-area', (areaW + M) + 'px');
    slip.style.right = 'auto'; slip.style.left = (VW - slipW - M) + 'px';
    if (st.zoom) { frames.innerHTML = ''; document.body.classList.add('tour-zoomstep'); }
    let target = st.zoom ? null : st.sel ? find(st.sel) : null;
    const pad = target ? 18 : 0;
    let ub = null;
    if (st.union && !st.zoom) { const els = st.union.map(q => paper.querySelector(q)).filter(e => e && e.offsetWidth).map(box); if (els.length) { const x1 = Math.min(...els.map(e => e.x)), y1 = Math.min(...els.map(e => e.y)), x2 = Math.max(...els.map(e => e.x + e.w)), y2 = Math.max(...els.map(e => e.y + e.h)); ub = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 }; if (st.maxH) ub.h = Math.min(ub.h, st.maxH); target = target || els[0]; } }
    let b = ub ? { ...ub } : target ? box(target) : { x: 0, y: 0, w: paper.offsetWidth, h: paper.offsetHeight };
    if (!target && st.maxH) b.h = Math.min(b.h, st.maxH);
    if (target && st.maxH && !ub) b.h = Math.min(b.h, st.maxH);
    // small targets: show some of the page around them
    const minW = 560, minH = 380, f = { ...b };
    if (target && b.w < minW) { b.x -= (minW - b.w) / 2; b.w = minW; }
    if (target && b.h < minH) { b.y -= (minH - b.h) / 2; b.h = minH; }
    if (!st.zoom) {
    const s = Math.min(areaW / (b.w + pad * 2), areaH / (b.h + pad * 2), 1.15);
    const X0 = M + (areaW - b.w * s) / 2, Y0 = M + (areaH - b.h * s) / 2;
    paper.style.transform = `translate(${X0 - saved.l - b.x * s}px,${Y0 - saved.t - b.y * s}px) scale(${s})`;
    frames.innerHTML = '';
    document.body.classList.toggle('tour-zoomstep', !!st.zoom);
    const list = st.frames ? st.frames.map(([sel, lab]) => [paper.querySelector(sel), lab, 6]) : target ? [[target, '', pad]] : [];
    list.forEach(([el, lab, fp]) => {
      if (!el) return;
      const q = el === target ? f : box(el); if (!target && st.maxH) q.h = Math.min(q.h, st.maxH - q.y);
      const d = document.createElement('div'); d.className = 'tour-frame' + (st.frames ? '' : ' tour-frame--dim');
      Object.assign(d.style, { left: (q.x - fp) + 'px', top: (q.y - fp) + 'px', width: (q.w + fp * 2) + 'px', height: (q.h + fp * 2) + 'px', borderWidth: (4 / s) + 'px', borderRadius: (16 / s) + 'px' });
      if (lab) { const t = document.createElement('span'); t.className = 'tour-lab'; t.textContent = lab; t.style.fontSize = (13 / s) + 'px'; t.style.top = (40 / s) + 'px'; t.style.maxWidth = (q.w - 20) + 'px'; t.style.whiteSpace = 'normal'; t.style.textAlign = 'center'; d.appendChild(t); }
      frames.appendChild(d);
    });
    }
    const chap = STEPS.filter(s => s.ch === st.ch), k = chap.indexOf(st) + 1;
    const hasMore = !st.x && STEPS[n + 1] && STEPS[n + 1].x;
    const last = nextMain(n) >= STEPS.length && !hasMore;
    const showSkip = !last && k < chap.filter(s => !s.x || st.x).length;
    slip.innerHTML = `<p class="tour-k">The Tour<span class="tour-ch">${st.ch} · ${k} of ${chap.length}</span></p>`
      + `<h3 class="tour-t">${st.t}</h3><p class="tour-p">${st.p}</p>`
      + (live && live.w ? `<span class="tour-w">☞ ${typeof live.w === 'function' ? live.w() : live.w}</span>` : '')
      + (hasMore ? '<button type="button" class="tour-more" data-a="more">Explore more in this section ›</button>' : '')
      + `<div class="tour-b">${n > 0 ? '<button type="button" data-a="back">‹ Back</button>' : ''}`
      + (showSkip ? '<button type="button" class="tour-skip" data-a="skip">Skip section</button>' : '')
      + `<button type="button" class="tour-next" data-a="next">${last ? 'Read the paper ›' : 'Next ›'}</button></div>`
      + `<button type="button" class="tour-x" data-a="quit">Leave the tour</button>`;
    slip.querySelector('.tour-next').focus({ preventScroll: true });
  }
  function end(el) {
    try { undo(); } catch (e) { live = null; } closeZoom(); i = -1; try { readerEdition(); } catch (e) {}
    document.body.classList.remove('tour-on', 'tour-zoomstep');
    ['width', 'left', 'top', 'transform'].forEach(k => paper.style[k] = '');
    frames && frames.remove(); slip && slip.remove(); side && side.remove(); frames = slip = side = null;
    if (el) el.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
    const spots = document.querySelectorAll('.zo, .rec-more, .maplegend li, .per-pick button:not([disabled])');
    spots.forEach(s => s.classList.add('tour-pulse'));
    setTimeout(() => spots.forEach(s => s.classList.remove('tour-pulse')), 8000);
  }
  addEventListener('keydown', e => { if (i < 0) return; if (e.key === 'Escape') act('quit'); else if (e.key === 'ArrowRight') act('next'); else if (e.key === 'ArrowLeft') act('back'); });
  addEventListener('resize', () => { if (i >= 0) layout(i); });
  const how = document.querySelector('.b3-how');
  if (how) { const b = document.createElement('button'); b.type = 'button'; b.className = 'tour-start'; b.textContent = 'Take the tour ›'; b.addEventListener('click', start); how.appendChild(b); }
  window.Tour = { start, go, end };
})();
;

// ======================================================================
// from welcome_v1.js
// ======================================================================
// welcome_v1.js (2026-12-08) · welcome card on load: what the paper is, how the page is built (news left, four stories centre, notices right), then "Read the paper" (close) or "Take the tour" (window.Tour.start from tour_v4.js). The "Take the tour" button under How to Explore stays for later.
(() => {
  const back = document.createElement('div'); back.className = 'wl-back';
  back.innerHTML = `<div class="wl" role="dialog" aria-modal="true" aria-labelledby="wl-t">
    <p class="wl-k">To the Reader</p>
    <h2 class="wl-t" id="wl-t">The Daily Cost of Revolution</h2>
    <hr class="wl-rule">
    <p class="wl-p">What did the Revolution cost the people who lived through it? This paper is built from prices printed in the newspapers of the time, before, during and after the war.</p>
    <div class="wl-map" aria-hidden="true">
      <div class="wl-col wl-col--side"><b>News</b>what happened in your region and years</div>
      <div class="wl-col wl-col--mid"><b>Four stories</b><ol><li>I · The Money</li><li>II · Prices Current</li><li>III · The Assize of Bread</li><li>IV · The Pension</li></ol></div>
      <div class="wl-col wl-col--side"><b>Notices</b>real advertisements from the same papers</div>
    </div>
    <p class="wl-cap">Choose a region and a period: every number on the page changes with your edition.</p>
    <div class="wl-b"><button type="button" class="wl-read">Read the paper</button><button type="button" class="wl-tour">Take the tour ›</button></div>
  </div>`;
  const close = () => { back.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); };
  back.querySelector('.wl-read').onclick = close;
  back.querySelector('.wl-tour').onclick = () => { close(); if (window.Tour) window.Tour.start(); };
  back.addEventListener('click', e => { if (e.target === back) close(); });
  document.addEventListener('keydown', esc);
  const show = () => { document.body.appendChild(back); back.querySelector('.wl-tour').focus(); };
  if (document.readyState === 'complete') show(); else addEventListener('load', show);
})();
;
