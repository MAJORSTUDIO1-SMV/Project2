// money.js · I · The Money: Not worth a Continental (war) and coin cards in dollars
// edition_v45 (2026-12-20): joined from the files below, in this order. The original files are kept in viz/assets/.

// ======================================================================
// from money_v11.js
// ======================================================================
// money_v11.js (= money_v8.js: timeline with the blue Webster months, figure on the right) — "Not worth a Continental": Webster's Philadelphia table, month slider, shrinking bills, today's dollars.
// Bills are drawn placeholders (final: public-domain NNC scans or Sara's engravings).
{
  const T = [[1.25],[1.5],[2],[2.5],[2.5],[2.5],[3],[3],[3],[3],[3],[4],
    [4],[5],[5],[6],[5],[4],[4],[5],[5],[5],[6],[6],
    [7,8,9],[10],[10,11],[12.5,14,16,22],[22,24],[22,20,18],[18,19,20],[20],[20,28],[30],[32,45],[45,38],
    [40,45],[45,55],[60,65],[60],[60],[60],[60,65],[65,75],[75],[75,80],[80,100],[100],
    [100],[100,120],[120,135],[135,200],[200,500]];   // Webster via Gouge ch. III (check against Webster 1791)
  // 2026 dollars per silver dollar of that year (BLS CPI extended by R. Sahr, officialdata.org; compare with MeasuringWorth)
  const CPI = { 1777: 31.9, 1778: 24.5, 1779: 27.6, 1780: 24.6, 1781: 30.5 };   // = 41.16 / dollar value of that year (same table as edmoney_v8.js)
  const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  // Sara's bill images (assets/money/). To add a denomination: put its image here; Sara can draw $20 and $60 (both printed in 1778 and 1779).
  const IMG = 'assets/money/';
  const FACES = [[1, 'bill_continental_1d_v1.png'], [5, 'bill_continental_5d_v1.png']];
  const fmt = v => ({ 1.25: '1¼', 1.5: '1½', 2.5: '2½', 12.5: '12½' }[v] || String(v));
  const money = d => d >= 1 ? '$' + d.toFixed(2) : (d * 100 >= 10 ? Math.round(d * 100) + '¢' : (d * 100 >= 1 ? (d * 100).toFixed(1) + '¢' : (d * 100).toFixed(2) + '¢'));
  const bill = (face, words, extra) => `<svg viewBox="0 0 250 118" ${extra}><rect x="1" y="1" width="248" height="116" fill="#efe4c8" stroke="#241c14" stroke-width="2"/><rect x="7" y="7" width="236" height="104" fill="url(#mn-h)" stroke="#241c14"/><rect x="14" y="14" width="222" height="90" fill="#efe4c8" stroke="#241c14" stroke-width=".7"/><circle cx="60" cy="59" r="27" fill="none" stroke="#241c14" stroke-width="1.5"/><text x="60" y="69" text-anchor="middle" font-family="IM Fell Double Pica, serif" font-size="26" fill="#241c14">${face}</text><text x="160" y="40" text-anchor="middle" font-family="IM Fell English SC, serif" font-size="12" fill="#241c14">CONTINENTAL CURRENCY</text><text x="160" y="68" text-anchor="middle" font-family="IM Fell Double Pica, serif" font-size="18" fill="#241c14">${words}</text><text x="160" y="92" text-anchor="middle" font-family="EB Garamond, serif" font-size="9" fill="#241c14">Philadelphia</text></svg>`;

  const root = document.getElementById('money');
  root.innerHTML = `
    <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="mn-h" width="3" height="3" patternUnits="userSpaceOnUse"><line x1="0" y1="1.5" x2="3" y2="1.5" stroke="#241c14" stroke-width=".5"/></pattern></defs></svg>
    <h2 class="lead mn-title">Not worth a <i>Continental</i></h2>
    <p class="mn-deck">Congress paid for the war by printing paper dollars. Philadelphia merchants wrote in their books how many paper dollars it took to buy <b>one silver dollar</b>.</p>
    <div class="mn-types">
      <div><img class="mn-ti mn-coin" src="${IMG}coin_spanish_dollar_v2.png" alt="Spanish milled silver dollar"><p class="mn-k">The measure</p><p class="mn-tt">Spanish milled dollar</p><p>Silver. Every price and every bill was counted against it.</p></div>
      <div><img class="mn-ti" src="${IMG}bill_continental_1d_v1.png" alt="Continental one dollar bill"><p class="mn-k">Continental currency</p><p class="mn-tt">Printed by Congress</p><p>1775–1779, bills from $⅙ to $80. <button type="button" class="mn-anat">How to read a bill ›</button></p></div>
      <div><img class="mn-ti" src="${IMG}bill_pennsylvania_5l_v1.png" alt="Pennsylvania five pounds bill"><p class="mn-k">Money of the states</p><p class="mn-tt">Pounds and shillings</p><p>One dollar was 7s 6d in Philadelphia, 8s in New York, 6s in Boston.</p></div>
      <div><img class="mn-ti" src="${IMG}bill_loanoffice_v2.png" alt="Loan office certificate"><p class="mn-k">Loan office certificate</p><p class="mn-tt">A loan, with interest</p><p>Not pocket money. Signed by Francis Hopkinson, Treasurer of Loans.</p></div>
    </div>
    <div class="mn-ctl">
      <button type="button" class="mn-arr" data-d="-1" aria-label="Earlier month">‹</button>
      <div class="mn-sl">
        <div class="mn-tl" aria-hidden="false">
          <div class="mn-tl__base"></div>
          ${[1770,1775,1780,1785,1790,1795,1800,1805,1810].map(y => `<span class="mn-tl__tk${y % 10 ? ' mn-tl__tk--s' : ''}" style="left:${(y - 1770) / 40 * 100}%">${y % 10 ? '' : '<b>' + y + '</b>'}</span>`).join('')}
          <div class="mn-tl__on" style="left:${(7 / 40 * 100).toFixed(3)}%;width:${((4 + 5 / 12) / 40 * 100).toFixed(3)}%">
            <label for="mn-r" class="mn-vh">Month, January 1777 to May 1781</label>
            <input id="mn-r" type="range" min="0" max="${T.length - 1}" step="1" value="23">
          </div>
        </div>
        <p class="mn-tlab"><span class="mn-tlab__on"></span> months with Webster's table (Philadelphia, Jan 1777 – May 1781) · drag, or use ‹ ›</p>
      </div>
      <button type="button" class="mn-arr" data-d="1" aria-label="Later month">›</button>
      <div class="mn-fig"><p class="mn-m"></p><p class="mn-n"></p><p class="mn-u">paper dollars for one silver dollar</p><p class="mn-rg"></p></div>
    </div>
    <p class="mn-one"></p>
    <div class="mn-bills">${FACES.map(([f, w]) => `<figure><div class="mn-frame"><div class="mn-b"><img src="${IMG + w}" alt="Continental ${f} dollar bill"></div></div><figcaption><b>$${f} bill</b><span class="mn-s"></span><span class="mn-t"></span></figcaption></figure>`).join('')}</div>
    <p class="mn-cap">Dashed outline: the bill as printed. Bill: its size if it shrank with its value.</p>
    <svg class="mn-curve" viewBox="0 0 600 120" role="img" aria-label="Paper dollars for one silver dollar, January 1777 to May 1781, log scale"></svg>
    <p class="mn-src">Webster's table of Philadelphia merchants' books (in Gouge, 1833). Today's dollars: consumer price index to 2026 (BLS, extended by R. Sahr). Bills: engravings for this paper.</p>`;

  const curve = root.querySelector('.mn-curve');
  const X = i => 30 + i * (560 / (T.length - 1)), Y = v => 104 - Math.log10(v) * 34;
  curve.innerHTML = [1, 10, 100, 500].map(v => `<line x1="30" x2="590" y1="${Y(v)}" y2="${Y(v)}" stroke="#241c14" stroke-opacity=".18"/><text x="26" y="${Y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`).join('')
    + [1777, 1778, 1779, 1780, 1781].map((y, k) => `<text x="${X(k * 12)}" y="118" font-size="10">${y}</text>`).join('')
    + `<polyline fill="none" stroke="#241c14" stroke-width="1.8" points="${T.map((r, i) => X(i).toFixed(1) + ',' + Y(r[r.length - 1]).toFixed(1)).join(' ')}"/><line class="mn-ml" y1="6" y2="104" stroke="#8e1d13" stroke-dasharray="3 3"/><circle class="mn-mc" r="4.5" fill="#8e1d13"/>`;

  const slider = root.querySelector('#mn-r');
  function draw(i) {
    i = Math.max(0, Math.min(T.length - 1, i)); slider.value = i;
    const row = T[i], last = row[row.length - 1], year = 1777 + Math.floor(i / 12);
    root.querySelector('.mn-m').textContent = MON[i % 12] + ' ' + year;
    root.querySelector('.mn-n').textContent = fmt(last);
    root.querySelector('.mn-rg').textContent = row.length > 1 ? 'the merchants wrote ' + row.map(fmt).join(', ') + ' this month' : '';
    root.querySelector('.mn-one').innerHTML = `So one paper dollar was worth <b>${money(1 / last)}</b> in silver — <b class="blue">≈ ${money(CPI[year] / last)} in today's dollars</b>.`;
    const s = Math.sqrt(1 / last);
    root.querySelectorAll('.mn-bills figure').forEach((fg, k) => {
      const f = FACES[k][0];
      fg.querySelector('.mn-b').style.transform = `scale(${s.toFixed(3)})`;
      fg.querySelector('.mn-s').textContent = 'in silver: ' + money(f / last);
      fg.querySelector('.mn-t').textContent = '≈ ' + money(f / last * CPI[year]) + ' today';
    });
    const ml = curve.querySelector('.mn-ml'), mc = curve.querySelector('.mn-mc');
    ml.setAttribute('x1', X(i)); ml.setAttribute('x2', X(i)); mc.setAttribute('cx', X(i)); mc.setAttribute('cy', Y(last));
  }
  slider.addEventListener('input', () => draw(+slider.value));
  root.querySelectorAll('.mn-arr').forEach(b => b.addEventListener('click', () => draw(+slider.value + +b.dataset.d)));
  draw(23);

  // anatomy of a bill (its own overlay, above the zoom)
  const an = document.createElement('div'); an.className = 'anat'; an.hidden = true;
  an.innerHTML = `<div class="anat__back"></div><div class="anat__box" role="dialog" aria-modal="true" aria-label="How to read a Continental bill">
    <button type="button" class="z-x" aria-label="Close">✕</button>
    <p class="z-kick">Continental currency</p><h3 class="anat__h">How to read a bill</h3>
    <img class="anat__img" src="${IMG}anatomy_5d_v1.png" alt="A Continental five dollar bill with its parts labelled: serial number, issuing authority (Congress), denomination, seal or emblem, redemption promise, date">
    </div>`;
  document.body.append(an);
  const closeAn = () => { an.hidden = true; };
  an.querySelector('.z-x').onclick = closeAn; an.querySelector('.anat__back').onclick = closeAn;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !an.hidden) { e.stopImmediatePropagation(); closeAn(); } }, true);
  root.querySelector('.mn-anat').addEventListener('click', () => { an.hidden = false; an.querySelector('.z-x').focus(); });
}
;

// ======================================================================
// from money_v41.js
// ======================================================================
// money_v41.js (2026-12-08) = money_v40.js + v41: The Money in dollars only
// War period: "Not worth a Continental" explainer + slider (Webster's table 1777–1781) + v40 features
// Other periods: coin cards with dollar values only, state-by-state rates in + Notes
{
  const V = { 1770: 1.00, 1771: 0.95, 1772: 1.11, 1773: 1.05, 1774: 0.99, 1775: 0.94, 1776: 1.06, 1777: 1.29, 1778: 1.68, 1779: 1.49,
    1780: 1.67, 1781: 1.35, 1782: 1.48, 1783: 1.29, 1784: 1.24, 1785: 1.18, 1786: 1.16, 1787: 1.13, 1788: 1.09, 1789: 1.07,
    1790: 1.12, 1791: 1.15, 1792: 1.17, 1793: 1.21, 1794: 1.34, 1795: 1.54, 1796: 1.61, 1797: 1.55, 1798: 1.50, 1799: 1.50,
    1800: 1.54, 1801: 1.55, 1802: 1.30, 1803: 1.38, 1804: 1.44, 1805: 1.43, 1806: 1.49, 1807: 1.41, 1808: 1.54, 1809: 1.50, 1810: 1.50 };
  const TODAY = y => 41.16 / V[y];
  const PLACES = { 'Mid-Atlantic': [['Pennsylvania', 90], ['New York', 96]], 'New England': [['Massachusetts', 72]], 'South': [['Virginia', 72]], 'Britain': [['Britain, sterling', 54]] };
  const IMG = 'assets/money/';
  const ITEMS = [
    { name: 'Spanish silver dollar', what: 'Silver coin. Every price, bill and shilling was counted against it.', img: 'coin_spanish_dollar_v3.png', usd: () => 1, round: true },
    { name: 'Half joe', what: 'Portuguese gold coin of 6,400 réis, struck in Brazil: the commonest gold coin in America.', img: 'coin_half_joe_obverse_v1.png', usd: () => 8, about: true, not: ['Britain'] },
    { name: 'One shilling', what: 'Money of account: 12 pence. Prices were printed in pounds, shillings and pence.', img: 'bill_massachusetts_1s_v1.png', cap: 'a Massachusetts shilling bill', usd: r => 12 / r },
    { name: 'One pound', what: 'Money of account: 20 shillings. No coin: a sum written in the books.', usd: r => 240 / r },
    { name: 'United States silver dollar', what: 'Struck at the Mint in Philadelphia from 1794 to 1804, after the Coinage Act of 1792 made the dollar the money of the nation.', img: 'coin_us_dollar_1795_v2.png', usd: () => 1, round: true, from: 1794, to: 1804, not: ['Britain'] }
  ];
  const lsd = pence => { pence = Math.round(pence); const l = Math.floor(pence / 240), s = Math.floor((pence % 240) / 12), d = pence % 12;
    return [l ? '£' + l : '', s ? s + 's' : '', d ? d + 'd' : ''].filter(Boolean).join(' ') || '0d'; };
  const usdTxt = v => v >= 1 ? '$' + v.toFixed(2) : (Math.round(v * 1000) / 10).toFixed(1).replace(/\.0$/, '') + '¢';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cont = document.getElementById('money'), box = document.getElementById('money-coins');
  const render = () => {
    const S = window.EditionState; if (!S || !box || !cont) return;
    const war = S.period === 'war';
    const p = S.periods.find(x => x.id === S.period), region = S.region, places = PLACES[region] || [];
    const ys = []; for (let y = p.start; y <= p.end; y++) if (V[y]) ys.push(TODAY(y));
    const lo = Math.min(...ys), hi = Math.max(...ys);
    const today = usd => { const a = Math.round(usd * lo), b = Math.round(usd * hi); return a === b ? '≈ $' + a : `≈ $${a}–$${b}`; };

    if (war) {
      // War period: Continental explainer + slider + v40 features (big number, shrinking bills, source)
      cont.hidden = false;
      box.hidden = true;
      const ys2 = []; for (let y = 1777; y <= 1781; y++) if (V[y]) ys2.push(TODAY(y));
      const lo2 = Math.min(...ys2), hi2 = Math.max(...ys2);
      const today2 = usd => { const a = Math.round(usd * lo2), b = Math.round(usd * hi2); return a === b ? '≈ $' + a : `≈ $${a}–$${b}`; };

      // Webster's table: paper dollars for one silver dollar (monthly, Jan 1777 - May 1781)
      const WEBSTER = [
        [1.25],[1.5],[2],[2.5],[2.5],[2.5],[3],[3],[3],[3],[3],[4],
        [4],[5],[5],[6],[5],[4],[4],[5],[5],[5],[6],[6],
        [7,8,9],[10],[10,11],[12.5,14,16,22],[22,24],[22,20,18],[18,19,20],[20],[20,28],[30],[32,45],[45,38],
        [40,45],[45,55],[60,65],[60],[60],[60],[60,65],[65,75],[75],[75,80],[80,100],[100],
        [100],[100],[100,120],[120,135],[135,200],[200,500]
      ];
      const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const CPI = { 1777: 31.9, 1778: 24.5, 1779: 27.6, 1780: 24.6, 1781: 30.5 };
      const fmt = v => ({ 1.25: '1¼', 1.5: '1½', 2.5: '2½', 12.5: '12½' }[v] || String(v));
      const money = d => d >= 1 ? '$' + d.toFixed(2) : (d * 100 >= 10 ? Math.round(d * 100) + '¢' : (d * 100 >= 1 ? (d * 100).toFixed(1) + '¢' : (d * 100).toFixed(2) + '¢'));

      cont.innerHTML = `<p class="mc-kick">Not worth a Continental</p>
        <div class="continental-blocks">
          <div class="cont-block">
            <h5>WHAT WAS A CONTINENTAL?</h5>
            <p>To pay for the war, Congress printed its own paper money: the Continental dollar. It was a promise to pay in silver later, but Congress had no power to tax, so it had no silver to back it.</p>
          </div>
          <div class="cont-block">
            <h5>WHY DID IT LOSE ITS VALUE?</h5>
            <p>The war went on, and Congress kept printing: more than $240 million by 1779. The more paper there was, the less each bill was worth. Prices in paper money rose month after month.</p>
          </div>
          <div class="cont-block">
            <h5>HOW DID PEOPLE USE IT?</h5>
            <p>Silver stayed the real measure. A paper dollar was taken "at a rate": in late 1777 about 4 paper dollars for one in silver, at the end of 1778 about 6, by early 1780 about 40, and by May 1781 between 200 and 500. Then nobody would take it.</p>
          </div>
          <div class="cont-block">
            <h5>"NOT WORTH A CONTINENTAL"</h5>
            <p>That is where the saying comes from. In 1790 the new government let people exchange their old bills for bonds, at 100 paper dollars for one.</p>
          </div>
        </div>
        <p class="mc-slider-note"><i>Move the slider: the big number is how many paper dollars it took to buy one silver dollar that month (Webster's table, 1777–1781).</i></p>
        <div class="mn-ctl">
          <button type="button" class="mn-arr" data-d="-1" aria-label="Earlier month">‹</button>
          <div class="mn-sl">
            <div class="mn-tl" aria-hidden="false">
              <div class="mn-tl__base"></div>
              ${[1777,1778,1779,1780,1781].map((y, k) => `<span class="mn-tl__tk" style="left:${(k * 12) / 48 * 100}%">${y}</span>`).join('')}
              <div class="mn-tl__on" style="left:0%;width:${(1/48)*100}%">
                <label for="cont-slider" class="mn-vh">Month, January 1777 to May 1781</label>
                <input id="cont-slider" type="range" min="0" max="${WEBSTER.length - 1}" step="1" value="0">
              </div>
            </div>
            <p class="mn-tlab"><span class="mn-tlab__on"></span> months with Webster's table (Philadelphia, Jan 1777 – May 1781) · drag, or use ‹ ›</p>
          </div>
          <button type="button" class="mn-arr" data-d="1" aria-label="Later month">›</button>
          <div class="mn-fig"><p class="mn-m"></p><p class="mn-n"></p><p class="mn-u">paper dollars for one silver dollar</p><p class="mn-rg"></p></div>
        </div>
        <p class="mn-one"></p>
        <div class="mn-bills">${[[1, 'bill_continental_1d_v1.png'], [5, 'bill_continental_5d_v1.png']].map(([f, w]) => `<figure><div class="mn-frame"><div class="mn-b"><img src="${IMG + w}" alt="Continental ${f} dollar bill"></div></div><figcaption><b>$${f} bill</b><span class="mn-s"></span><span class="mn-t"></span></figcaption></figure>`).join('')}</div>
        <p class="mn-cap">Dashed outline: the bill as printed. Bill: its size if it shrank with its value.</p>
        <svg class="mn-curve" viewBox="0 0 600 120" role="img" aria-label="Paper dollars for one silver dollar, January 1777 to May 1781, log scale"></svg>
        <p class="mn-src">Webster's table of Philadelphia merchants' books (in Gouge, 1833). Today's dollars: consumer price index to 2026 (BLS, extended by R. Sahr). Bills: engravings for this paper.</p>`;

      // Slider logic with v40 features
      const slider = cont.querySelector('#cont-slider');
      const curve = cont.querySelector('.mn-curve');
      const X = i => 30 + i * (560 / (WEBSTER.length - 1));
      const Y = v => 104 - Math.log10(v) * 34;
      function draw(i) {
        i = Math.max(0, Math.min(WEBSTER.length - 1, i)); slider.value = i;
        const row = WEBSTER[i], last = row[row.length - 1], year = 1777 + Math.floor(i / 12);
        cont.querySelector('.mn-m').textContent = MON[i % 12] + ' ' + year;
        cont.querySelector('.mn-n').textContent = fmt(last);
        cont.querySelector('.mn-rg').textContent = row.length > 1 ? 'the merchants wrote ' + row.map(fmt).join(', ') + ' this month' : '';
        cont.querySelector('.mn-one').innerHTML = `So one paper dollar was worth <b>${money(1 / last)}</b> in silver, <b class="blue">≈ ${money(CPI[year] / last)} in today's dollars</b>.`;
        const s = Math.sqrt(1 / last);
        cont.querySelectorAll('.mn-bills figure').forEach((fg, k) => {
          const f = [1, 5][k];
          fg.querySelector('.mn-b').style.transform = `scale(${s.toFixed(3)})`;
          fg.querySelector('.mn-s').textContent = 'in silver: ' + money(f / last);
          fg.querySelector('.mn-t').textContent = '≈ ' + money(f / last * CPI[year]) + ' today';
        });
        const ml = curve.querySelector('.mn-ml'), mc = curve.querySelector('.mn-mc');
        ml.setAttribute('x1', X(i)); ml.setAttribute('x2', X(i)); mc.setAttribute('cx', X(i)); mc.setAttribute('cy', Y(last));
      }
      // Draw curve
      curve.innerHTML = [1, 10, 100, 500].map(v => `<line x1="30" x2="590" y1="${Y(v)}" y2="${Y(v)}" stroke="#241c14" stroke-opacity=".18"/><text x="26" y="${Y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`).join('')
        + [1777, 1778, 1779, 1780, 1781].map((y, k) => `<text x="${X(k * 12)}" y="118" font-size="10">${y}</text>`).join('')
        + `<polyline fill="none" stroke="#241c14" stroke-width="1.8" points="${WEBSTER.map((r, i) => X(i).toFixed(1) + ',' + Y(r[r.length - 1]).toFixed(1)).join(' ')}"/><line class="mn-ml" y1="6" y2="104" stroke="#8e1d13" stroke-dasharray="3 3"/><circle class="mn-mc" r="4.5" fill="#8e1d13"/>`;

      slider.addEventListener('input', () => draw(+slider.value));
      cont.querySelectorAll('.mn-arr').forEach(b => b.addEventListener('click', () => draw(+slider.value + +b.dataset.d)));
      draw(0); // Start at Jan 1777

      return;
    }

    // Non-war periods: coin cards
    cont.hidden = true;
    box.hidden = false;
    const items = ITEMS.filter(it => !(it.not || []).includes(region) && (!it.only || it.only.includes(region)) && (!it.periods || it.periods.includes(S.period)) && (!it.from || (p.end >= it.from && p.start <= it.to)));
    box.innerHTML = `<p class="mc-kick">The Money in Your Pocket · ${esc(region)}, ${esc(p.label)}</p>
      <p class="deck">Americans still priced goods in pounds, shillings and pence, but every coin was measured against the silver dollar. Here is what each piece was worth in dollars then, and in today's dollars.</p>
      <div class="coins">${items.map(it => {
        const pl = it.at ? places.filter(x => x[0] === it.at) : places;
        const usdVals = pl.map(([n, r]) => it.usd(r));
        const minUsd = Math.min(...usdVals), maxUsd = Math.max(...usdVals);
        const thenText = minUsd === maxUsd ? (it.round ? '$1.00' : usdTxt(minUsd)) : (it.round ? '$1.00' : `${usdTxt(minUsd)}–${usdTxt(maxUsd)}`);
        const notesLines = pl.map(([n, r]) => `<p>${esc(n)}: ${lsd(it.usd(r) * r)} = ${usdTxt(it.usd(r))}</p>`).join('');
        return `<figure class="coin">
          <div class="mc-img">${it.img ? `<img src="${IMG}${it.img}" alt="">` : `<span class="pound">£</span>`}</div>
          <figcaption>
            <h4>${esc(it.name)}</h4>
            <p class="then">${thenText}<small>then</small></p>
            <p class="now">${today(it.usd(pl[0] ? pl[0][1] : 90))}<small>today</small></p>
            <details class="notes-toggle"><summary>Notes</summary><div class="notes-content"><p class="mc-what">${esc(it.what)}</p><div class="mc-rates">${notesLines}</div></div></details>
          </figcaption>
        </figure>`;
      }).join('')}</div>`;
  };
  const start = () => { render(); const dR = document.getElementById('dR'), dP = document.getElementById('dP');
    const mo = new MutationObserver(render); [dR, dP].forEach(el => el && mo.observe(el, { childList: true, characterData: true, subtree: true })); };
  if (window.EditionState) start(); else window.addEventListener('load', start);
};

// ======================================================================
// from fix_v41b.js
// ======================================================================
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
;
