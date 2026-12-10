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
