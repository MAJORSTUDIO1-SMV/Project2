// zoom_v9.js — any [data-z] opens that section LARGE over the darkened page; the section is moved (keeps working) and put back on close.
{
  const MAP = { money: '#z-money', bread: '.col--right', market: '.col--mid', evo: '#z-evo', pen: '#pen', wounds: '#wounds' };
  let open = null;
  const back = document.createElement('div'); back.className = 'z-back'; back.hidden = true;
  const box = document.createElement('div'); box.className = 'z-box'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button type="button" class="z-x" aria-label="Close">✕</button><div class="z-in"></div>';
  document.body.append(back, box);
  const inner = box.querySelector('.z-in');

  function show(key) {
    const el = document.querySelector(MAP[key]); if (!el || open) return;
    const ph = document.createElement('div'); ph.style.height = el.offsetHeight + 'px'; ph.style.gridColumn = getComputedStyle(el).gridColumn;
    el.replaceWith(ph); inner.dataset.k = key; inner.append(el);
    open = { el, ph, key };
    back.hidden = box.hidden = false; document.body.classList.add('z-open');
    box.scrollTop = 0; window.dispatchEvent(new Event('resize'));
    box.querySelector('.z-x').focus();
  }
  function hide() {
    if (!open) return;
    open.ph.replaceWith(open.el); open = null;
    back.hidden = box.hidden = true; document.body.classList.remove('z-open');
    window.dispatchEvent(new Event('resize'));
  }
  box.querySelector('.z-x').onclick = hide; back.onclick = hide;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-z]'); if (!t || open || box.contains(t)) return;
    e.preventDefault(); show(t.dataset.z);
  });
  document.querySelectorAll('h3.zt').forEach(h => { h.tabIndex = 0; h.setAttribute('role', 'button');
    h.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !open) { e.preventDefault(); show(h.dataset.z); } }); });
}
