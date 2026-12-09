# Catch a Brainbuzz

> **Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one phone-sized screen that turns a 10-question lesson into a catch-and-collect round.**

Catch a Brainbuzz is a responsive, front-end study game built from the *Catch a Brainbuzz* UI/UX prototype. It uses the full browser width on desktop, with a persistent sidebar and page grids, and falls back to a mobile bottom nav on small screens. Finish a lesson, earn Brainbucks, open a mystery gift, catch one of 12 collectible Brainbuzzes, and raid a friend's collection.

It is a self-contained demo: one local profile, fake friends, and no network calls after the page loads.

## Prerequisites

- Python 3 (for the no-container run) **or** Podman/Docker (for the container run)
- A modern browser (Chrome, Edge, Firefox, or Safari)

No Node, npm, build step, API key, or account is required.

## Run it

### Without a container (recommended)

```bash
# from this folder
python -m http.server 8000
```

Open <http://localhost:8000>. Press `Ctrl+C` in the terminal to stop the server.

Opening `index.html` directly also works, but serving it on localhost is the supported path and keeps `localStorage` behavior consistent.

### With a container (optional)

```bash
# build the image
podman build -t catch-a-brainbuzz .

# run it (then open http://localhost:8000)
podman run --rm -p 8000:8000 catch-a-brainbuzz
```

Docker works too (replace `podman` with `docker`). Stop with `Ctrl+C`.

## How to use it (example)

1. Open the app and press **Sign up**.
2. Enter any display name, username, and a password of 4+ characters.
   The demo accepts it locally. **No password is ever stored or sent anywhere.**
3. Read the one-time tutorial, then pick a lesson on **Home** or **Lessons**.
4. Finish all 10 questions. You earn **up to 75 Brainbucks** based on accuracy and open one of three gifts.
5. Spend Brainbucks in **Prizes**: catch a creature (100), level up (150), or raid a friend (200).
6. Open **Community** to inspect friends, then raid an unshielded one.
7. Tap your profile chip to see your collection, settings, and logout.

Logging out keeps your progress and display name. Logging back in with the same username restores them. **Reset demo data** in Settings wipes everything.

### Example input / output

- **Input:** Sign up as `Dayo` / `dayo` / `pass1234`, open **Basic Math**, answer 9 of 10 correctly.
- **Output:** Lesson result shows **90% accuracy** and awards **68 Brainbucks** (`round(75 × 0.9)`). The gift screen offers one of three mystery boxes; opening one gives either nothing, +50 Brainbucks, or a Brainbuzz. The Home/Profile balance and best-score ring update immediately.

## What is in the demo

- **Auth screens:** login, sign up, and fake password/username recovery.
- **Four tabs:** Home, Community, Lessons, Prizes, shown in a desktop sidebar and a mobile bottom nav.
- **Three quiz formats across six lessons:** multiple choice (Basic Math, Science Pop), fill in the blank (Division, Word Power), and matching (Multiplication, World Explorer; two boards of five pairs).
- **Mystery gift:** one pick from three boxes after each lesson.
- **Economy:** lesson payout, gift bonuses, catches, level-ups, and raids.
- **Community:** four seeded friends, top-creature previews, shields, and steal results.
- **Profile and collection:** level, balance, current lesson scores, and owned-only collection grouped by rarity.
- **Settings:** sound, dark mode, auto-save, help, and reset.
- **Persistence:** progress survives reloads in this browser.
- **Accessibility:** real buttons, keyboard operation, visible focus, live feedback, dialog focus handling, reduced-motion support, and a 360 px layout.

## Economy at a glance

| Action | Brainbucks |
|---|---:|
| Finish a lesson | **+0 to +75**, scaled by accuracy |
| Start a new profile | **25** |
| Pick a gift: bonus outcome | **+50** |
| Gift when the creature is a duplicate or all 12 are owned | **+25** |
| Catch a random creature in Prizes | **−100** |
| Catch when the creature is a duplicate or all 12 are owned | **−100, then +25 back (net −75)** |
| Level up in Prizes | **−150** |
| Successful steal from a friend | **−200** |
| Blocked or empty raid | **0** |

Gift odds are 40% nothing, 30% bonus Brainbucks, and 30% a random creature. If you already own that creature (or already own all 12), the creature outcome pays +25 instead. A lesson pays `round(75 × accuracy ÷ 100)` Brainbucks: a perfect round pays 75, and 9 out of 10 pays 68 (90% before rounding). Your best accuracy per lesson is saved.

The weekly goal on Home is 5 lessons. It resets at the start of a new week and is a progress marker only, not a bonus payout.

## Which creature is which

There are 12 Brainbuzzes across four rarities:

- **Common:** No-Cap Cat, Bussin Berry, Rizz Ray, Sigma Slime
- **Rare:** Rare-Up Starfish, Oozel Dolphin, Noodle Rizz
- **Ultra Rare:** Neon Cat, Glitch Gremlin, Mewing Moth
- **Ultimate:** Aura Axolotl, Chungus Cloud

A new profile starts with No-Cap Cat. The collection shows only creatures you own, sorted from Ultimate down to Common.

## What this demo does not do

- **The login is not real security.** Any non-empty username/password works, and the password is discarded. Do not use a real password.
- **There is no backend.** No server logic, database, API calls, email, or push notifications.
- **Friends are local sample data.** No real accounts, chat, leaderboards, or multiplayer. Raids happen against the seeded profiles on this device.
- **No cross-device sync.** Progress lives in this browser's `localStorage`.
- **No custom decks, file uploads, AI question generation, teacher dashboards, payments, ads, or analytics.**
- **No browser-history routing.** Use the in-app back buttons and tabs.

## What is in the repo

```
ds219-project/
├── index.html      # one page: app shell, sidebar, app bar, screen, bottom nav, modal, toast
├── style.css       # prototype palette, full-width layouts, dark mode, responsive and reduced-motion styles
├── script.js       # data, state, router, lesson runner, gifts, store, community, settings
├── Containerfile   # optional container run (static server)
├── .env.example    # no env vars required (MODEL_URL not used)
├── README.md       # this file
├── SPEC.md         # demo scope, economy, out-of-scope list, run/test instructions
├── PRESENTATION.md # 2-minute demo outline for the final checkpoint
├── AGENTS.md       # constraints and instructions given to the coding agent
├── .github/ISSUE_TEMPLATE/user-feedback.md
└── .gitignore
```

There are no dependencies, CDN links, external fonts, or assets. Emoji are rendered by the system font.

## Settings

There are no required environment variables and no `.env` setup. `MODEL_URL` is not used (this project does not call an LLM).

In-app settings (stored locally in `brainbuzz.demo.v1`):

| Setting | Default | Effect |
|---|---|---|
| Notifications | On (demo) | Demo-only toggle; no real notifications are sent |
| Sound effects | On | Plays short correct/wrong chimes |
| Dark mode | Off | Switches theme |
| Auto-save | On | Saves progress after actions; when off, routine progress is not written until a settings change/logout forces a save |

## Storage and privacy

One key is used: `brainbuzz.demo.v1`. It stores the local profile, Brainbucks, level, caught creature ids, best lesson scores, weekly progress, settings, and the seeded friend list.

The display name and username you type are saved **on this device only** so the profile can work. They are never transmitted. The password is never stored. **Reset demo data** clears the key and reloads the app.

## Accessibility notes

- Semantic landmarks, real `<button>` elements, and a logical tab order on desktop and mobile.
- Visible `:focus-visible` rings on every control.
- Feedback regions use `role="status"` and `aria-live="polite"`; progress bars expose values.
- The tutorial/help/reset dialog moves focus in, traps Tab, closes on Escape, and returns focus to the previously focused control.
- The app respects `prefers-reduced-motion`.
- Layout was checked at 360 px with no horizontal scrolling.
- Last manual Lighthouse run scored **100** for Accessibility, Best Practices, and SEO on the welcome screen and on Home in light and dark mode. This is a manual check, not a CI test.

## Outside testing

Use the **User feedback** issue template (`.github/ISSUE_TEMPLATE/user-feedback.md`) to record what someone else found after following this README:

1. Clone the repo into a fresh folder and run the no-container command above.
2. Ask the tester to sign up, play one lesson, and try one raid.
3. Open a GitHub issue from the **User feedback** template with what they tried, what happened, and what they expected.
4. Fix the problem on a branch, open a PR that says `Closes #<issue>`, or reply in the issue explaining why no change is needed.
5. Paste the issue/PR links into the Blackboard checkpoint form.

No outside tester has been recorded in the repo yet; this section is the workflow and the issue template is ready for that feedback.

## Docs

- [`SPEC.md`](SPEC.md) — what the demo does, the economy, what it deliberately leaves out, and the manual test checklist.
- [`PRESENTATION.md`](PRESENTATION.md) — a 2-minute demo outline for the final checkpoint.
- [`AGENTS.md`](AGENTS.md) — the rules the coding agent worked under.

## Course project checklist

| Checkpoint | What is in the repo |
|---|---|
| 1. Idea and plan | Scope sentence at the top, `SPEC.md`, `AGENTS.md` with constraints |
| 2. Repository structure | `README.md` with prerequisites/commands/usage/example, `Containerfile`, `.gitignore`, `.env.example`, organized source files |
| 3. It works | Manual test checklist in `SPEC.md`; run with `python -m http.server 8000` or the container |
| 3. Outside tester | Use the **User feedback** issue template; record the issue link in Blackboard |
| 4. Presentation | `PRESENTATION.md` outline and demo script |

## How this was built (agent use)

- **Agent:** OpenCode (CLI coding agent)
- **Model:** Big Pickle
- **Role:** planned the MVP, wrote the initial files, and implemented the revisions; I reviewed the output, directed the scope, and tested the result in a browser.
- **One planning prompt that shaped the project:**

> Turn this idea into a small, buildable project: "Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one phone-sized screen that turns a 10-question lesson into a catch-and-collect round." Ask me questions until the scope is clear, then write `README.md` (with the scope sentence at the top), `SPEC.md` (what the MVP does and does not do, how to run it, language/framework), and `AGENTS.md` (the constraints the coding agent must follow). Keep it to one afternoon of work, no backend, no secrets, and no dependencies.

## Status

**v0.2 / full clickable demo.** All screens and social/economy features are implemented as a local front-end prototype. The next real step would be a backend with proper authentication and privacy decisions, not more local fake data.
