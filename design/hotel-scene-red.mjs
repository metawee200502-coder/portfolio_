// Draws the hotel facade as an SVG string. Seven windows are lit, one per project.
// Run `node design/render-scene.mjs` to turn it into PNG files, then convert those to WebP.
const W = 2400, H = 1350;
const X0 = 1050, COL = 150, FLOOR = 172, TOP = 352, STREET = 1236;
const FLOORS = 4, COLS = 9;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// [column, floor] for each project, in project order.
export const LIT = [[2, 1], [4, 2], [6, 0], [7, 2], [1, 3], [5, 3], [3, 0]];
const WW = 62, WH = 112;
const winX = (c) => X0 + 44 + c * COL;
const winY = (f) => TOP + 34 + f * FLOOR;
export const windows = LIT.map(([c, f]) => ({
  left: +((winX(c) / W) * 100).toFixed(3), top: +((winY(f) / H) * 100).toFixed(3),
  width: +((WW / W) * 100).toFixed(3), height: +((WH / H) * 100).toFixed(3),
}));

const isLit = (c, f) => LIT.some(([a, b]) => a === c && b === f);

function win(c, f) {
  const x = winX(c), y = winY(f), lit = isLit(c, f);
  let s = `<rect x="${x - 9}" y="${y - 9}" width="${WW + 18}" height="${WH + 12}" fill="#3d171e" stroke="#64333b" stroke-width="1.5"/>`;
  s += `<path d="M${x - 16} ${y - 16}h${WW + 32}l-5 9h-${WW + 22}z" fill="#582f36"/><rect x="${x - 16}" y="${y - 19}" width="${WW + 32}" height="3.5" fill="#835159"/>`;
  s += `<rect x="${x}" y="${y}" width="${WW}" height="${WH}" fill="url(#${lit ? "lit" : "glass"})"/>`;
  if (lit) {
    s += `<path d="M${x} ${y}h15c2 38-3 74-11 ${WH}h-4z" fill="#9c2b3a"/><path d="M${x + WW} ${y}h-15c-2 38 3 74 11 ${WH}h4z" fill="#9c2b3a"/>`;
    if (c % 2 === 0) s += `<g fill="#3d2a2c"><path d="M${x + 22} ${y + 66}h18l-4-15h-10z" fill="#8a5a50"/><rect x="${x + 30}" y="${y + 66}" width="2" height="24"/><rect x="${x + 16}" y="${y + 90}" width="30" height="${WH - 90}"/></g>`;
    else s += `<g fill="#33262b"><circle cx="${x + 34}" cy="${y + 58}" r="7"/><path d="M${x + 21} ${y + WH}c0-30 4-44 13-44s13 14 13 44z"/></g>`;
  } else {
    s += `<path d="M${x} ${y + 40 + rnd() * 30}L${x + WW} ${y + 8 + rnd() * 20}V${y}H${x}z" fill="#c08d90" opacity="${(0.05 + rnd() * 0.09).toFixed(2)}"/>`;
    if (rnd() > 0.55) s += `<path d="M${x} ${y}h17v${WH}h-17zM${x + WW} ${y}h-17v${WH}h17z" fill="#50282f" opacity=".75"/>`;
  }
  s += `<path d="M${x + WW / 2} ${y}v${WH}M${x} ${y + 30}h${WW}M${x} ${y + 72}h${WW}" stroke="#33151a" stroke-width="3"/>`;
  // balcony
  const by = y + WH - 30, bx = x - 14, bw = WW + 28;
  let bars = "";
  for (let i = 0; i <= bw; i += 7) bars += `M${bx + i} ${by}v32`;
  s += `<path d="${bars}" stroke="#200a0e" stroke-width="1.8"/><path d="M${bx - 3} ${by}h${bw + 6}" stroke="#200a0e" stroke-width="4"/><path d="M${bx} ${by + 10}h${bw}" stroke="#200a0e" stroke-width="1.5"/><rect x="${bx - 6}" y="${by + 31}" width="${bw + 12}" height="8" fill="#63353d"/><rect x="${bx - 6}" y="${by + 39}" width="${bw + 12}" height="9" fill="#290f13" opacity=".75"/>`;
  return s;
}

function facade() {
  let s = `<path d="M${X0} ${TOP}H${W}V${STREET}H${X0}z" fill="url(#stone)"/>`;
  // stone courses
  for (let y = TOP + 12; y < TOP + FLOORS * FLOOR; y += 14) s += `<path d="M${X0} ${y}H${W}" stroke="#270d11" stroke-opacity=".22" stroke-width="1"/>`;
  // pilasters
  for (let c = 0; c <= COLS; c++) {
    const x = X0 + c * COL - 8;
    s += `<rect x="${x}" y="${TOP}" width="16" height="${FLOORS * FLOOR}" fill="#4f272e"/><rect x="${x}" y="${TOP}" width="3" height="${FLOORS * FLOOR}" fill="#76454d"/><rect x="${x + 16}" y="${TOP}" width="8" height="${FLOORS * FLOOR}" fill="#270d11" opacity=".4"/>`;
  }
  for (let f = 0; f < FLOORS; f++) for (let c = 0; c < COLS; c++) s += win(c, f);
  // cornices
  for (const [y, h] of [[TOP - 6, 16], [TOP + FLOORS * FLOOR - 4, 14]]) s += `<rect x="${X0 - 14}" y="${y}" width="${W}" height="${h}" fill="#683a42"/><rect x="${X0 - 14}" y="${y}" width="${W}" height="3" fill="#977173"/><rect x="${X0 - 6}" y="${y + h}" width="${W}" height="12" fill="#230b0f" opacity=".55"/>`;
  for (let x = X0; x < W; x += 15) s += `<rect x="${x}" y="${TOP + 10}" width="7" height="8" fill="#704149"/>`;
  // mansard roof
  s += `<path d="M${X0 + 2} ${TOP - 6}L${X0 + 58} 206H${W}V${TOP - 6}z" fill="url(#roof)"/>`;
  for (let y = 216; y < TOP - 8; y += 9) s += `<path d="M${X0 + 58 - ((y - 206) / 140) * 56} ${y}H${W}" stroke="#200a0e" stroke-opacity=".45"/>`;
  s += `<rect x="${X0 + 50}" y="198" width="${W}" height="9" fill="#74454d"/>`;
  let crest = "";
  for (let x = X0 + 60; x < W; x += 11) crest += `M${x} 198v-13`;
  s += `<path d="${crest}M${X0 + 56} 186H${W}" stroke="#3a181e" stroke-width="2"/>`;
  for (let c = 1; c < COLS; c++) {
    const x = winX(c) + 4;
    s += `<path d="M${x - 10} ${TOP - 8}v-74q37-34 74 0v74z" fill="#50282f" stroke="#7a4e56" stroke-width="1.5"/><path d="M${x + 4} ${TOP - 10}v-62q23-19 46 0v62z" fill="url(#glass)"/><path d="M${x + 27} ${TOP - 10}v-72M${x + 4} ${TOP - 44}h46" stroke="#33151a" stroke-width="3"/>`;
  }
  for (const x of [1250, 1700, 2150]) s += `<rect x="${x}" y="128" width="58" height="72" fill="#3d1b20"/><rect x="${x - 5}" y="122" width="68" height="9" fill="#582f36"/><rect x="${x + 8}" y="106" width="12" height="17" fill="#36171c"/><rect x="${x + 34}" y="110" width="12" height="13" fill="#36171c"/>`;
  // ground floor arcade
  const gy = TOP + FLOORS * FLOOR + 10;
  s += `<rect x="${X0 - 6}" y="${gy}" width="${W}" height="${STREET - gy}" fill="#3c1a1f"/>`;
  for (let c = 0; c < COLS; c++) {
    const x = X0 + 22 + c * COL, door = c === 4;
    s += `<path d="M${x} ${STREET}V${gy + 62}a53 46 0 0 1 106 0V${STREET}z" fill="url(#${door ? "lobby" : "arcade"})" stroke="#65373f" stroke-width="3"/>`;
    s += `<path d="M${x + 53} ${gy + 20}V${STREET}M${x} ${gy + 66}h106" stroke="#2a1014" stroke-width="3"/>`;
    if (!door) s += `<path d="M${x - 6} ${gy + 66}h118l12 24h-142z" fill="#8a2233"/><path d="M${x - 18} ${gy + 90}h142v5h-142z" fill="#5e1522"/>`;
  }
  const ex = X0 + 22 + 4 * COL;
  s += `<path d="M${ex - 74} ${gy + 56}h254l10 28h-274z" fill="#2a1014"/><path d="M${ex - 84} ${gy + 84}h274v5h-274z" fill="#bba9a6" opacity=".7"/>`;
  s += `<text x="${ex + 53}" y="${gy + 78}" text-anchor="middle" font-family="Playfair Display Variable" font-size="19" letter-spacing="2.6" fill="#f1ebdd">METAWEE MAITHONG</text>`;
  return s;
}

function lamp(x, k) {
  return `<g><rect x="${x - 3}" y="${STREET - 210 * k}" width="6" height="${214 * k}" fill="#1a080b"/><rect x="${x - 10}" y="${STREET - 22}" width="20" height="26" fill="#1a080b"/><path d="M${x - 14} ${STREET - 212 * k}h28l-5-34h-18z" fill="#f1ebdd"/><path d="M${x - 14} ${STREET - 212 * k - 34}h28l-14-15z" fill="#1a080b"/></g>`;
}

function skyline() {
  let far = "", near = "";
  for (let x = -20; x < X0 + 80; ) { const w = 40 + rnd() * 80, h = 90 + rnd() * 130; far += `<rect x="${x}" y="${STREET - h - 60}" width="${w}" height="${h + 60}"/>`; if (rnd() > 0.6) far += `<path d="M${x + w / 2 - 14} ${STREET - h - 60}l14-46 14 46z"/>`; x += w; }
  for (let x = -20; x < X0 + 40; ) {
    const w = 80 + rnd() * 90, h = 70 + rnd() * 90;
    near += `<path d="M${x} ${STREET}v-${h}l14-26h${w - 28}l14 26v${h}z" fill="#2c0e13"/>`;
    for (let i = 14; i < w - 14; i += 20) for (let j = 10; j < h - 14; j += 26) near += `<rect x="${x + i}" y="${STREET - h + j}" width="7" height="13" fill="${rnd() > 0.93 ? "#cfc4ab" : "#3e171e"}"/>`;
    x += w;
  }
  return `<g fill="#55262e" opacity=".8" filter="url(#haze)">${far}</g>${near}`;
}

// `lights` bakes the window glow into the picture; the site draws its own glow so it can animate.
export function scene({ lights = false } = {}) {
  const glow = LIT.map(([c, f]) => `<ellipse cx="${winX(c) + WW / 2}" cy="${winY(f) + WH / 2}" rx="88" ry="112"/>`).join("");
  const spill = LIT.map(([c, f]) => `<ellipse cx="${winX(c) + WW / 2}" cy="${winY(f) + WH + 14}" rx="58" ry="22"/>`).join("");
  const lamps = [[930, 1], [1500, 1.02], [1980, 1.02], [260, 0.82]];
  const body = `${facade()}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#210b0e"/><stop offset=".38" stop-color="#34141b"/><stop offset=".68" stop-color="#612630"/><stop offset=".86" stop-color="#8a525b"/><stop offset="1" stop-color="#a0635f"/></linearGradient>
<linearGradient id="stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#63353d"/><stop offset=".5" stop-color="#4e262d"/><stop offset="1" stop-color="#3a181e"/></linearGradient>
<linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#462429"/><stop offset="1" stop-color="#37181d"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#642d37"/><stop offset=".5" stop-color="#3b171d"/><stop offset="1" stop-color="#1b0a0f"/></linearGradient>
<radialGradient id="lit" cx=".5" cy=".55" r=".85"><stop offset="0" stop-color="#fbf4e2"/><stop offset=".5" stop-color="#ead7b0"/><stop offset="1" stop-color="#b08a63"/></radialGradient>
<linearGradient id="arcade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#53272e"/><stop offset="1" stop-color="#2a1014"/></linearGradient>
<linearGradient id="lobby" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcc79f"/><stop offset="1" stop-color="#8b6550"/></linearGradient>
<linearGradient id="wet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b181e" stop-opacity=".45"/><stop offset="1" stop-color="#200a0e"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#200a0e" stop-opacity="0"/><stop offset="1" stop-color="#200a0e" stop-opacity=".5"/></linearGradient>
<filter id="haze"><feGaussianBlur stdDeviation="3"/></filter><filter id="g1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="34"/></filter><filter id="g2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter><filter id="ref"><feGaussianBlur stdDeviation="2.5 13"/></filter>
<filter id="cloud" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".0011 .006" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .80  0 0 0 0 .60  0 0 0 0 .60  1.5 0 0 0 -.62"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/></filter>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#ffffff"/><stop offset="1" stop-color="#000000"/></linearGradient><mask id="sky-mask"><rect width="${W}" height="900" fill="url(#ffaaddee)"/></mask>
<clipPath id="road"><rect y="${STREET}" width="${W}" height="${H - STREET}"/></clipPath>
</defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<g mask="url(#sky-mask)"><rect width="${W}" height="900" filter="url(#cloud)" opacity=".28"/></g>
${skyline()}
<g id="hotel">${body}</g>
<rect x="${X0 - 14}" y="196" width="${W - X0 + 14}" height="${STREET - 196}" fill="url(#shade)"/>
${lights ? `<g fill="#e9cf9f" opacity=".30" filter="url(#g1)" style="mix-blend-mode:screen">${glow}</g><g fill="#f0dcb4" opacity=".32" filter="url(#g2)" style="mix-blend-mode:screen">${spill}</g>` : ""}
<g clip-path="url(#road)"><rect y="${STREET}" width="${W}" height="200" fill="#2d0f14"/><g filter="url(#ref)" opacity=".62"><g transform="translate(0 ${STREET * 2}) scale(1 -1)">${facade()}${lamps.map(([x, k]) => lamp(x, k)).join("")}</g></g>
<g fill="#ead7b0" opacity=".34" filter="url(#g2)">${lamps.map(([x]) => `<rect x="${x - 10}" y="${STREET + 10}" width="20" height="96"/>`).join("")}<rect x="1690" y="${STREET}" width="70" height="80"/></g><rect y="${STREET}" width="${W}" height="${H - STREET}" fill="url(#wet)"/></g>
<rect y="${STREET - 3}" width="${W}" height="7" fill="#1d090d"/>
${lamps.map(([x, k]) => lamp(x, k)).join("")}
<g fill="#f1ddb5" opacity=".5" filter="url(#g1)" style="mix-blend-mode:screen">${lamps.map(([x, k]) => `<circle cx="${x}" cy="${STREET - 230 * k}" r="62"/>`).join("")}<ellipse cx="1725" cy="1140" rx="90" ry="70"/></g>
<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".10" style="mix-blend-mode:overlay"/>
</svg>`;
}
