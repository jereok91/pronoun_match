# Pronoun Match

A bilingual classroom game for English personal, possessive and object pronouns.
22 cards, 10 pairs, 2 wildcards. One or two players on a single screen.

**Live:** https://jereok91.github.io/pronoun_match/

## How it works

Each of the 10 sentences has one pronoun that fills its blank. The board is split into
three situation lanes — **School**, **Home**, **Friends** — and a sentence always lives in
the same lane as its pronoun, so spatial memory is also context memory.

- Flip two cards. If the pronoun fills the blank, you keep the pair and the grammar note
  explains why it fits (English + Spanish).
- If not, both cards flip back and the turn passes.
- **Extra Turn** flips again; **Lose a Pair** returns one of your pairs to the table.
- The first player to reach more of the 10 pairs wins.

The grammar map above the board tracks which pronoun families are still uncovered, and
every matched pair is annotated inside its own lane.

## Stack

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies.

```
index.html                 the page
style.css                  tokens (light + dark) and components
script.js                  card data and game logic
tests/content-parity.js    guard: content, tokens, theme and visibility contracts
design/system.md           design tokens — the source of truth
design/system.html         token and component reference board
design/pronoun-match/      design directions and the chosen artboard
odd/tasks/                 feature spec and evidence for the lane redesign
```

## Run it

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 4173
# http://127.0.0.1:4173/index.html
```

## Check it

```bash
node tests/content-parity.js
```

The guard fails if any sentence, pronoun, explanation, rule, example, table header or UI
string drifts, if a colour leaves `design/system.md`, or if the dark-theme and
reduced-motion contracts disappear.

## Editing the content

The 10 pairs live in the `PAIRS` array at the top of `script.js`. Each entry carries the
sentence (`s`, using `___` for the blank), the pronoun (`a`), its family (`type`), the
situation (`ctx`) and both explanations (`en`, `es`). The rules, examples and reference
table are plain markup in `index.html`.
