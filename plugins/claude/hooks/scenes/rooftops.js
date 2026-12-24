import { beside, form, at, ask } from './kit.js'
import { LOAF, HEAD, cat, HOP } from './cat.js'

// The drawing's own colours; the app's surfaces and ink live in the recipe.
const COLORS = {
  light: { halo: '#f6e3b4', trunk: '#8a6a55', palm: '#5d8a6a', palm2: '#7aa583', bird: '#33474f', near2: '#c26a4f', near3: '#9f4e37', glass: '#e8f3f5', cloth: '#f8fbfb', cloth2: '#1c6787', cloth3: '#c9563f', catS: '#121b20', patch: '#d9902f', patch2: '#3a4a52', rain: '#6f93a1', rcl: '#9db7c1', eyeC: '#f0c04a', collar: '#d9902f', white: '#ffffff', inkC: '#14252d', tank2: '#b87420', kite2: '#c9563f', sky: '#d3e2e8', sun: '#f6e3b4', cloud: '#e6eff2', far: '#b9ced6', near: '#b0583f', tile: '#9a4932', ridge: '#8a3f2b', win: '#f6e3b4', cat: '#1d2a30', cat2: '#f3efe6', kite: '#d9902f', post: '#5f7a85', dim: '#a9c1ca', tank: '#d9902f' },
  dark: { halo: '#f3dfb4', trunk: '#4a3529', palm: '#33392a', palm2: '#434a35', bird: '#6b5548', near2: '#643f34', near3: '#472b23', glass: '#f0b04e', cloth: '#a8988b', cloth2: '#5b7483', cloth3: '#8c4333', catS: '#6f6259', patch: '#c98a3a', patch2: '#5b4c44', rain: '#7f98a5', rcl: '#4a3f3b', eyeC: '#f0b04e', collar: '#c9563f', white: '#f0dcc4', inkC: '#241a16', tank2: '#623a21', kite2: '#8c4333', sky: '#1b1412', sun: '#f3dfb4', cloud: '#261c19', far: '#2a1e1a', near: '#54332a', tile: '#432820', ridge: '#6b4236', win: '#f0b04e', cat: '#8a7c72', cat2: '#e9ddd0', kite: '#7a4a2c', post: '#6b4e42', dim: '#35261f', tank: '#7a4a2c' },
}

const cloud = (x, y, s, c = 'cloud') => at(x, y, s, `<path d="M4 42Q-8 22 16 20Q20 -2 46 4Q62 -14 84 4Q110 0 110 22Q134 24 124 42Q122 46 114 46H12Q6 46 4 42Z" fill="var(--${c})"/>`)
const farHouse = (x, y, w, lit, i) => `<path d="M${x + 34} ${y}H${x + w - 34}L${x + w + 14} ${y + 52}V${y + 58}H${x + w}V1010H${x}V${y + 58}H${x - 14}V${y + 52}Z" fill="var(--far)"/>` +
  [0.16, 0.42, 0.68].map((k, j) => { const p = `x="${(x + w * k).toFixed(0)}" y="${y + 80}" width="18" height="24" rx="2"`; return `<rect ${p} fill="var(--dim)"/>` + (lit >> j & 1 ? `<rect ${p} fill="var(--win)" class="lit"/>` : `<g class="on-tool"><rect ${p} fill="var(--win)" class="turn" style="animation-delay:${((i * 3 + j) % 7) * 0.5}s"/></g>`) }).join('')
const far = [[262, 722, 150, 2], [430, 752, 176, 5]].map((h, i) => farHouse(...h, i)).join('')
const roof = (a, b, y, s) => `M${a} ${y}H${b}L${b + s} 1010H${a - s}Z`
let rid = 0
const near = (a, b, y, s, hi, lo, glass = '') => {
  const id = `nr${++rid}`, d = roof(a, b, y, s), tile = c => ([i, j]) => `<path d="M${i * 26} ${j * 22}V${j * 22 + 8}Q${i * 26 + 13} ${j * 22 + 26} ${i * 26 + 26} ${j * 22 + 8}V${j * 22}Z" fill="var(--${c})"/>`
  let caps = ''; for (let x = a - 4; x < b + 6; x += 26) caps += `<rect x="${x}" y="${y - 9}" width="24" height="17" rx="8" fill="var(--ridge)"/><rect x="${x + 4}" y="${y - 6}" width="12" height="4" rx="2" fill="var(--near)"/>`
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="var(--near)"/><g clip-path="url(#${id})">${hi.map(tile('near2')).join('')}${lo.map(tile('near3')).join('')}${glass}<path d="${d}" fill="url(#gt)"/><path d="M-400 ${y}H2000V${y + 16}H-400Z" fill="var(--tile)" opacity=".5"/></g>${caps}`
}
// Point on a sagging wire, so the sparrows really sit on it.
const wire = ([x0, y0, cx, cy, x1, y1], x) => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const t = (lo + hi) / 2, X = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1; X < x ? lo = t : hi = t } const t = lo; return (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1 }
const W1 = [268, 592, 408, 640, 548, 592], W2 = [548, 592, 660, 620, 760, 600]
const sparrow = (x, w, f, i) => `<g class="off-done"><g transform="translate(${x} ${(wire(w, x) - 5).toFixed(1)}) scale(${f} 1)"><g class="fb peck" style="animation-delay:${-i * 1.3}s"><path d="M-10 -1C-11 -12 0 -17 8 -12L15 -9L9 -7C10 2 2 6 -6 4L-18 9Z" fill="var(--bird)"/></g></g></g><g class="on-done"><g class="off" style="animation-delay:${i * 0.09}s"><path transform="translate(${x} ${(wire(w, x) - 8).toFixed(1)})" d="M-18 -8Q-8 -12 0 0Q8 -12 18 -8Q8 -4 0 6Q-8 -4 -18 -8Z" fill="var(--bird)"/></g></g>`
const palm = (x, y, h, s) => at(x, y, s, `<path d="M0 0C8 ${-h * 0.4} -10 ${-h * 0.7} 6 ${-h}" fill="none" stroke="var(--trunk)" stroke-width="13" stroke-linecap="round"/><g transform="translate(6 ${-h})"><g class="nod">${[-172, -140, -104, -66, -30, 4, 26, 156].map((r, i) => `<path transform="rotate(${r})" d="M0 0C24 -30 66 -34 100 -2C78 -8 66 -8 58 -4C48 -10 38 -8 30 -3C20 -8 10 -4 0 0Z" fill="var(--${i % 2 ? 'palm2' : 'palm'})"/>`).join('')}<circle cx="-7" cy="8" r="8" fill="var(--tank2)"/><circle cx="9" cy="9" r="8" fill="var(--tank)"/></g></g>`)
const burst = (x, y, r, c, d) => `<g class="on-done"><g transform="translate(${x} ${y})"><g class="burst" style="animation-delay:${d}s" stroke="var(--${c})" stroke-width="5" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, k = i % 2 ? 0.72 : 1; return `<path d="M${(Math.cos(a) * r * 0.42).toFixed(1)} ${(Math.sin(a) * r * 0.42).toFixed(1)}L${(Math.cos(a) * r * k).toFixed(1)} ${(Math.sin(a) * r * k).toFixed(1)}"/>` }).join('')}</g></g></g>`
const flock = ['work', 'tool'].map(m => `<g class="on-${m}"><g class="flock">${[[0, 0], [-46, 18], [-52, -20], [-98, 34], [-104, -4]].map(([x, y], i) => at(x + 470, y + 530, 1, `<path class="fb flap" style="animation-delay:${-i * 0.13}s" d="M-18 -8Q-8 -12 0 0Q8 -12 18 -8Q8 -4 0 6Q-8 -4 -18 -8Z" fill="var(--bird)"/>`)).join('')}</g></g>`).join('')
const wash = '<path d="M372 776Q450 802 540 770" fill="none" stroke="var(--post)" stroke-width="2.5"/>' + [
  [404, 784, '<path d="M-20 0L-32 14L-24 22L-18 17V46H18V17L24 22L32 14L20 0Q0 10 -20 0Z" fill="var(--cloth2)"/>', 0],
  [452, 789, '<rect x="-15" width="30" height="44" rx="2" fill="var(--cloth3)"/><path d="M-5 0V44M5 0V44M-15 14H15M-15 29H15" stroke="var(--cloth)" stroke-width="2.4" opacity=".7"/>', -1.2],
  [498, 784, '<path d="M-14 0H14L16 34H3L0 14L-3 34H-16Z" fill="var(--cloth)"/>', -2.1]].map(([x, y, b, d]) => at(x, y, 1, `<g class="sway" style="animation-delay:${d}s">${b}</g>`)).join('')
const tank = '<g stroke="var(--post)" stroke-width="6" stroke-linecap="round"><path d="M312 740L302 904M372 740L382 904M308 800H376M310 800L380 868M376 800L304 868"/></g><path d="M334 742V900M348 742V900M334 768H348M334 794H348M334 820H348M334 846H348M334 872H348" stroke="var(--post)" stroke-width="3" opacity=".8"/>' +
  form('M304 738V690Q304 676 318 672L342 662L366 672Q380 676 380 690V738Z', 'var(--tank)', 'var(--tank2)', 'M352 650C362 690 360 720 350 745H400V650Z') + '<path d="M304 698H380M304 718H380" stroke="var(--tank2)" stroke-width="3"/><rect x="334" y="655" width="16" height="9" rx="3" fill="var(--tank2)"/>'
const kite = '<g class="kt"><path d="M92 440Q78 300 62 164" fill="none" stroke="var(--post)" stroke-width="1.8"/><g class="fb soar"><path d="M62 36L100 92H62Z" fill="var(--kite)"/><path d="M62 36V92H24Z" fill="var(--kite2)"/><path d="M62 164L100 92H62Z" fill="var(--kite2)"/><path d="M62 164V92H24Z" fill="var(--kite)"/><path d="M62 164q14 18 0 34t2 36" fill="none" stroke="var(--post)" stroke-width="2.4" stroke-linecap="round"/><path d="M58 190l-10 -7v14zM66 190l10 -7v14zM60 220l-10 -7v14zM68 220l10 -7v14z" fill="var(--kite)"/></g></g>'
const rain = points => `<g class="rain" stroke="var(--rain)" stroke-width="3.4" stroke-linecap="round"><path d="${points.map(([x, y]) => `M${x} ${y}l-7 24`).join('')}"/></g>`

// The black cat on a corner of roof, holding the kite.
const LEFT = kite + at(0, -490, 1, near(-40, 100, 960, 26, [[1, 44], [3, 45]], [[0, 45], [2, 44]])) +
  `<g class="on-error">${cloud(8, 176, 0.86, 'rcl')}${rain([[26, 232], [58, 226], [92, 234]])}</g>` +
  at(-1442, -330, 1, `<g class="on-error"><path d="M1502 606V790" stroke="var(--post)" stroke-width="4" stroke-linecap="round"/><path d="M1436 668Q1442 606 1502 602Q1562 606 1568 668Q1558 656 1546 668Q1534 656 1524 668Q1512 656 1502 668Q1490 656 1480 668Q1468 656 1458 668Q1446 656 1436 668Z" fill="var(--kite2)"/><path d="M1480 668Q1482 620 1502 602Q1522 620 1524 668Q1512 656 1502 668Q1490 656 1480 668Z" fill="var(--kite)"/></g>` +
    at(1452, 676, 1, `<g class="fb hop">${cat('<g class="fb tl" style="transform-origin:10% 0"><path d="M66 112C96 122 98 158 78 176" fill="none" stroke="var(--cat)" stroke-width="11" stroke-linecap="round"/></g>', '')}</g>`)) +
  ask(90, 300, 0.7, 'var(--white)', 'var(--inkC)') + burst(62, 268, 46, 'collar', 0)

// The village, in the drawing's first coordinates: a water tank, laundry and the calico on the near roof.
const RIGHT = at(-230, -450, 1,
  '<circle cx="486" cy="510" r="56" fill="var(--halo)" opacity=".28"/><circle cx="486" cy="510" r="38" fill="var(--sun)"/>' +
  `<g class="cl">${cloud(290, 484, 0.7)}</g>` + flock + far + palm(516, 880, 150, 0.8) +
  '<g stroke="var(--post)" stroke-linecap="round" fill="none"><path d="M268 584V1000M548 584V1000" stroke-width="7"/><path d="M248 594H290M526 594H570" stroke-width="5"/>' + [W1, W2].map(([a, b, c, d, e, f]) => `<path d="M${a} ${b}Q${c} ${d} ${e} ${f}" stroke-width="2.4"/><path d="M${a} ${b + 16}Q${c} ${d + 20} ${e} ${f + 16}" stroke-width="1.6" opacity=".7"/>`).join('') + '</g>' +
  [[340, W1, 1], [370, W1, 1], [470, W1, -1], [566, W2, -1]].map((b, i) => sparrow(...b, i)).join('') +
  tank + at(0, -44, 1, wash) +
  near(296, 640, 902, 60, [[12, 42], [15, 43], [18, 42], [13, 45], [17, 44], [20, 43], [11, 44]], [[14, 42], [16, 44], [12, 43], [19, 44], [21, 42]], '<g class="lit"><rect x="494" y="932" width="46" height="38" fill="var(--glass)"/></g>') +
  at(326, 822, 1, `<g class="fb breathe"><g class="fb tl" style="transform-origin:10% 0"><path d="M108 72C126 82 124 104 108 110" fill="none" stroke="var(--patch)" stroke-width="10" stroke-linecap="round"/></g>${form(LOAF, 'var(--cat2)', 'var(--patch)', 'M70 14C92 40 84 62 66 60C52 56 56 26 70 14ZM104 40C120 50 124 70 112 84H140V30Z')}${form(HEAD, 'var(--cat2)', 'var(--patch2)', 'M34 8C30 26 38 38 62 36V8Z')}` +
    '<g class="off-ask off-done off-error"><path d="M14 40q5 5 10 0M36 40q5 5 10 0" fill="none" stroke="var(--inkC)" stroke-width="2.6" stroke-linecap="round"/></g>' + ['ask', 'done', 'error'].map(m => `<g class="on-${m}"><circle cx="19" cy="40" r="4" fill="var(--inkC)"/><circle cx="41" cy="40" r="4" fill="var(--inkC)"/></g>`).join('') + '<path d="M27 47h6l-3 4z" fill="#e58a7d"/></g>') +
  burst(350, 540, 56, 'collar', 0.3) + burst(500, 600, 50, 'eyeC', 0.7) +
  `<g class="on-error">${cloud(330, 500, 1.3, 'rcl')}${rain([[352, 590], [386, 612], [420, 588], [456, 616], [372, 660], [440, 668]])}</g>`)

export const rooftops = beside(COLORS, {
  ground: 'sky',
  defs: '<defs><pattern id="gt" width="26" height="22" patternUnits="userSpaceOnUse"><path d="M0 0V8Q13 26 26 8V0" fill="none" stroke="var(--tile)" stroke-width="2.4"/></pattern></defs>',
  left: LEFT,
  right: RIGHT,
  css: HOP + '.cl{animation:dr 60s ease-in-out infinite alternate}.c2{animation-duration:80s}@keyframes dr{to{transform:translateX(40px)}}' +
  '.kt{transform-origin:92px 440px;animation:kt 9s ease-in-out infinite alternate}@keyframes kt{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}.soar{transform-origin:50% 30%;animation:nod 4s ease-in-out infinite alternate}' +
  '.nod,.sway{animation:nod 5s ease-in-out infinite alternate}@keyframes nod{from{transform:rotate(-4deg)}to{transform:rotate(5deg)}}.m-work .sway,.m-error .sway{animation-duration:1.6s}' +
  '.peck{transform-origin:50% 100%;animation:peck 5s ease-in-out infinite}@keyframes peck{0%,70%,100%{transform:rotate(0deg)}78%{transform:rotate(24deg)}84%{transform:rotate(4deg)}90%{transform:rotate(22deg)}}' +
  '.flap{transform-origin:50% 60%;animation:flap .3s ease-in-out infinite alternate}@keyframes flap{from{transform:scaleY(1.1)}to{transform:scaleY(-.5)}}.flock{animation:flock 9s ease-in-out infinite alternate}@keyframes flock{from{transform:translate(20px,24px)}to{transform:translate(-50px,-20px)}}' +
  '.off{animation:off 2.2s ease-in both}@keyframes off{to{transform:translate(120px,-360px);opacity:0}}' +
  '.turn{animation:turn 4s ease-in-out infinite both}@keyframes turn{0%,10%{opacity:0}35%,75%{opacity:1}100%{opacity:0}}.m-error .lit{opacity:.18}' +
  '.burst{opacity:0;animation:burst 1.5s cubic-bezier(.1,.7,.3,1) 2 both}@keyframes burst{0%{transform:scale(.1);opacity:0}20%{opacity:1}70%{transform:scale(1);opacity:1}100%{transform:scale(1.08);opacity:0}}' +
  '.rain{animation:rain .9s linear infinite}@keyframes rain{from{transform:translate(6px,-22px)}to{transform:translate(-6px,22px)}}.breathe{transform-origin:50% 100%;animation:br 4s ease-in-out infinite alternate}@keyframes br{to{transform:scale(1.01,1.04)}}',
})
