// Coin stack, flat style (top face + rim + edge with reeding), slight sideways offsets.
// n = price_number (may have .5), returns an SVG string. Colours: copper.
function coinStackSvg(n, maxDraw = 40) {
  const W = 34, FACE = 10, THICK = 5, STEP = 5;          // coin width, face height, edge thickness, rise per coin
  const OFF = [0, -3, 2, -2, 3, -1, 1, -3, 2, 0];       // repeating sideways offsets (px)
  const C = { face: '#d08a4e', inner: '#c27a3f', rim: '#e3a76b', edge: '#b5652e', reed: '#8f4a1f' };
  const whole = Math.floor(n), half = n - whole >= 0.25;
  const total = Math.min(whole + (half ? 1 : 0), maxDraw);
  const pad = 4, w = W + pad * 2, h = (total - 1) * STEP + FACE + THICK + 2;
  let out = '';
  for (let i = 0; i < total; i++) {                      // bottom coin first, so upper coins cover it
    const isHalf = half && i === total - 1 && whole < maxDraw;
    const cw = W;
    const x = pad + OFF[i % OFF.length];
    const yTop = h - 1 - THICK - FACE - i * STEP;        // top of this coin's face
    const cx = x + cw / 2, rx = cw / 2, ry = FACE / 2, cyTop = yTop + ry, cyBot = cyTop + THICK;
    let coin = '';
    // edge: bottom half-ellipse + side rectangle
    coin += `<path d="M${x} ${cyTop} L${x} ${cyBot} A${rx} ${ry} 0 0 0 ${x + cw} ${cyBot} L${x + cw} ${cyTop} Z" fill="${C.edge}"/>`;
    // reeding: short vertical lines on the edge
    const reeds = 7;
    for (let r = 1; r <= reeds; r++) {
      const rxp = x + (cw * r) / (reeds + 1);
      const dx = (rxp - cx) / rx, dy = ry * Math.sqrt(Math.max(0, 1 - dx * dx));
      coin += `<line x1="${rxp.toFixed(1)}" y1="${(cyTop + dy).toFixed(1)}" x2="${rxp.toFixed(1)}" y2="${(cyBot + dy - 0.5).toFixed(1)}" stroke="${C.reed}" stroke-width="1.6"/>`;
    }
    // top face: rim + inner face
    coin += `<ellipse cx="${cx}" cy="${cyTop}" rx="${rx}" ry="${ry}" fill="${C.rim}"/>`;
    coin += `<ellipse cx="${cx}" cy="${cyTop + 0.4}" rx="${rx * 0.78}" ry="${ry * 0.62}" fill="${C.inner}"/>`;
    coin += `<ellipse cx="${cx}" cy="${cyTop + 0.8}" rx="${rx * 0.72}" ry="${ry * 0.5}" fill="${C.face}"/>`;
    if (isHalf) {
      // half coin: only the left half, with a straight cut line
      const id = 'halfcut' + Math.random().toString(36).slice(2, 8);
      out += `<clipPath id="${id}"><rect x="${x - 1}" y="${yTop - 1}" width="${rx + 1}" height="${FACE + THICK + 2}"/></clipPath>`;
      out += `<g clip-path="url(#${id})">${coin}</g>`;
      out += `<line x1="${cx}" y1="${cyTop - ry}" x2="${cx}" y2="${cyBot + ry}" stroke="${C.reed}" stroke-width="1.2"/>`;
    } else {
      out += coin;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${out}</svg>`;
}
if (typeof module !== 'undefined') module.exports = { coinStackSvg };
