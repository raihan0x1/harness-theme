import { beside, at } from './kit.js'
import { SIT, LOAF, HEAD, HOP } from './cat.js'

// The drawing's own colours; the app's surfaces and ink live in the recipe.
const COLORS = {
  light: { bg: '#e4e6ea', pen: '#1f54c4' },
  dark: { bg: '#131519', pen: '#84abff' },
}

const YARN = 'M-28 0A28 28 0 1 1 28 0A28 28 0 1 1 -28 0M-24 -14Q0 -30 25 -12M-28 2Q0 -14 28 4M-22 18Q0 0 20 20M-10 -26Q-22 0 -6 27M12 -25Q2 2 16 23'
// The line runs the window's whole width at the height of the message box, which hides its middle.
const GROUND = 62
const PEN = 'fill="none" stroke="var(--pen)" stroke-linecap="round" stroke-linejoin="round"'
const LEFT = `<g ${PEN} stroke-width="2.8">` +
  '<path class="line" d="M-40 458H6000"/>' +
  at(6, 324, 1.1, `<g stroke-width="2.6" class="fb hop"><g class="fb tl" style="transform-origin:0 100%"><path d="M78 122C104 124 120 112 116 92C114 82 104 84 106 92"/></g><path d="${SIT}" fill="var(--bg)"/><g class="off-ask off-done"><path d="M17 44L4 41M18 51L6 54M83 44L96 41M82 51L94 54"/></g>` + ['ask', 'done'].map(m => `<g class="on-${m}"><path d="M38 ${m === 'done' ? '40q4 -6 8 0' : '36v5'}M${m === 'done' ? '54 40q4 -6 8 0' : '60 36v5'}M47 47h6l-3 3zM45 54q3 3 5 -1q2 4 5 1M26 48L8 45M26 53L9 56M74 48L92 45M74 53L91 56"/></g>`).join('') + '</g>') +
  // The same thread draws whatever Claude needs to say.
  '<g transform="translate(-1004.6 -178) scale(.72)" stroke-width="4">' +
  '<g class="on-done"><path class="draw" pathLength="100" d="M1480 652C1440 620 1424 584 1452 568C1470 560 1480 574 1480 588C1480 574 1490 560 1508 568C1536 584 1520 620 1480 652"/></g><g class="on-ask"><path class="draw" pathLength="100" d="M1454 590C1452 552 1510 552 1508 590C1506 616 1480 612 1480 642"/><path d="M1480 664v1" stroke-width="7"/></g>' +
  '<g class="on-work"><path class="draw again" pathLength="100" d="M1416 636c18 0 30 -18 30 -38c0 -20 -18 -20 -18 2c0 22 12 36 28 36c18 0 30 -18 30 -38c0 -20 -18 -20 -18 2c0 22 12 36 28 36c18 0 30 -18 30 -38c0 -20 -18 -20 -18 2c0 22 12 36 34 36"/></g>' +
  '<g class="on-tool"><path class="draw again" pathLength="100" d="M1480 652H1434Q1420 652 1420 638V572Q1420 558 1434 558H1526Q1540 558 1540 572V638Q1540 652 1526 652H1480"/><path d="M1442 586L1458 602L1442 618"/><path class="caret" d="M1470 620H1494"/></g>' +
  '<g class="on-error"><path class="draw" pathLength="100" d="M1480 684C1468 660 1424 640 1430 604C1440 552 1530 560 1532 606C1532 650 1446 650 1452 598C1460 560 1512 580 1500 626C1480 656 1430 590 1470 572C1520 556 1546 620 1500 636C1456 646 1456 590 1490 588C1516 590 1504 620 1484 612"/></g>' + '</g></g>'

// The kitten at the yarn.
const RIGHT = `<g ${PEN} stroke-width="2" transform="translate(-399 -749.4) scale(1.4)">` +
  `<g transform="translate(316 862)"><g class="yarn"><path d="${YARN}"/></g></g>` +
  at(376, 812, 1, `<g class="fb kit"><path d="M118 62C142 58 146 34 132 28" /><path d="${LOAF}" fill="var(--bg)"/><path d="${HEAD}" fill="var(--bg)"/><g class="off-ask"><path d="M14 40q5 5 10 0M36 40q5 5 10 0"/></g><g class="on-ask"><path d="M19 38v4M41 38v4"/></g><path d="M27 47h6l-3 3zM6 70h-26"/></g>`) + '</g>'

export const oneLine = beside(COLORS, {
  ground: 'bg',
  left: LEFT,
  right: RIGHT,
  lift: GROUND,
  css: HOP + '.yarn{animation:roll 6s ease-in-out infinite alternate}@keyframes roll{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}.m-work .yarn,.m-tool .yarn{animation:spin 2.4s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}' +
  '.kit{transform-origin:50% 100%;animation:br 4s ease-in-out infinite alternate}@keyframes br{to{transform:scale(1.01,1.04)}}.draw{stroke-dasharray:100;animation:draw 1.2s cubic-bezier(.4,0,.2,1) 1 both}@keyframes draw{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}' +
  '.again{animation-duration:2.6s;animation-iteration-count:infinite;animation-direction:alternate}.caret{animation:caret 1.2s steps(1) infinite}@keyframes caret{50%{opacity:0}}' +
    // The line breaks up when something fails.
    '.m-error .line{stroke-dasharray:22 16}',
})
