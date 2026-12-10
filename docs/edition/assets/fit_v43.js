// fit_v43.js (2026-12-09, Claude chat) · the page is always laid out at 1500px and scaled to the window (top_v24.js), but the old stylesheets still had
// "small screen" rules (@media max-width 900–1100px) that squeezed the columns on projectors and small laptops. This switches those rules off.
(() => {
  const off = () => {
    for (const sh of document.styleSheets) {
      let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      for (let i = rules.length - 1; i >= 0; i--) {
        const r = rules[i];
        if (r instanceof CSSMediaRule && /max-width/.test(r.conditionText || r.media.mediaText) && !/print/.test(r.media.mediaText)) sh.deleteRule(i);
      }
    }
  };
  off(); addEventListener('load', off);
})();
