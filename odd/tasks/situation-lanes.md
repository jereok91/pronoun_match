# Situation lanes — port design/pronoun-match/03 to the real stack

Redesign Pronoun Match as three situation lanes (School / Home / Friends) in plain
HTML/CSS/JS, using `design/system.md` tokens. Content is frozen.

## Specs

- **S1** — Content and cards are not negotiable, it must be the original content; only UX/UI may change:
  > "importante el contedio y las tarejetas no se negosean el contenido si si debe ser el orginal solopodemos ajustar temas de ux ui"
  All 10 pairs (sentence, pronoun, `en`, `es`), both rule lists, the four examples, table
  headers, and the visible UI strings stay byte-identical to the current `index.html` +
  `script.js`.
- **S2** — No framework: stay on the project's vanilla `index.html` + `style.css` + `script.js`.
- **S3** — Colors, typography, spacing, radius and shadows come from `design/system.md`
  (`design/system.html` is the visual reference); the existing dark-mode and
  `prefers-reduced-motion` contracts keep working.
- **S4** — `design/pronoun-match/03-situation-lanes.html` is the visual spec, not a source to copy:
  map its parts onto the project's existing components (`.panel`, `.seg`, `.pl`, `.chip`,
  `.front`/`.back` card faces, `.two`, `.ex`, `.tblwrap`) instead of pasting artboard markup.
- **S5** — The pedagogical activity carries the whole task: the grammar map, the per-lane
  progress and the explanation stay on the play surface; the reference material
  (rules, examples, 10 pairs) remains visible, never hidden behind a toggle.
- **S6** — Report handoff progress with the `gentle_design` tool (`in_progress`, then
  `implemented` with a loopback `previewUrl`).

## Tasks

| ID | Spec | Route | Commit |
| --- | --- | --- | --- |
| T1 | S1, S4, S5 | inline — `index.html` restructure | blocked: repo has no commits |
| T2 | S3, S4 | inline — `style.css` rewrite on system tokens | blocked: repo has no commits |
| T3 | S1, S2, S3 | inline — `script.js` lane logic + held-card 3D fix | blocked: repo has no commits |
| T4 | S1..S5 | inline checks + independent verifier | blocked: repo has no commits |

Commit column is blocked on purpose: `git log` shows `master` with no commits, so a first
commit would sweep in files this task did not author. That decision belongs to the user.

## Log

- **L1** — "ayudame con este usa gentel disaing para mejorara este diseño y que yede todo super si ves presiso sin cambiar a un framewor dime a ver si es mas conveniente  revisar a ver que pasa. el tema es que uns actividad pedagogica debe sostener toda la tarea pero deb ver moderno creatibo dame opciones viuales alejadas de los proptotipos basicos de ia"
- **L2** — "importante el contedio y las tarejetas no se negosean el contenido si si debe ser el orginal solopodemos ajustar temas de ux ui"
- **L3** (implementation request) — "Implement the design artboard design/pronoun-match/03-situation-lanes.html … Implement it in the project's real stack. Use the artboard as the visual spec: map its parts to the project's existing components and styles, and do not copy the artboard HTML verbatim. Take colors, typography, spacing, radius and shadows from design/system.md, the project's token source."
- **L4** (evidence) — Browsers reproduce a pre-existing defect in the current build: a held pair shows the mirrored card back (`sA`) instead of the sentence and pronoun, because `opacity` on the rotating card flattens its 3D context. T3 fixes it; it is not a redesign of behavior.
- **L5** (verification) — Behavior checks through the public interface (`window.__game`), 15/15: match registers the pair, Grammar note, lane annotation, lane meter, global counter, turn passes; a failed pair flips back; Extra Turn keeps the turn and consumes the card; Lose a Pair returns a pair, removes its annotation and frees the cards; a full game reaches `10/10` with the game-over panel; 1-player mode hides Player 2. The two first failures of that driver were the driver waiting less than the lock window, not product defects: the same assertions pass once the driver waits for the unlocked state.
- **L6** (content parity) — `node tests/content-parity.js` fails the build if any sentence, pronoun, explanation, rule, example, header, UI string, palette token, theme block or reduced-motion rule drifts. Added as the project's first regression guard.
- **L7** (independent verification) — `gentle-ai-verify` over the diff: S1 pass with notes (legend became two nodes per family; matching numerals are derived, no new prose), S2 pass, S3 pass with notes, S4 pass (0 style blocks in `index.html`, 0 artboard-only classes, longest identical CSS run 2 lines), S5 pass (no `<details>`/`<summary>`/`aria-expanded`). Three real defects found and fixed: lost `perspective` (dead `.board{display:contents}`), family labels printed at 3.16:1 and 4.35:1, held bar at 6 px instead of the documented 8 px.
- **L8** (native review) — `gentle_review` assess reports `nativeReviewOutcome: unknown`: untracked files require an explicit declaration and `master` has no commits, so no candidate can be bound. No commit was made; the initial commit is the user's decision.
