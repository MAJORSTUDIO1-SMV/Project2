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
