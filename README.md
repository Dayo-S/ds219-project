# Catch a Brainbuzz

> **Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one screen that quizzes them on a starter deck and lets them catch a collectible Brainbuzz for every correct answer.**

Catch a Brainbuzz turns a study session into a two-minute catch-and-collect round. Answer a question, catch the creature tied to it, and try to out-score Rival Rizz. Miss one and the rival steals it.

Built from the *Catch a Brainbuzz* UI/UX prototype (Figma) and its design rationale about the Gen Alpha persona "Olivia."

## Run it

No install, no build step, no account. You need Python 3 (or any static file server) and a browser.

```bash
# from this folder
python -m http.server 8000
```

Open <http://localhost:8000>. Press `Ctrl+C` in the terminal to stop the server.

> Opening `index.html` by double-clicking mostly works, but serving it on localhost is the supported path and keeps `localStorage` behavior consistent.

## How to play

1. Press **Start the round**.
2. Read the question and pick one of four answers.
3. A correct answer catches that question's Brainbuzz (+10 points and a streak). A miss lets **Rival Rizz** steal it (+10 for the rival) and shows the right answer with a one-line explanation.
4. Finish all 10 questions to see your score, your collection, and your personal best.
5. Replay as often as you like. Caught Brainbuzzes and your best score stay in this browser.

There is no login, no timer, and no penalty for replaying.

## What is in the repo

```
ds219-project/
├── index.html   # one screen: intro, quiz, results states
├── style.css    # prototype-inspired theme, responsive + reduced-motion support
├── script.js    # quiz logic, catch/steal scoring, localStorage collection
├── README.md    # this file
├── SPEC.md      # MVP scope, stack, run/test instructions
├── AGENTS.md    # constraints and instructions given to the coding agent
└── .gitignore
```

## Docs

- [`SPEC.md`](SPEC.md) — what v0.1 does, what it deliberately does not do, how to run it, and how to test it.
- [`AGENTS.md`](AGENTS.md) — the rules the coding agent worked under.

## Status

**v0.1 / MVP.** One screen, one starter deck, one job: make a study round feel like catching something.

Not in v0.1: accounts, real multiplayer stealing, friend challenges, custom decks, leaderboards, teacher dashboards, or any backend. See `SPEC.md` for the full out-of-scope list and v0.2 ideas.

## Design notes

- High-saturation pink, lavender, blush, and ice blue on a dark plum base, pulled from the prototype palette.
- Lesson tags and color chunking so students navigate by recognition instead of reading every word.
- One question at a time and a visible progress bar to keep cognitive load low.
- Accessible by keyboard, with visible focus rings, an `aria-live` feedback region, and `prefers-reduced-motion` support.
- No tracking, no analytics, no network calls.
