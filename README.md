# Catch a Brainbuzz

> **Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one phone-sized screen that turns a 10-question lesson into a catch-and-collect round.**

Catch a Brainbuzz is a front-end, mobile-style study game built from the *Catch a Brainbuzz* UI/UX prototype. Finish a lesson, earn Brainbucks, open a mystery gift, catch one of 12 collectible Brainbuzzes, and raid a friend's collection.

It is a self-contained demo: one local profile, fake friends, and no network calls after the page loads.

## Run it

You need Python 3 (or any static file server) and a browser. There is no install, build step, or account.

```bash
# from this folder
python -m http.server 8000
```

Open <http://localhost:8000>. Press `Ctrl+C` in the terminal to stop the server.

Opening `index.html` directly also works, but serving it on localhost is the supported path and keeps `localStorage` behavior consistent.

## Start the demo

1. Open the app and press **Sign up**.
2. Enter any display name, username, and a password of 4+ characters.
   The demo accepts it locally. **No password is ever stored or sent anywhere.**
3. Read the one-time tutorial, then pick a lesson on **Home** or **Lessons**.
4. Finish all 10 questions. You earn **+75 Brainbucks** and open one of three gifts.
5. Spend Brainbucks in **Prizes**: catch a creature (100), level up (150), or raid a friend (200).
6. Open **Community** to inspect friends, then raid an unshielded one.
7. Tap your profile chip to see your collection, settings, and logout.

Logging out keeps your progress and display name. Logging back in with the same username restores them. **Reset demo data** in Settings wipes everything.

## What is in the demo

- **Auth screens:** login, sign up, and fake password/username recovery.
- **Four tabs:** Home, Community, Lessons, Prizes.
- **Three quiz formats:** multiple choice (Basic Math), fill in the blank (Division), and matching (Multiplication, two boards of five pairs).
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
| Finish a lesson | **+75** |
| Start a new profile | **25** |
| Pick a gift: bonus outcome | **+50** |
| Gift when the creature is a duplicate or all 12 are owned | **+25** |
| Catch a random creature in Prizes | **−100** |
| Catch when the creature is a duplicate or all 12 are owned | **−100, then +25 back (net −75)** |
| Level up in Prizes | **−150** |
| Successful steal from a friend | **−200** |
| Blocked or empty raid | **0** |

Gift odds are 40% nothing, 30% bonus Brainbucks, and 30% a random creature. If you already own that creature (or already own all 12), the creature outcome pays +25 instead. Every lesson pays the full 75 even if some answers miss. Your best accuracy per lesson is saved.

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
├── index.html   # one page: app shell, phone frame, modal, toast
├── style.css    # prototype palette, screens, dark mode, responsive and reduced-motion styles
├── script.js    # data, state, router, lesson runner, gifts, store, community, settings
├── README.md    # this file
├── SPEC.md      # demo scope, economy, out-of-scope list, run/test instructions
├── AGENTS.md    # constraints and instructions given to the coding agent
└── .gitignore
```

There are no dependencies, CDN links, external fonts, or assets. Emoji are rendered by the system font.

## Storage and privacy

One key is used: `brainbuzz.demo.v1`. It stores the local profile, Brainbucks, level, caught creature ids, best lesson scores, weekly progress, settings, and the seeded friend list.

The display name and username you type are saved **on this device only** so the profile can work. They are never transmitted. The password is never stored. **Reset demo data** clears the key and reloads the app.

## Accessibility notes

- Semantic landmarks, real `<button>` elements, and a skip-free single-column tab order.
- Visible `:focus-visible` rings on every control.
- Feedback regions use `role="status"` and `aria-live="polite"`; progress bars expose values.
- The tutorial/help/reset dialog moves focus in, traps Tab, closes on Escape, and returns focus to the previously focused control.
- The app respects `prefers-reduced-motion`.
- Layout was checked at 360 px with no horizontal scrolling.
- Last manual Lighthouse run scored **100** for Accessibility, Best Practices, and SEO on the welcome screen and on Home in light and dark mode. This is a manual check, not a CI test.

## Docs

- [`SPEC.md`](SPEC.md) — what the demo does, the economy, what it deliberately leaves out, and the manual test checklist.
- [`AGENTS.md`](AGENTS.md) — the rules the coding agent worked under.

## Status

**v0.2 / full clickable demo.** All screens and social/economy features are implemented as a local front-end prototype. The next real step would be a backend with proper authentication and privacy decisions, not more local fake data.
