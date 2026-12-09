# AGENTS.md — Catch a Brainbuzz project constraints

## Project summary

Catch a Brainbuzz is a responsive, front-end study game for Gen Alpha students. A player creates a local demo profile, finishes 10-item lessons, earns Brainbucks, opens mystery gifts, catches collectible Brainbuzzes, and raids seeded friends. It implements the full *Catch a Brainbuzz* UI/UX prototype as a clickable demo, using a full-width website shell with a desktop sidebar and a mobile bottom nav.

Everything is static: one `index.html`, one stylesheet, one script. Auth, friends, raids, and notifications are simulated locally. There is no backend and no network traffic after the assets load.

**Scope sentence:** Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one phone-sized screen that turns a 10-question lesson into a catch-and-collect round.

**Scope history:** v0.1 was a one-screen quiz with a rival bot. After that build, the user explicitly chose the full clickable prototype demo (auth, four tabs, six lessons across three quiz formats, gift gacha, store, fake friends, raids, shields, profile, collection, settings). The full demo replaces v0.1; do not shrink it back without asking.

## Instructions given to the agent

- Plan before writing files: propose the SPEC, the constraints, and 3–5 small issues.
- Cut anything that goes beyond the scope sentence unless the user explicitly expands it.
- Keep the build to one afternoon of work per increment.
- Ask before deciding anything the user did not specify.
- Write the files and implement the smallest working version of the agreed scope.
- When the user expanded the scope to the full clickable demo, keep the same stack, accessibility bar, and no-backend/no-secrets rules.

## Hard constraints

1. **Stack:** vanilla `index.html`, `style.css`, and `script.js`. No framework, no npm, no bundler, no TypeScript.
2. **No dependencies:** no CDN links, no external fonts, no icon libraries, no analytics, no third-party scripts. System fonts only. Emoji are system-rendered.
3. **No secrets in the repo.** No API keys, tokens, real passwords, or `.env` contents. `.env` stays gitignored. Demo passwords are never stored or transmitted.
4. **No backend:** no server logic, database, real accounts, or network calls from the app. `localStorage` is the only persistence.
5. **No personal data leaving the device.** The demo stores the display name and username the player types in `localStorage` so the profile and login can work. It never stores the password and never logs, sends, or transmits names, emails, or anything identifying. The only storage key is `brainbuzz.demo.v1`. **Reset demo data** clears it.
6. **Keep changes small:** one issue → one branch → one PR. Prefer a focused diff over a rewrite. The one-time full-demo rebuild was an explicit user decision; future changes should still be small.
7. **Explain commands before running them.** Say what a command does and why before executing it.
8. **Stay inside this repo.** Do not create folders or files elsewhere. Do not delete user work.
9. **Design freedom, content discipline.** The agent may polish colors, layout, typography, motion, and interaction. Do not rewrite the scope, fabricated quiz answers, creature names, economy numbers, gift odds, friend seed data, or user-provided copy without asking.
10. **Accessibility is non-negotiable:** real buttons, keyboard operation, visible focus, sufficient contrast, `prefers-reduced-motion` support, labelled progress bars, a labelled feedback region, and a focus-trapped modal.
11. **School-appropriate:** playful, meme-adjacent humor is welcome; profanity, slurs, gambling mechanics, and dark patterns are not.
12. **Be honest about the demo boundary.** The UI must not imply real security, real friends, real notifications, or real payments. Keep the demo-only notes visible on auth, gifts, and settings.

## Demo auth boundary

- Login accepts any non-empty username/password. Sign-up requires a display name, username, and 4+ character password.
- The password is read from the field and discarded. It is never written to `localStorage`, the DOM after submission, a log, or a request.
- One local profile exists per browser. Signing up again keeps progress but replaces the profile name.
- Logout clears the session but keeps progress and the last display name.
- "Forgot username/password" is a simulated success message. No email exists.
- These rules are intentional. Do not add JWT, sessions, hashing, or a fake "secure" claim without asking.

## File map

```
index.html      one-page app shell: sidebar, app bar, screen, bottom nav, modal, toast, favicon
style.css       prototype palette, full-width layouts, all screens, light/dark themes, responsive and reduced-motion styles
script.js       data, state, router, auth, lessons, gifts, store, community, profile, settings
Containerfile   optional static-server container
.env.example    documents that no env vars are required (MODEL_URL not used)
README.md       scope sentence, prerequisites, run steps, usage example, economy, limitations
SPEC.md         full-demo scope, economy, state, out-of-scope list, manual test checklist
PRESENTATION.md 2-minute demo outline for the final checkpoint
.github/ISSUE_TEMPLATE/user-feedback.md  outside-tester feedback template
AGENTS.md       this file
.gitignore      editor/OS junk, .env, dependencies, build output
```

If a change needs a new file, ask first.

## Code conventions

- Plain ES2019-compatible JavaScript in an IIFE. No modules, no bundler, so `file://` also works.
- Keep the creature list, lesson decks, friend seed data, economy constants, and gift odds at the top of `script.js` in one obvious place.
- Use `esc()` for every interpolated value that can contain player input. Prefer `textContent`/`createElement` for new DOM; the existing template strings must stay escaped.
- Never put a password into storage, a template string, a toast, or the console.
- Wrap `localStorage` reads and writes in `try/catch` so private mode and blocked storage do not crash the app.
- Name things for the domain: `lessonRun`, `caught`, `brainbucks`, `friend`, `shield`, `giftOutcome`, not generic `data1`.
- CSS custom properties for the palette. Mobile-first, with desktop layouts at wide widths and a bottom-nav fallback below 900 px. Keep the 360 px layout solid.
- Every new screen needs a `CHROME` entry and a `ROUTES` entry, and must restore app bar/sidebar/bottom-nav visibility correctly.
- Every new control must be a real `<button>`, `<input>`, or link, with a visible `:focus-visible` style.
- Announce answer feedback with `role="status"`/`aria-live="polite"`. Keep progress bars labelled.
- Comment only non-obvious decisions, not every line.

## Commands

Run the site locally:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. Stop with `Ctrl+C`. There is no build, test runner, or install step. Testing is the manual checklist in `SPEC.md`; explain that before claiming a change works.

Optional container run (Podman/Docker must be running):

```bash
podman build -t catch-a-brainbuzz .
podman run --rm -p 8000:8000 catch-a-brainbuzz
```

If a command changes files, say what it does before running it.

## Definition of done

- [ ] The page loads with no console errors and no network requests after the static assets.
- [ ] Welcome → login/sign-up → tutorial → Home works with mouse and keyboard.
- [ ] All three lesson formats complete across the six-lesson catalog: multiple choice, fill in the blank, and matching (two boards).
- [ ] Correct, wrong, and matching-mistake feedback is clear visually and announced.
- [ ] Progress, correct count, accuracy, and best score stay in sync.
- [ ] A lesson pays 0–75 Brainbucks scaled by accuracy and opens the gift screen; the gift outcome is handled.
- [ ] Prizes catch/level-up work, with disabled states when short on Brainbucks.
- [ ] A shielded raid is blocked and costs nothing; a successful raid costs 200 and transfers a creature; an empty raid costs nothing.
- [ ] The collection shows owned creatures only, grouped by rarity, with one Top marker.
- [ ] Logout/login preserves progress and the display name; a reload preserves saved progress.
- [ ] Reset demo data clears storage and returns to welcome.
- [ ] Dark mode, sound, and auto-save toggles behave as documented.
- [ ] Layout works at 360 px and on desktop with no horizontal scrolling.
- [ ] Reduced-motion preference is respected; modal focus trap and Escape work.
- [ ] Lighthouse Accessibility, Best Practices, and SEO are 100 in a manual run.
- [ ] `localStorage` contains no password and only the `brainbuzz.demo.v1` key.
- [ ] `README.md` and `SPEC.md` still match what the app actually does.

## Ask first before

- Adding a dependency, framework, build step, or external service.
- Adding real accounts, a backend, analytics, tracking, or any data collection.
- Changing the scope sentence, economy numbers, gift odds, scoring rules, lesson content, creature roster, friend seed data, or storage key.
- Expanding beyond the clickable demo (real social features, custom decks, teacher tools, payments).
- Renaming or deleting existing files.
- Adding a debug API, a hidden reset button, or any shortcut that exposes private state.
