// Content and token parity guard. No dependencies, no runner: `node tests/content-parity.js`.
// Covers the frozen-content rule (S1), the token source (S3) and the always-visible
// reference sections (S5) of odd/tasks/situation-lanes.md.
const fs = require('fs');
const assert = require('assert');

const idx = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('style.css', 'utf8');
const js = fs.readFileSync('script.js', 'utf8');

const SENTENCES = [
  '___ am in the school library now.',
  'Luis is my classmate. ___ sits next to me.',
  'My parents work in a bank. ___ come home at six.',
  'This is ___ backpack. I bought it yesterday.',
  'Pedro lost ___ keys at the park.',
  'I bought this pencil, so it is ___.',
  'My brother and I painted this room. It is ___.',
  'Tom is my neighbor. I often help ___ with homework.',
  'Ms. Lopez is a great teacher. We thank ___ every day.',
  'My sister and I are late. Dad drives ___ to school.'
];
const PRONOUNS = ['I', 'he', 'they', 'my', 'his', 'mine', 'ours', 'him', 'her', 'us'];

// S1 · the 10 pairs are verbatim, in order, with both explanations
SENTENCES.forEach(s => assert(js.includes("s:'" + s + "'"), 'S1 sentence: ' + s));
PRONOUNS.forEach(a => assert(js.includes("a:'" + a + "'"), 'S1 pronoun: ' + a));
assert.strictEqual((js.match(/\n\s+en:'/g) || []).length, 10, 'S1 needs 10 `en` explanations');
assert.strictEqual((js.match(/\n\s+es:'/g) || []).length, 10, 'S1 needs 10 `es` explanations');
assert.strictEqual((idx.match(/<li>/g) || []).length, 14, 'S1 needs 7 English + 7 Spanish rules');
assert.strictEqual((idx.match(/class="item /g) || []).length, 4, 'S1 needs 4 examples');
assert.strictEqual((idx.match(/<th>/g) || []).length, 5, 'S1 needs 5 table headers');

// S1 · UI strings stay as they were
['Your turn: flip two cards.', 'Players', '1 player', '2 players', 'New game', 'Grammar note',
 'English', 'Español', 'I, he, they', 'my, his, mine, ours', 'him, her, us',
 'Extra Turn, Lose a Pair', 'Play again', 'Try again!', 'Match!'].forEach(t => {
  assert(idx.includes(t) || js.includes(t), 'S1 UI string: ' + t);
});

// S1 · institutional data of the submission stays in the header, verbatim
['Materia', 'NRC-1214-Inglés I', 'Actividad', 'MA Evaluación 3 y 4', 'Presentado por', 'Jeremias Pajaro']
  .forEach(t => assert(idx.includes(t), 'S1 institutional data: ' + t));
assert(/<header class="course"[\s\S]{0,400}NRC-1214/.test(idx), 'S1 institutional strip must lead the page');

// S5 · reference material never hidden behind a toggle
assert(!/<details|<summary|aria-expanded/.test(idx), 'S5 rules/examples/pairs must stay visible');
assert(idx.includes('class="grammap"') && idx.includes('id="board"') && idx.includes('id="note"'),
  'S5 grammar map, lanes and Grammar note must be on the play surface');

// S3 · every colour in the stylesheet is a system token (or the long-standing #fff on chips)
const TOKENS = new Set(['#eceff5','#ffffff','#1b2130','#5a6376','#d5dae5','#2f6fe4','#d9780a',
  '#168a5e','#c8362f','#7a3fd1','#27304a','#34406a','#12151d','#1d2230','#eef1f8','#a2abc0',
  '#323a50','#6b9bff','#f0a042','#3fc790','#ff7a72','#b690ff','#2c3556','#3a4670','#fff']);
(css.match(/#[0-9a-fA-F]{3,8}/g) || []).forEach(c => {
  assert(TOKENS.has(c.toLowerCase()), 'S3 colour outside design/system.md: ' + c);
});
assert(!/font-family:(?!var\()/.test(css), 'S3 font-family must come from a token');

// S3 · theme and motion contracts survive
assert(/@media \(prefers-color-scheme: dark\)/.test(css), 'S3 prefers-color-scheme block');
assert(/:root\[data-theme="dark"\]/.test(css), 'S3 explicit dark theme');
assert(/@media \(prefers-reduced-motion: reduce\)\{[^}]*\.card/.test(css), 'S3 reduced motion covers the flip');

console.log('content-parity ok');
