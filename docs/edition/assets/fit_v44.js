// fit_v44.js (2026-12-19, Claude chat) · fixes the horizontal scroll bar Thiago saw.
// top_v24.js scaled the 1500px sheet with window.innerWidth, which counts the vertical scroll bar (~15px),
// so the scaled page came out a little wider than the visible area. This scales with the visible width
// (documentElement.clientWidth) and the real width of the sheet (1518px) instead. fix_v44.css hides any leftover overflow.
(() => {
  const d = document.documentElement;
  const fit = () => {
    const sheet = 1518; // the sheet is 1500px plus its 9px side margins
    const z = (d.clientWidth / sheet).toFixed(4);
    d.style.zoom = z; d.style.setProperty('--zf', z);
  };
  fit(); addEventListener('load', fit); addEventListener('resize', fit);
})();
