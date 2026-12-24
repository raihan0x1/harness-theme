// Shared drawing kit: one light direction (top left), two tones per form, no outlines.

let n = 0
// A form with its shaded side: the shade is clipped to the form, so edges stay crisp.
export const form = (d, fill, shade, shadeD) => { const id = `f${++n}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}"/><path d="${shadeD}" fill="${shade}" clip-path="url(#${id})"/>` }
export const at = (x, y, s, body, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''}${s === 1 ? '' : ` scale(${s})`}">${body}</g>`
export const ask = (x, y, s, bg, ink) => `<g class="on-ask"><g transform="translate(${x} ${y}) scale(${s})"><g class="bobble"><path d="M-30 -34H30Q40 -34 40 -24V14Q40 24 30 24H8L-6 40V24H-30Q-40 24 -40 14V-24Q-40 -34 -30 -34Z" fill="${bg}"/><path d="M-9 -12C-9 -24 11 -24 11 -11C11 -2 1 -3 1 5" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/><circle cx="1" cy="14" r="3.6" fill="${ink}"/></g></g></g>`

// Everything marked on-<mood> rests hidden; the scene's own class shows it.
const MOODS = ['idle', 'work', 'tool', 'done', 'ask', 'error']
const BASE = MOODS.map(m => `.on-${m}{opacity:0}.m-${m} .on-${m}{opacity:1}.m-${m} .off-${m}{opacity:0}`).join('') +
  '.fb{transform-box:fill-box}.bobble{animation:bobble 1.6s ease-in-out infinite alternate}@keyframes bobble{from{transform:translateY(0px)}to{transform:translateY(-7px)}}'

const vars = colors => Object.entries(colors).map(([name, hex]) => `--${name}:${hex}`).join(';')

// The gap beside the chat is all of a scene that anyone sees. With a side pane open that is about
// 125 points on the left, and the pane covers the right. So the hero stands whole in the left gap
// (125 x 520), and the rest of the scene takes the right one (350 x 560), stepped down in scale to
// fit: the desktop app's sidebar is 303 points wide and its message box 772, and a nested svg takes
// no CSS width. The ground between them is the page's own color, so the app's veil shows no edge.
// `lift` is a height above the window's foot that the right side scales from.
const GAPS = '.fit{transform:scale(1.35)}@media (max-width:2050px){.fit{transform:scale(1)}}@media (max-width:1770px){.fit{transform:scale(.72)}}' +
  '@media (max-width:1570px){.fit{transform:scale(.46)}}@media (max-width:1390px){.fit{display:none}}' +
  '@media (max-width:700px){.left{transform:translateX(-306px)}}'

// Everything but the root's class is one constant string, built once as the module loads.
export const beside = (colors, { ground, defs = '', left, right, css, lift = 0 }) => {
  const rest = `<style>.scene{${vars(colors.light)}}@media (prefers-color-scheme: dark){.scene{${vars(colors.dark)}}}${GAPS}${css}${BASE}</style>${defs}<rect width="100%" height="100%" fill="var(--${ground})"/>` +
    `<g class="left"><svg x="306" width="125" overflow="visible" height="100%" viewBox="0 0 125 520" preserveAspectRatio="xMidYMax meet">${left}</svg></g>` +
    `<svg x="100%" y="100%" overflow="visible"><g transform="translate(0 ${-lift})"><g class="fit"><g transform="translate(-350 ${lift - 560})">${right}</g></g></g></svg></svg>`
  return state => `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" class="scene ${state}">${rest}`
}
