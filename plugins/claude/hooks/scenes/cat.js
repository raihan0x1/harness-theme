import { form } from './kit.js'

// The cat that Atap Kampung, Kolam Koi and Satu Garis share.
export const SIT = 'M22 122C6 102 10 80 25 66C20 58 19 47 21 37L19 12C19 8 22 7 25 9L38 20C45 17 55 17 62 20L75 9C78 7 81 8 81 12L79 37C81 47 80 58 75 66C90 80 94 102 78 122Z'
export const LOAF = 'M6 66C2 40 26 22 62 22C98 22 124 40 122 64C121 76 108 80 64 80C22 80 8 78 6 66Z'
export const HEAD = 'M4 50C2 44 3 38 5 34L4 16C4 13 7 12 9 14L20 24C26 22 34 22 40 24L51 14C53 12 56 13 56 16L55 34C58 46 52 60 30 60C15 60 6 57 4 50Z'
// The sitting cat looks away until Claude asks or finishes; then it turns to face you.
const face = '<ellipse cx="50" cy="52" rx="15" ry="10" fill="var(--white)"/><ellipse cx="38" cy="40" rx="5.4" ry="6.4" fill="var(--eyeC)"/><ellipse cx="62" cy="40" rx="5.4" ry="6.4" fill="var(--eyeC)"/><ellipse cx="38" cy="40" rx="2.2" ry="5" fill="var(--inkC)"/><ellipse cx="62" cy="40" rx="2.2" ry="5" fill="var(--inkC)"/><path d="M46 47H54L50 51Z" fill="#e58a7d"/><path d="M45 55Q48 58 50 54Q52 58 55 55M30 50L14 47M30 54L15 56M70 50L86 47M70 54L85 56" fill="none" stroke="var(--inkC)" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="50" cy="96" rx="14" ry="20" fill="var(--white)"/>'
export const cat = (tail, marks) => tail + form(SIT, 'var(--cat)', 'var(--catS)', 'M70 0C74 50 78 90 56 126H110V0Z') +
  '<path d="M26 18L29 32M74 18L71 32" stroke="var(--catS)" stroke-width="5" stroke-linecap="round"/>' +
  `<g class="off-ask off-done">${marks}</g><g class="on-ask">${face}</g><g class="on-done">${face}</g><path d="M27 65Q50 75 73 65" fill="none" stroke="var(--collar)" stroke-width="6" stroke-linecap="round"/><g class="on-ask"><circle cx="50" cy="73" r="5" fill="var(--eyeC)"/></g><g class="on-done"><circle cx="50" cy="73" r="5" fill="var(--eyeC)"/></g>`
export const HOP = '.hop{transform-origin:50% 100%}.m-done .hop,.poke .hop{animation:hop .55s cubic-bezier(.3,0,.3,1) 2}@keyframes hop{0%,100%{transform:scale(1.03,.97)}50%{transform:translateY(-18px) scale(.98,1.03)}}' +
  '.tl{animation:tl 5s ease-in-out infinite alternate}@keyframes tl{from{transform:rotate(-6deg)}to{transform:rotate(9deg)}}'
