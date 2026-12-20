// news.js · News of the Times (left column)
// edition_v45 (2026-12-20): joined from the files below, in this order. The original files are kept in viz/assets/.

// ======================================================================
// from news_v16.js
// ======================================================================
// news_v16.js (2026-12-05) = news_v9.js + Sara's engravings on ten items (all the same small size, like the stock cuts of the papers). Was: news_v9.js (2026-12-03) — "News of the Times": short news items for the period shown in the edition.
// Two kinds: ECONOMIC = an event our prices show (red solid rule, with a number from our data);
// CONTEXT = general history, not measured in our papers (dashed rule). Dates are standard history; numbers only from our sources.
// img: optional engraving by Sara (assets/news/<file>); none yet.
{
  const NEWS = {
    colonial: [
      { kind: 'context', date: 'April 1770', head: 'Townshend duties repealed', text: 'Parliament takes off the duties on glass, paper, lead and paint, but keeps the duty on tea. Trade with Britain recovers.' },
      { kind: 'context', date: 'December 1773', img: '../eng/eng_goods_v1.png', head: 'Tea thrown into Boston harbour', text: 'Three cargoes of East India Company tea are destroyed at Griffin’s Wharf rather than pay the duty.' },
      { kind: 'context', date: 'June 1774', head: 'The port of Boston closed', text: 'The Boston Port Act shuts the harbour to trade until the tea is paid for.' },
      { kind: 'context', date: 'December 1774', img: '../eng/eng_goods_v1.png', head: 'No more British goods', text: 'The colonies agree to stop importing goods from Britain (the Continental Association).' },
      { kind: 'context', date: 'April 1775', img: '../eng/eng_fort_v1.png', head: 'Fighting at Lexington and Concord', text: 'The war begins in Massachusetts.' }
    ],
    war: [
      { kind: 'economic', date: '1777 – 1781', head: 'Paper money loses its worth', text: 'In Philadelphia, one silver dollar cost 1¼ paper dollars in January 1777 and 100 in December 1780 (Webster’s table).', z: 'money', zt: 'See the money ›' },
      { kind: 'context', date: 'July 1776', img: '../eng/eng_snake_v1.png', head: 'Independence declared', text: 'Congress, sitting in Philadelphia, declares the thirteen colonies free and independent states.' },
      { kind: 'context', date: 'September 1777', img: '../eng/eng_fort_v1.png', head: 'The British in Philadelphia', text: 'British troops occupy the city until June 1778; New York stays occupied until 1783.' },
      { kind: 'context', date: 'March 1780', head: 'Forty for one', text: 'Congress values the old Continental bills at forty paper dollars for one silver dollar.' },
      { kind: 'context', date: 'September 1783', head: 'Peace signed at Paris', text: 'Britain recognises the independence of the United States.' }
    ],
    confederation: [
      { kind: 'context', date: 'July 1783', img: '../eng/eng_ship_v1.png', head: 'West Indies closed to American ships', text: 'Britain bars American vessels from its sugar islands, a key market for flour and fish.' },
      { kind: 'context', date: '1786 – 1787', head: 'Rebellion in Massachusetts', text: 'Farmers pressed by debts and taxes close the courts (Shays’ Rebellion).' },
      { kind: 'context', date: 'September 1787', img: '../eng/eng_snake_v1.png', head: 'A Constitution', text: 'The Convention at Philadelphia signs a new frame of government and sends it to the states.' },
      { kind: 'context', date: 'April 1789', head: 'The new government begins', text: 'George Washington takes the oath of office in New York.' }
    ],
    '1790s': [
      { kind: 'economic', date: 'February 1793', head: 'War in Europe; flour dearer', text: 'Britain and France go to war and neutral American ships carry for both. In the Mid-Atlantic papers, one dollar bought 37 lb of flour in the Confederation years and 31 lb in the 1790s.', z: 'evo', zt: 'See Year by Year ›' },
      { kind: 'context', date: 'February 1791', head: 'A national bank', text: 'Congress charters the Bank of the United States, at Philadelphia.' },
      { kind: 'context', date: 'April 1792', head: 'The dollar becomes the money of the nation', text: 'The Coinage Act sets up a Mint at Philadelphia: copper cents, silver dollars and gold eagles of ten dollars.' },
      { kind: 'context', date: 'August – November 1793', img: '../eng/eng_coffins_v1.png', head: 'Yellow fever in Philadelphia', text: 'Thousands die and much of the city flees; business stops for weeks.' }
    ],
    '1800s': [
      { kind: 'context', date: '1800', img: '../eng/eng_house_v1.png', head: 'The capital moves to Washington', text: 'Congress leaves Philadelphia for the new federal city on the Potomac.' },
      { kind: 'context', date: '1803', head: 'Louisiana bought from France', text: 'The purchase doubles the size of the country and opens New Orleans to western produce.' },
      { kind: 'context', date: '1804', head: 'No more silver dollars or gold eagles', text: 'The Mint stops striking them: the coins were leaving the country or being hoarded for their metal.' },
      { kind: 'context', date: 'December 1807', img: '../eng/eng_ship_v1.png', head: 'The Embargo', text: 'American ships are forbidden to sail to foreign ports until March 1809. Our papers do not cover these years well enough to measure it.' }
    ]
  };
  const LABEL = { 'Colonial': 'colonial', 'War of Independence': 'war', 'Confederation': 'confederation', '1790s': '1790s', '1800–1810': '1800s' };
  const box = document.getElementById('news'); const dP = document.getElementById('dP');
  if (box && dP) {
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const render = () => {
      const id = LABEL[dP.textContent.trim()] || '1790s'; const list = NEWS[id] || [];
      box.innerHTML = `<h3 class="head">News of the Times <span class="news__per">· ${esc(dP.textContent.trim())}</span></h3>
        <p class="news__key"><span class="k k--e"></span> shown in our prices <span class="k k--c"></span> context, not measured</p>
        <div class="news__grid">${list.map((n, i) => `<article class="news__it news__it--${n.kind}${i === 0 ? ' news__it--top' : ''}">
          ${n.img ? `<img src="assets/news/${esc(n.img)}" alt="">` : ''}
          <p class="news__date">${esc(n.date)}</p><h4 class="news__h">${esc(n.head)}</h4><p class="news__t">${esc(n.text)}</p>
          ${n.z ? `<p class="news__go"><a href="#" data-z="${esc(n.z)}">${esc(n.zt)}</a></p>` : ''}</article>`).join('')}</div>`;
    };
    render();
    new MutationObserver(render).observe(dP, { childList: true, characterData: true, subtree: true });
  }
}
;
