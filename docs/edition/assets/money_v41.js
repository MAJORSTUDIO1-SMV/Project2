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
}