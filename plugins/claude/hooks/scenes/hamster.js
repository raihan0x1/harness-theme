import { beside, form, at, ask } from './kit.js'

// The drawing's own colours; the app's surfaces and ink live in the recipe.
const COLORS = {
  light: { soil: '#f6e8ca', soil3: '#e0c18c', edge: '#c69860', hollow: '#7d5033', hollow2: '#91623f', floor: '#a97a50', stem: '#5c8a3e', leaf: '#6d9c48', petal: '#f7c13b', petal2: '#eda425', core: '#5a3822', core2: '#8a5a34', wood: '#5b3820', metal: '#ecd6ae', glow: '#ffd873', lampoff: '#9b8567', pot: '#c9693f', straw: '#eec666', straw2: '#d3a546', seed: '#2c211b', stripe: '#f3e8d2', drop: '#6b432a', fur1: '#efa64c', fur1s: '#d98a34', fur2: '#b9b4ae', fur2s: '#9c968f', fur3: '#f8e6c8', fur3s: '#e6cba0', white: '#fff8ec', pink: '#f3a99b', nose: '#d97a6c', eye: '#2a1a10', whisk: '#fff1d9', lap: '#e8e4dc', lap2: '#bdb6aa', sweat: '#8fd0e6' },
  dark: { soil: '#111927', soil3: '#182436', edge: '#0a101a', hollow: '#3a2618', hollow2: '#4c3320', floor: '#5f412a', stem: '#35573f', leaf: '#41684a', petal: '#d99a2f', petal2: '#b97a22', core: '#36221a', core2: '#6b452a', wood: '#26170d', metal: '#b79f78', glow: '#ffca5c', lampoff: '#4a4238', pot: '#9c4e30', straw: '#cf9f45', straw2: '#a87b2f', seed: '#15100d', stripe: '#e6d9c0', drop: '#2b1b10', fur1: '#eba04a', fur1s: '#cb7c2e', fur2: '#a7a29d', fur2s: '#86817b', fur3: '#efdab8', fur3s: '#d3b78c', white: '#fdf3e4', pink: '#e8998c', nose: '#c96d60', eye: '#1c110a', whisk: '#f1dfc2', lap: '#cfcac0', lap2: '#948d82', sweat: '#7fc3dc' },
}

const SEED = '<path d="M0 -17C8 -8 11 6 7 13C4 19 -4 19 -7 13C-11 6 -8 -8 0 -17Z" fill="var(--seed)"/><path d="M0 -11V16M-4.5 -3Q-6 6 -4 14M4.5 -3Q6 6 4 14" fill="none" stroke="var(--stripe)" stroke-width="1.8" stroke-linecap="round"/>'

// ---- Sitting hamster, facing us ----
const BODY = 'M60 6C80 6 94 18 98 38C112 52 118 76 112 96C108 114 88 122 60 122C32 122 12 114 8 96C2 76 8 52 22 38C26 18 40 6 60 6Z'
const front = (f, s, extra = '', o = {}) =>
  `<ellipse cx="60" cy="121" rx="52" ry="7" fill="var(--drop)"/>` +
  [[29, 19], [91, 19]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${s}"/><circle cx="${x + (x < 60 ? 1 : -1)}" cy="${y + 2}" r="7.5" fill="var(--pink)"/>`).join('') +
  form(BODY, f, s, 'M96 14C104 60 104 96 60 124H130V0ZM60 4C56 12 56.500 22 60 30C63.500 22 64 12 60 4Z') +
  '<path d="M60 40C66 47 88 42 95 58C101 76 86 88 60 88C34 88 19 76 25 58C32 42 54 47 60 40Z" fill="var(--white)"/><path d="M60 84C82 84 92 98 88 110C82 119 72 121 60 121C48 121 38 119 32 110C28 98 38 84 60 84Z" fill="var(--white)"/>' +
  '<g class="fb puff"><ellipse cx="30" cy="69" rx="9" ry="5.5" fill="var(--pink)" opacity=".7"/><ellipse cx="90" cy="69" rx="9" ry="5.5" fill="var(--pink)" opacity=".7"/></g>' +
  (o.eyes ?? '<g class="fb blink"><circle cx="42" cy="52" r="6" fill="var(--eye)"/><circle cx="78" cy="52" r="6" fill="var(--eye)"/><circle cx="40" cy="49.6" r="2" fill="#fff"/><circle cx="76" cy="49.6" r="2" fill="#fff"/></g>') +
  '<path d="M55 60Q60 57 65 60Q64 66 60 66Q56 66 55 60Z" fill="var(--nose)"/>' + (o.mouth ?? '<path d="M53 71Q57 75 60 70Q63 75 67 71" fill="none" stroke="var(--eye)" stroke-width="2" stroke-linecap="round"/>') +
  '<path d="M20 62L4 58M20 68L5 71M100 62L116 58M100 68L115 71" stroke="var(--whisk)" stroke-width="1.4" stroke-linecap="round"/>' +
  '<ellipse cx="40" cy="119" rx="13" ry="6" fill="var(--pink)"/><ellipse cx="80" cy="119" rx="13" ry="6" fill="var(--pink)"/>' + extra
const arms = (f, l, r) => `<path d="${l}" fill="none" stroke="${f}" stroke-width="13" stroke-linecap="round"/><path d="${r}" fill="none" stroke="${f}" stroke-width="13" stroke-linecap="round"/>`
const paws = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="var(--pink)"/>`).join('')

// ---- Running hamster, side on ----
const RUN = 'M8 58C6 32 34 12 72 13C86 13 96 17 104 21C124 19 142 33 144 49C145 60 134 66 122 68C110 78 86 81 60 81C30 81 10 78 8 58Z'
const leg = (x, y, c, cls) => `<g class="fb leg ${cls}"><path d="M${x} ${y}q-3 12 5 15h8q4 -4 -3 -7q-3 -4 0 -10z" fill="${c}"/></g>`
const runner = (f, s) => leg(30, 68, 'var(--nose)', 'l2') + leg(92, 68, 'var(--nose)', 'l1') + `<circle cx="8" cy="54" r="5" fill="var(--pink)"/>` +
  form(RUN, f, s, 'M0 30C30 60 90 72 150 58V90H0Z') +
  '<path d="M36 78C44 64 84 60 112 60C124 62 134 62 143 54C142 62 132 67 122 68C110 78 86 81 60 81C50 81 42 80 36 78Z" fill="var(--white)"/>' +
  `<circle cx="101" cy="19" r="11" fill="${s}"/><circle cx="102" cy="20" r="6" fill="var(--pink)"/><circle cx="123" cy="39" r="5.4" fill="var(--eye)"/><circle cx="121.4" cy="37" r="1.8" fill="#fff"/><circle cx="144" cy="49" r="4" fill="var(--nose)"/><ellipse cx="116" cy="52" rx="7" ry="4.5" fill="var(--pink)" opacity=".7"/>` +
  leg(42, 70, 'var(--pink)', 'l1') + leg(104, 68, 'var(--pink)', 'l2')

// ---- Sleeping ball ----
const sleeper = '<g class="fb breathe">' + form('M6 58C4 26 34 6 70 6C108 6 134 28 132 58C130 80 106 84 68 84C28 84 8 80 6 58Z', 'var(--fur2)', 'var(--fur2s)', 'M0 62C40 84 110 80 140 40V100H0Z') +
  '<circle cx="34" cy="22" r="11" fill="var(--fur2s)"/><circle cx="35" cy="24" r="6" fill="var(--pink)"/><path d="M10 60C14 44 40 40 54 52C64 64 58 82 40 83C22 83 10 76 10 60Z" fill="var(--white)"/>' +
  '<g class="off-done off-ask"><path d="M22 56q6 6 12 0M42 56q5 5 10 0" fill="none" stroke="var(--eye)" stroke-width="2.4" stroke-linecap="round"/></g>' +
  '<g class="on-done"><circle cx="28" cy="55" r="5" fill="var(--eye)"/><circle cx="47" cy="55" r="5" fill="var(--eye)"/><circle cx="26.6" cy="53" r="1.6" fill="#fff"/><circle cx="45.6" cy="53" r="1.6" fill="#fff"/></g><g class="on-ask"><circle cx="28" cy="55" r="5" fill="var(--eye)"/><circle cx="47" cy="55" r="5" fill="var(--eye)"/><circle cx="26.6" cy="53" r="1.6" fill="#fff"/><circle cx="45.6" cy="53" r="1.6" fill="#fff"/></g>' +
  '<path d="M34 63q3 3 6 0" fill="none" stroke="var(--nose)" stroke-width="3" stroke-linecap="round"/></g>'

// ---- Burrow: two rooms whose tunnels leave through the window's right edge ----
const ROOMS = [[170, 130, 140, 112], [170, 400, 148, 118]]
const TUN = 'M170 200V330M250 150H420M250 420H420'
const rooms = (g, c) => ROOMS.map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a + g}" ry="${b + g}" fill="${c}"/>`).join('')
const lit = ROOMS.map(([x, y, a, b], i) => `<clipPath id="r${i}"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/></clipPath><g clip-path="url(#r${i})"><ellipse cx="${x + 5}" cy="${y + 14}" rx="${a}" ry="${b}" fill="var(--hollow2)"/><ellipse cx="${x}" cy="${y + b}" rx="${a}" ry="34" fill="var(--floor)"/></g>`).join('')
const flower = (x, y, h, s, d) => at(x, y, 1, `<g class="nod" style="animation-delay:${d}s"><path d="M0 0C6 ${-h * 0.4} -6 ${-h * 0.7} 0 ${-h}" fill="none" stroke="var(--stem)" stroke-width="7" stroke-linecap="round"/><path d="M1 ${-h * 0.35}C22 ${-h * 0.35 - 18} 40 ${-h * 0.35 - 14} 46 ${-h * 0.35 - 24}C44 ${-h * 0.35 + 6} 20 ${-h * 0.35 + 10} 1 ${-h * 0.35}ZM-1 ${-h * 0.55}C-18 ${-h * 0.55 - 14} -32 ${-h * 0.55 - 10} -38 ${-h * 0.55 - 20}C-36 ${-h * 0.55 + 6} -16 ${-h * 0.55 + 8} -1 ${-h * 0.55}Z" fill="var(--leaf)"/>` +
  at(0, -h, s, [0, 1].map(k => Array.from({ length: 13 }, (_, i) => `<path d="M0 0C11 -16 9 -36 0 -46C-9 -36 -11 -16 0 0Z" transform="rotate(${((i + k / 2) * 360 / 13).toFixed(1)}) scale(${k ? .86 : 1})" fill="var(--${k ? 'petal' : 'petal2'})"/>`).join('')).join('') + '<circle r="19" fill="var(--core)"/><circle r="12" fill="none" stroke="var(--core2)" stroke-width="4" stroke-dasharray="3 5"/><circle r="5" fill="var(--core2)"/>') + '</g>')
const lantern = (x, y, l) => at(x, y, 1, `<g class="hang"><path d="M0 0V${l}" stroke="var(--wood)" stroke-width="3"/><g class="glow"><circle cy="${l + 18}" r="66" fill="var(--glow)" opacity=".13"/><circle cy="${l + 18}" r="40" fill="var(--glow)" opacity=".2"/></g><rect x="-13" y="${l}" width="26" height="6" rx="3" fill="var(--wood)"/><rect x="-11" y="${l + 6}" width="22" height="26" rx="6" fill="var(--glow)" class="lamp"/><rect x="-13" y="${l + 32}" width="26" height="6" rx="3" fill="var(--wood)"/></g>`)
const pile = [[-78, 0, 80], [-52, 2, -70], [-27, 1, 95], [0, 2, 84], [27, 1, -96], [53, 2, 75], [78, 0, -82], [-64, -16, 100], [-38, -17, 70], [-12, -16, -88], [15, -17, 98], [41, -16, -72], [65, -16, 88], [-48, -33, -80], [-22, -33, 92], [5, -34, 78], [31, -33, -95], [-32, -50, 84], [-5, -50, -78], [20, -50, 96], [-15, -66, 88], [8, -66, 10]]
const seeds = pile.map(([x, y, r]) => at(x, y, 1.05, SEED, r)).join('')
// Three seeds the paws toss up when the work is done.
const toss = [[-70, -120, -200], [-26, -160, 160], [24, -150, 220], [68, -118, -150], [0, -190, 120]].map(([x, y, r], i) => `<g class="on-done"><g class="fly" style="--x:${x}px;--y:${y}px;--r:${r}deg;animation-delay:${i * 0.12}s">${SEED}</g></g>`).join('')

const hero = front('var(--fur1)', 'var(--fur1s)',
  `<g class="on-idle">${arms('var(--fur1s)', 'M22 78Q26 94 48 92', 'M98 78Q94 94 72 92')}<g class="fb nib">${at(60, 87, 1.15, SEED)}</g>${paws([[49, 91], [71, 91]])}</g>` +
  // At work the hero types: a lamp-lit laptop, seen from behind.
  ['work', 'tool'].map(m => `<g class="on-${m}">${arms('var(--fur1s)', 'M20 78Q20 96 38 100', 'M100 78Q100 96 82 100')}<g class="tap">${paws([[40, 101]])}</g><g class="tap t2">${paws([[80, 101]])}</g><rect x="22" y="${98}" width="76" height="26" rx="5" fill="var(--lap)"/><path d="M60 106C63 109 64 113 62 116C61 118 59 118 58 116C56 113 57 109 60 106Z" fill="var(--glow)"/><rect x="14" y="122" width="92" height="5" rx="2.5" fill="var(--lap2)"/></g>`).join('') +
  `<g class="on-done">${arms('var(--fur1s)', 'M20 72Q4 58 6 40', 'M100 72Q116 58 114 40')}${paws([[6, 36], [114, 36]])}</g>` +
  `<g class="on-ask">${arms('var(--fur1s)', 'M22 78Q26 94 44 96', 'M98 74Q116 58 112 38')}${paws([[46, 97], [112, 34]])}</g>` +
  `<g class="on-error">${arms('var(--fur1s)', 'M20 74Q14 60 30 48', 'M100 74Q106 60 90 48')}${paws([[33, 45], [87, 45]])}</g>`,
  { mouth: '<g class="off-done off-error"><path d="M53 71Q57 75 60 70Q63 75 67 71" fill="none" stroke="var(--eye)" stroke-width="2" stroke-linecap="round"/></g><g class="on-done"><path d="M52 70Q60 84 68 70Z" fill="var(--nose)"/><rect x="57" y="70" width="6" height="5" rx="1" fill="#fff"/></g><g class="on-error"><path d="M53 76Q60 69 67 76" fill="none" stroke="var(--eye)" stroke-width="2.4" stroke-linecap="round"/></g>' })

const butterfly = (x, y, k, d) => at(x, y, k, `<g class="flit" style="animation-delay:${d}s"><g class="fb wing"><path d="M0 0C-8 -20 -30 -20 -26 -4C-24 6 -8 6 0 0C-8 6 -20 10 -16 18C-10 24 -2 12 0 0ZM0 0C8 -20 30 -20 26 -4C24 6 8 6 0 0C8 6 20 10 16 18C10 24 2 12 0 0Z" fill="var(--pot)"/></g><path d="M0 -8V13" stroke="var(--seed)" stroke-width="3" stroke-linecap="round"/></g>`)

const LEFT = flower(50, 486, 330, 0.94, 0) + flower(94, 488, 190, 0.6, -3) + butterfly(92, 92, 0.62, -4) +
  '<path d="M-20 524V490Q36 478 84 485Q128 492 142 524Z" fill="var(--soil3)"/>' +
  `<g class="hero">${at(7, 376, 0.92, `<g class="fb hop">${hero}</g>`)}</g>${at(62, 440, 0.7, toss)}${ask(92, 336, 0.62, 'var(--white)', 'var(--eye)')}` +
  '<g class="on-error"><path d="M112 372q-10 14 0 19q10 -5 0 -19Z" fill="var(--sweat)"/></g>'

const RIGHT = `<path d="${TUN}" fill="none" stroke="var(--edge)" stroke-width="82"/>${rooms(10, 'var(--edge)')}<path d="${TUN}" fill="none" stroke="var(--hollow)" stroke-width="64"/>${rooms(0, 'var(--hollow)')}${lit}` +
  // Bedroom
  `<g clip-path="url(#r0)">${lantern(238, 48, 8)}</g>` +
  at(170, 204, 1, '<path d="M-104 -6Q-60 -24 0 -20T104 -6Q92 26 0 28T-104 -6Z" fill="var(--straw2)"/>') +
  at(84, 96, 1.24, sleeper) + at(170, 204, 1, '<path d="M-100 2Q-50 -10 0 -6T100 2Q88 26 0 28T-100 2Z" fill="var(--straw)"/><path d="M-60 8l24 4M-10 6l26 3M40 10l22 -3" stroke="var(--straw2)" stroke-width="3" stroke-linecap="round"/>') +
  '<g class="off-done off-ask" fill="none" stroke="var(--glow)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path class="zz" d="M152 80h13l-13 15h13"/><path class="zz z2" d="M176 56h10l-10 12h10"/></g>' +
  // On tool use a courier brings a seed in from the right.
  `<g class="on-tool"><g class="courier"><g transform="translate(150 392) scale(-.62 .62)"><g class="gait">${runner('var(--fur2)', 'var(--fur2s)')}${at(150, 62, 1.5, SEED, 80)}</g></g></g></g>` +
  // Wheel room and pantry
  at(140, 402, 1.02, '<path d="M-52 96L0 0L52 96" fill="none" stroke="var(--wood)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g class="wheel"><circle r="82" fill="none" stroke="var(--metal)" stroke-width="8"/><circle r="74" fill="none" stroke="var(--wood)" stroke-width="5" stroke-dasharray="4 11.5"/><path d="M0 -78V78M-67.5 -39L67.5 39M-67.5 39L67.5 -39" stroke="var(--metal)" stroke-width="3" opacity=".55"/></g>' +
    `<g transform="translate(-67 0) scale(.84)"><g class="gait">${runner('var(--fur3)', 'var(--fur3s)')}</g></g><circle r="8" fill="var(--wood)"/>`) +
  at(252, 490, 0.54, `<g class="heap">${seeds}</g>`)

export const hamster = beside(COLORS, {
  ground: 'soil',
  left: LEFT,
  right: RIGHT,
  css: '.wheel{animation:rock 5s ease-in-out infinite alternate}@keyframes rock{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}' +
  '.m-work .wheel,.m-tool .wheel{animation:spin 1.8s linear infinite}@keyframes spin{to{transform:rotate(-360deg)}}' +
  '.m-work .gait,.m-tool .gait{animation:gait .32s ease-in-out infinite alternate}@keyframes gait{from{transform:translateY(0px)}to{transform:translateY(-5px)}}' +
  '.leg{transform-origin:50% 0}.m-work .leg,.m-tool .leg{animation:leg .32s ease-in-out infinite alternate}.m-work .l2,.m-tool .l2{animation-direction:alternate-reverse}@keyframes leg{from{transform:rotate(-38deg)}to{transform:rotate(38deg)}}' +
  '.courier{transform:translateX(160px)}.m-tool .courier{animation:run 5s ease-in-out infinite alternate}@keyframes run{from{transform:translateX(300px)}to{transform:translateX(150px)}}' +
  '.breathe{transform-origin:50% 100%;animation:breathe 4s ease-in-out infinite alternate}@keyframes breathe{to{transform:scale(1.02,1.05)}}' +
  '.zz{animation:zz 4s ease-in-out infinite}.z2{animation-delay:-2s}@keyframes zz{0%{transform:translate(0px,8px);opacity:0}40%{opacity:.9}100%{transform:translate(8px,-18px);opacity:0}}' +
  '.nod{animation:nod 7s ease-in-out infinite alternate}@keyframes nod{from{transform:rotate(-2.5deg)}to{transform:rotate(3deg)}}' +
  '.flit{animation:flit 9s ease-in-out infinite alternate}@keyframes flit{0%{transform:translate(0px,0px) rotate(-12deg)}50%{transform:translate(26px,-20px) rotate(14deg)}100%{transform:translate(-14px,14px) rotate(-6deg)}}.wing{transform-origin:50% 50%;animation:wing .5s ease-in-out infinite alternate}@keyframes wing{to{transform:scaleX(.45)}}' +
  '.hang{animation:nod 6s ease-in-out infinite alternate}.blink{transform-origin:50% 50%;animation:blink 5.5s infinite}@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}' +
  '.nib{transform-origin:50% 100%;animation:nib .5s ease-in-out infinite alternate}@keyframes nib{to{transform:translateY(-3px) rotate(4deg)}}.m-idle .puff{transform-origin:50% 50%;animation:puff .5s ease-in-out infinite alternate}@keyframes puff{to{transform:scale(1.06,1.2)}}' +
  '.tap{animation:tap .28s ease-in-out infinite alternate}.t2{animation-direction:alternate-reverse}@keyframes tap{to{transform:translateY(-6px)}}' +
  '.hop{transform-origin:50% 100%}.m-done .hop,.poke .hop{animation:hop .5s cubic-bezier(.3,0,.3,1) 3}@keyframes hop{0%,100%{transform:scale(1.03,.97)}50%{transform:translateY(-22px) scale(.98,1.03)}}' +
  '.fly{opacity:0;transform:translate(var(--x),var(--y))}.m-done .fly{animation:fly 1.8s cubic-bezier(.2,.7,.4,1) 1 both}@keyframes fly{0%{opacity:0;transform:translate(0px,0px)}15%{opacity:1}55%{transform:translate(var(--x),var(--y)) rotate(var(--r))}85%{opacity:1}100%{opacity:0;transform:translate(calc(var(--x)*1.3),0px) rotate(calc(var(--r)*1.6))}}' +
  '.m-error .glow{opacity:.15}.m-error .lamp{fill:var(--lampoff)}.m-error .wheel{animation:none;transform:rotate(12deg)}',
})
