# AGENTS.md — Catch a Brainbuzz project constraints

## Project summary

Catch a Brainbuzz is a one-screen study game for Gen Alpha students. A player answers a 10-question starter deck, catches a collectible Brainbuzz for each correct answer, and tries to out-score a local rival bot. It is a static site built from the *Catch a Brainbuzz* UI/UX prototype.

**Scope sentence:** Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one screen that quizzes them on a starter deck and lets them catch a collectible Brainbuzz for every correct answer.

## Instructions given to the agent

- Plan before writing files: propose the SPEC, the constraints, and 3–5 small issues.
- Cut anything that goes beyond the scope sentence.
- Keep the build to one afternoon of work.
- Ask before deciding anything the user did not specify.
- Then write the files and implement the smallest working version.

## Hard constraints

1. **Stack:** vanilla `index.html`, `style.css`, and `script.js`. No framework, no npm, no bundler, no TypeScript.
2. **No dependencies:** no CDN links, no external fonts, no icon libraries, no analytics, no third-party scripts. System fonts only.
3. **No secrets in the repo.** No API keys, tokens, passwords, or `.env` contents. `.env` stays gitignored even though v0.1 needs none.
4. **No backend:** no server logic, database, accounts, or network calls from the app. `localStorage` is the only persistence.
5. **No personal data:** do not collect, log, or transmit names, emails, or anything identifying. Storage keys stay `brainbuzz.caught.v1` and `brainbuzz.best.v1`.
6. **Keep changes small:** one issue → one branch → one PR. Prefer a focused diff over a rewrite.
7. **Explain commands before running them.** Say what a command does and why before executing it.
8. **Stay inside this repo.** Do not create folders or files elsewhere. Do not delete user work.
9. **Design freedom, content discipline.** The agent may polish colors, layout, typography, and interactions. Do not rewrite the scope, fabricated quiz answers, or user-provided copy without asking.
10. **Accessibility is non-negotiable:** real buttons, keyboard operation, visible focus, sufficient contrast, `prefers-reduced-motion` support, and a labelled feedback region.
11. **School-appropriate:** playful, meme-adjacent humor is welcome; profanity, slurs, gambling mechanics, and dark patterns are not.

## File map

```
index.html   intro, quiz, and results states in one page
style.css    prototype palette, responsive layout, motion-safe styles
script.js    deck + character data, round logic, localStorage, DOM rendering
README.md    scope sentence, run steps, how to play
SPEC.md      MVP scope, out-of-scope list, run and test instructions
AGENTS.md    this file
.gitignore   editor/OS junk, .env, node_modules (defensive)
```

If a change needs a new file, ask first.

## Code conventions

- Plain ES2019-compatible JavaScript in an IIFE; no modules, so `file://` also works.
- Render quiz text with `textContent`/`createElement`, never untrusted HTML.
- Keep the deck and character data at the top of `script.js` in one obvious place.
- Wrap `localStorage` reads and writes in `try/catch` so private mode and blocked storage do not crash the round.
- Name things for the domain: `round`, `caught`, `rival`, `buzz`, not generic `data1`.
- CSS custom properties for the palette; mobile-first and one breakpoint at 600 px.
- Comment only non-obvious decisions, not every line.

## Commands

Run the site locally:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. Stop with `Ctrl+C`. There is no build, test runner, or install step. Testing is the manual checklist in `SPEC.md`; explain that before claiming a change works.

## Definition of done

- [ ] The page loads with no console errors and no network requests after load.
- [ ] A full 10-question round is playable with mouse and keyboard.
- [ ] Correct and wrong answers both produce clear visual and announced feedback.
- [ ] Score, streak, rival score, and progress stay in sync.
- [ ] Caught creatures and personal best survive a reload.
- [ ] Results state shows win/tie/loss, collection, and replay.
- [ ] Layout works at 360 px and on desktop.
- [ ] Reduced-motion preference is respected.
- [ ] `README.md` and `SPEC.md` still match what the app actually does.

## Ask first before

- Adding a dependency, framework, build step, or external service.
- Adding accounts, a backend, analytics, or any data collection.
- Expanding the deck, characters, or features beyond v0.1.
- Changing the scope sentence, scoring rules, or storage keys.
- Renaming or deleting existing files.
