import { beside, at, ask } from './kit.js'
import { cat, HOP } from './cat.js'

// The drawing's own colours; the app's surfaces and ink live in the recipe.
const COLORS = {
  light: { splash: '#5f9a80', glint: '#e6f2ee', koiS: '#e9dfd2', spotS: '#bd3f22', ray: '#dbc9b8', pad3: '#86b69b', bam: '#a9b56a', bam2: '#8b9850', bam3: '#c6cf8c', pour: '#f2faf7', wing: '#f7fbf9', drag: '#33708c', catS: '#b0661f', stripe: '#9c5718', eyeC: '#f7e3a0', white: '#ffffff', inkC: '#10261f', leafC: '#c98a2e', collar: '#33708c', water: '#cfe3dc', ripple: '#b7d3c9', shade: '#b0cdc2', pad: '#6fa287', pad2: '#5a8e74', vein: '#87b59c', koi: '#fbf7f0', spot: '#d84d2d', spot2: '#26302c', fin: '#efe3d6', lotus: '#f3c3c4', lotus2: '#fbe6e2', stone: '#8ea39a', stone2: '#7b9188', stone3: '#a3b5ad', cat: '#cf7d2c', eye: '#1c2a25' },
  dark: { splash: '#7fb09d', glint: '#1c312a', koiS: '#d2cabd', spotS: '#bd4322', ray: '#b5a897', pad3: '#2f5a4a', bam: '#6d7844', bam2: '#545e33', bam3: '#87935a', pour: '#4f7a6c', wing: '#8fb3a5', drag: '#79aecb', catS: '#9f6026', stripe: '#87501d', eyeC: '#f7e3a0', white: '#eaf4ee', inkC: '#10201b', leafC: '#8f6424', collar: '#79aecb', water: '#0d1815', ripple: '#1a2d27', shade: '#08110e', pad: '#24473a', pad2: '#1d3b30', vein: '#30594a', koi: '#efe9df', spot: '#e2562f', spot2: '#11150f', fin: '#cfc3b4', lotus: '#c98289', lotus2: '#e4b3b2', stone: '#263631', stone2: '#1f2d29', stone3: '#2f423b', cat: '#c27a35', eye: '#efe9df' },
}

const BODY = 'M0 0C18 -17 62 -21 96 -9C108 -5 108 5 96 9C62 21 18 17 0 0Z'
let n = 0
const koi = (x, y, deg, s, spots, cls) => {
  const id = `k${++n}`, tail = '<path d="M6 0C-12 -5 -22 -20 -42 -23C-33 -9 -33 9 -42 23C-22 20 -12 5 6 0Z"/>', fins = '<path d="M70 -14C64 -34 48 -40 36 -37C40 -26 50 -16 58 -13ZM70 14C64 34 48 40 36 37C40 26 50 16 58 13Z"/><path d="M34 -12C28 -22 20 -24 13 -23C16 -16 22 -11 28 -9ZM34 12C28 22 20 24 13 23C16 16 22 11 28 9Z"/>'
  return `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})"><g class="mood-fish"><g class="sw ${cls}">` +
    `<g transform="translate(-6 14)" fill="var(--shade)" opacity=".75">${tail}${fins}<path d="${BODY}"/></g><g class="fb wag" fill="var(--fin)">${tail}<path d="M-2 -2L-34 -15M-4 0L-36 0M-2 2L-34 15" stroke="var(--ray)" stroke-width="1.6" stroke-linecap="round"/></g>` +
    `<g fill="var(--fin)">${fins}<path d="M62 -16L45 -31M58 -16L41 -28M62 16L45 31M58 16L41 28" stroke="var(--ray)" stroke-width="1.6" stroke-linecap="round"/></g>` +
    `<path d="M98 -6q10 -3 13 -9M98 6q10 3 13 9" fill="none" stroke="var(--fin)" stroke-width="1.8" stroke-linecap="round"/><clipPath id="${id}"><path d="${BODY}"/></clipPath><path d="${BODY}" fill="var(--koi)"/><g clip-path="url(#${id})">${spots}<path d="${BODY}" transform="translate(0 0)" fill="url(#sc)" opacity=".5"/><path d="M-4 6C30 14 70 14 108 4V24H-4Z" fill="var(--koiS)" opacity=".55"/></g><path d="M26 0Q50 -3 74 0" stroke="var(--fin)" stroke-width="3.4" stroke-linecap="round"/><circle cx="93" cy="-7" r="2.2" fill="var(--eye)"/><circle cx="93" cy="7" r="2.2" fill="var(--eye)"/></g></g></g>`
}
const red = '<path d="M74 -20h22q8 20 0 40h-18q-12 -18 -4 -40ZM26 -20q26 6 22 24t-26 6Z" fill="var(--spot)"/>'
const tri = '<path d="M60 -20h26q4 16 -8 22t-22 -4ZM10 -14q24 0 26 14t-20 14Z" fill="var(--spot)"/><path d="M44 2q14 -2 16 10t-14 8ZM86 6q8 0 8 8h-12Z" fill="var(--spot2)"/>'
const solid = '<rect x="-4" y="-24" width="116" height="48" fill="var(--spot)"/>'
const pad = (x, y, r, a, c = 'pad') => { const d = `M0 0L${r * 0.97} ${-r * 0.24}A${r} ${r} 0 1 0 ${r * 0.97} ${r * 0.24}Z`; return at(x, y, 1, `<circle r="${r}" cx="-6" cy="11" fill="var(--shade)" opacity=".7"/><path d="${d}" fill="var(--pad3)"/><path d="${d}" transform="scale(.94)" fill="var(--${c})"/><path d="${[50, 80, 110, 140, 180, 220, 250, 280, 310].map(t => { const X = Math.cos(t * Math.PI / 180) * r * 0.82, Y = Math.sin(t * Math.PI / 180) * r * 0.82; return `M${(X * .14).toFixed(1)} ${(Y * .14).toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}` }).join('')}" stroke="var(--vein)" stroke-width="2.2" stroke-linecap="round"/>`, a) }
const petals = (r, w, k, c) => Array.from({ length: k }, (_, i) => `<path d="M0 0C${w} ${-r * 0.4} ${w * 0.8} ${-r * 0.8} 0 ${-r}C${-w * 0.8} ${-r * 0.8} ${-w} ${-r * 0.4} 0 0Z" transform="rotate(${i * 360 / k + (c === 'lotus2' ? 22 : 0)})" fill="var(--${c})"/>`).join('')
const lotus = (x, y, s) => at(x, y, s, `<g class="bloom"><g fill="none">${petals(56, 19, 8, 'lotus')}${petals(42, 15, 8, 'lotus2')}${petals(26, 10, 8, 'lotus')}</g><circle r="10" fill="var(--eyeC)"/><path d="M0 -5v0M5 0v0M0 5v0M-5 0v0" stroke="var(--spotS)" stroke-width="3" stroke-linecap="round"/></g>`)
const ring = (x, y, r, d, cls) => `<ellipse class="ring ${cls || ''}" cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.9}" style="animation-delay:${d}s"/>`
const stone = (x, y, w, h, c) => { const k = Math.min(w, h) * 0.42; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}" fill="var(--${c})"/><path d="M${x + k * 0.9} ${y + 9}H${x + w * 0.56}" stroke="var(--stone3)" stroke-width="6" stroke-linecap="round" opacity=".7"/>` }
const bamboo = '<path d="M1330 838V960M1392 838V960" stroke="var(--bam2)" stroke-width="11" stroke-linecap="round"/><path d="M1330 896h0M1392 900h0" stroke="var(--bam3)" stroke-width="5" stroke-linecap="round"/><path d="M1408 760V700H1440" fill="none" stroke="var(--bam2)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path class="pour" d="M1408 768Q1406 800 1404 822" fill="none" stroke="var(--pour)" stroke-width="5" stroke-linecap="round"/>' +
  '<g transform="translate(1361 858)"><g class="tip"><rect x="-66" y="-13" width="128" height="26" rx="8" fill="var(--bam)"/><rect x="-66" y="1" width="128" height="12" rx="6" fill="var(--bam2)"/><path d="M-26 -13V13M20 -13V13" stroke="var(--bam3)" stroke-width="4"/><path d="M62 -13L44 -13L62 13Z" fill="var(--bam3)"/></g></g><path d="M1322 858H1400" stroke="var(--bam2)" stroke-width="5" stroke-linecap="round"/>'
const dragon = '<g class="hover"><g class="fb flit" fill="var(--wing)" opacity=".85"><ellipse cx="-20" cy="-7" rx="21" ry="6" transform="rotate(12 -20 -7)"/><ellipse cx="20" cy="-7" rx="21" ry="6" transform="rotate(-12 20 -7)"/><ellipse cx="-17" cy="5" rx="17" ry="5" transform="rotate(-14 -17 5)"/><ellipse cx="17" cy="5" rx="17" ry="5" transform="rotate(14 17 5)"/></g><path d="M0 -10V34" stroke="var(--drag)" stroke-width="5" stroke-linecap="round"/><circle cy="-13" r="5.5" fill="var(--drag)"/></g>'
const leaf = (x, y, r) => at(x, y, 1.1, '<path d="M0 -20C16 -10 16 10 0 22C-16 10 -16 -10 0 -20Z"/><path d="M0 -14V30" stroke="var(--catS)" stroke-width="2.4" stroke-linecap="round"/>', r)
const leaves = list => `<g class="on-error"><g class="drift" fill="var(--leafC)">${list.map(l => leaf(...l)).join('')}</g></g>`

// The cat on its stones, watching one koi.
const LEFT = `<g class="school">${koi(44, 128, -58, 0.66, red, 's1')}</g>` + pad(82, 248, 34, 20) + at(58, 214, 0.8, dragon) +
  stone(-40, 474, 90, 70, 'stone2') + stone(64, 482, 74, 60, 'stone2') + stone(-6, 460, 116, 90, 'stone') +
  at(11, 344, 1, `<g class="fb hop">${cat('<g class="fb tl" style="transform-origin:0 100%"><path d="M76 116C104 122 118 108 120 90" fill="none" stroke="var(--cat)" stroke-width="11" stroke-linecap="round"/></g>', '<path d="M44 21V31M50 19V33M56 21V31M50 82V96M38 86Q50 92 62 86M36 100Q50 107 64 100" fill="none" stroke="var(--stripe)" stroke-width="4.4" stroke-linecap="round"/>')}</g>`) + ask(90, 304, 0.7, 'var(--white)', 'var(--inkC)') + leaves([[96, 170, 30], [30, 286, -40]])

const RIGHT = `<g fill="none" stroke="var(--ripple)" stroke-width="2.6">${[1, .68, .38].map(k => `<ellipse cx="180" cy="190" rx="${150 * k}" ry="${138 * k}"/>`).join('')}</g>` +
  '<path d="M40 330q17 -10 33 0t33 0M214 24q14 -8 27 0t27 0" fill="none" stroke="var(--glint)" stroke-width="4" stroke-linecap="round"/>' +
  pad(296, 66, 70, 160) + pad(212, 34, 34, 60, 'pad2') + lotus(296, 66, 0.62) + pad(66, 452, 56, 20, 'pad2') + pad(28, 520, 34, 130) + lotus(66, 452, 0.62) +
  `<g class="school">${koi(116, 236, -64, 1.1, red, 's1')}${koi(272, 128, 116, 1.05, tri, 's3')}${koi(84, 88, 20, 0.8, solid, 's2')}</g>` +
  ['work', 'tool'].map(m => `<g class="on-${m}" fill="none" stroke="var(--glint)" stroke-width="4">${ring(90, 130, 40, 0)}${ring(250, 250, 50, .5)}${ring(160, 330, 36, 1)}</g>`).join('') +
  stone(124, 528, 118, 60, 'stone2') + at(-1150, -412, 1, bamboo) + stone(236, 500, 150, 90, 'stone') +
  `<g class="on-done" fill="none" stroke="var(--splash)" stroke-width="6" stroke-linecap="round">${ring(190, 180, 96, 0, 'once')}${ring(190, 180, 96, .3, 'once')}<g transform="translate(190 180)"><g class="splash"><path d="M-60 -34q-14 -26 -32 -30M-20 -56q-4 -30 -14 -42M26 -54q8 -28 20 -38M64 -28q20 -20 36 -20"/></g></g></g>` +
  leaves([[70, 180, 20], [210, 110, -50], [270, 280, 70], [130, 340, 140]])

export const koiPond = beside(COLORS, {
  ground: 'water',
  defs: '<defs><pattern id="sc" width="10" height="9" patternUnits="userSpaceOnUse"><path d="M10 0Q3 4.500 10 9" fill="none" stroke="var(--ray)" stroke-width="1.100"/></pattern></defs>',
  left: LEFT,
  right: RIGHT,
  css: HOP + '.sw{animation:s1 16s ease-in-out infinite alternate}.s2{animation-duration:21s}.s3{animation-duration:24s;animation-direction:alternate-reverse}.s4{animation-duration:19s}@keyframes s1{0%{transform:translateX(-26px) rotate(-5deg)}35%{transform:translateX(0px) rotate(4deg)}70%{transform:translateX(24px) rotate(-3deg)}100%{transform:translateX(44px) rotate(5deg)}}' +
  '.wag{transform-origin:100% 50%;animation:wag 1.8s ease-in-out infinite alternate}@keyframes wag{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}.m-work .wag,.m-tool .wag{animation-duration:.6s}' +
  '.m-work .mood-fish,.m-tool .mood-fish{animation:dash 7s ease-in-out infinite}@keyframes dash{0%,100%{transform:translateX(0px)}50%{transform:translateX(62px)}}.m-done .mood-fish{animation:leap 1.3s cubic-bezier(.3,0,.3,1) 1}@keyframes leap{0%,100%{transform:scale(1)}45%{transform:translateX(34px) scale(1.34)}}.mood-fish{transition:opacity .4s}.m-error .mood-fish{opacity:.4}' +
  '.ring{transform-box:fill-box;transform-origin:50% 50%;animation:ring 2.8s ease-out infinite both}.once{opacity:.4;animation:ring 1.6s ease-out 1 both}@keyframes ring{0%{transform:scale(.1);opacity:0}15%{opacity:.9}100%{transform:scale(1);opacity:0}}.splash{opacity:0;animation:ring 1.1s ease-out 1 both}' +
  '.bloom{transform:scale(.84)}.m-done .bloom{animation:bloom 1.6s cubic-bezier(.2,1.4,.4,1) 1 both}@keyframes bloom{from{transform:scale(.6) rotate(-24deg)}to{transform:scale(1.12) rotate(0deg)}}' +
  '.tip{transform:rotate(-13deg);animation:tip 9s ease-in-out infinite}@keyframes tip{0%,70%{transform:rotate(-13deg)}80%{transform:rotate(17deg)}88%{transform:rotate(17deg)}94%{transform:rotate(-17deg)}100%{transform:rotate(-13deg)}}.m-tool .tip{animation-duration:3s}.pour{stroke-dasharray:14 6;animation:pour 1s linear infinite}@keyframes pour{to{stroke-dashoffset:-20}}' +
  '.hover{animation:hover 6s ease-in-out infinite alternate}@keyframes hover{from{transform:translate(0px,0px) rotate(-8deg)}to{transform:translate(18px,-26px) rotate(12deg)}}.flit{transform-origin:50% 50%;animation:flit .22s ease-in-out infinite alternate}@keyframes flit{to{transform:scaleY(.72)}}' +
  '.drift{animation:drift 9s ease-in-out infinite alternate}@keyframes drift{to{transform:translate(18px,26px) rotate(2deg)}}',
})
