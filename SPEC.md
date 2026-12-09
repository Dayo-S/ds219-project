# SPEC.md — Catch a Brainbuzz v0.2 (full clickable demo)

> **Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one phone-sized screen that turns a 10-question lesson into a catch-and-collect round.**

## 1. Problem

Students like Olivia, the Gen Alpha persona from the UI/UX research, study by re-reading the same notes for hours and still cannot tell what stuck. Passive review is boring, gives no feedback, and loses to the short, high-stimulation games already on their phones. The result is wasted study time and academic burnout.

Catch a Brainbuzz borrows the collection-and-competition loop of games such as *Catch a Brainrot* and turns it into a quick, productive study round.

## 2. Target user

- **Primary:** Gen Alpha middle/high-school students (roughly ages 11–15) who already play Roblox, Blooket, and Kahoot and respond to collecting, streaks, and friendly competition.
- **Context:** a short break, a bus ride, or the last five minutes before a test.
- **Not for:** teachers managing classes, parents tracking grades, or anyone who needs real accounts and long-term analytics.

## 3. Prototype vision and demo scope

The Figma prototype shows a full mobile app: authentication, onboarding, four tabs (Home, Community, Lessons, Prizes), a lesson runner, a gift gacha, a prize store, friend profiles, steal raids, shields, a profile, a collection, and settings.

This repo implements that prototype as a **front-end-only clickable demo** with a full-width website layout: a persistent sidebar and page grids on desktop, and a bottom nav plus single-column cards on mobile. Every screen is reachable, the local economy works, and progress persists in one browser. Real accounts, a backend, and real social features are deliberately out of scope.

The earlier v0.1 one-screen quiz was replaced after the user explicitly chose the full clickable demo. The stack and accessibility constraints stayed the same.

## 4. What the demo does

### 4.1 Screens

| Screen | What it does |
|---|---|
| **Welcome / login** | Username and password fields, links to sign up and recovery. Any non-empty pair works. |
| **Sign up** | Display name, username, password (4+ characters). Creates the local profile. |
| **Forgot username / password** | Validates the field, then shows a demo-only success message. No email is sent. |
| **Tutorial** | One-time modal on the first successful sign-up/login, explaining study, gifts, and spending. |
| **Home** | Greeting, weekly goal, balance, current lesson cards, and top Brainbuzz. |
| **Lessons** | Catalog of the six lessons with best accuracy. |
| **Lesson runner** | 10 questions or matches, progress bar, correct count, answer feedback, leave confirmation, and a completion gift. |
| **Gift** | Pick one of three boxes after a lesson; shows the randomized outcome. |
| **Prizes** | Catch a creature, level up, or start a raid, with prices and disabled states when short on Brainbucks. |
| **Community** | Four seeded friends with level, top creature, and shield state. |
| **Friend profile** | Larger friend card, current lessons, top creature, shield status, and a raid button. |
| **Steal targets** | Target list for a raid with cost and shield warnings. |
| **Result** | Catch, level-up, blocked raid, successful steal, or empty raid outcome. |
| **Profile** | Avatar, display name, username, level, balance, top creature, lesson scores, and links to collection/settings/logout. |
| **Collection** | Owned creatures only, grouped by rarity, with a top-creature marker. |
| **Settings** | Notifications demo toggle, sound, dark mode, auto-save, help, and reset. |
| **Modal / toast** | Tutorial, help, leave confirmation, reset confirmation, and short status messages. |

### 4.2 Authentication boundary

- The login is a **demo**, not security. Any non-empty username and password are accepted.
- The password is never written to storage, logged, or transmitted. It is only checked for non-empty (login) or 4+ characters (sign-up).
- One local profile exists per browser. Signing up again keeps existing progress but replaces the display name and username.
- Logout clears the session but keeps progress and the last display name.
- **Reset demo data** in Settings removes the storage key and reloads the app.
- The display name and username are stored locally so the profile can work. They never leave the device.

### 4.3 Lessons and scoring

| Lesson | Format | Items |
|---|---|---|
| Basic Math | Multiple choice, four options | 10 questions |
| Science Pop | Multiple choice, four options | 10 questions |
| Division | Fill in the blank, numeric input | 10 questions |
| Word Power | Fill in the blank, word input | 10 questions |
| Multiplication | Matching equation to product | 2 boards × 5 pairs = 10 matches |
| World Explorer | Matching place or landform to its fact | 2 boards × 5 pairs = 10 matches |

- Each lesson pays `round(75 × accuracy ÷ 100)` Brainbucks. A perfect round pays 75; 9 out of 10 pays 68 (90% before rounding).
- Multiple choice and fill-in allow one attempt per question.
- Matching allows retries after a wrong pair; every wrong attempt counts as a mistake.
- Accuracy is `correct ÷ (correct + mistakes)`. It is rounded to a whole percent.
- The best accuracy per lesson is saved and shown on Home, Lessons, and Profile.
- The lesson progress bar fills across all 10 items. Leaving mid-round asks for confirmation and discards the round.
- Feedback is visual and announced through a polite status region. Focus moves to the primary next action.

### 4.4 Gifts, economy, and raids

| Event | Effect |
|---|---:|
| New profile | 25 Brainbucks, Level 1, No-Cap Cat |
| Finish a lesson | +0 to +75, scaled by accuracy (`round(75 × accuracy ÷ 100)`) |
| Gift: nothing (40%) | 0 |
| Gift: bonus (30%) | +50 Brainbucks |
| Gift: creature (30%) | One random creature; if it is a duplicate or all 12 are owned, +25 Brainbucks instead |
| Prizes: catch | −100 Brainbucks; one random creature; if it is a duplicate or all 12 are owned, +25 Brainbucks instead (net −75) |
| Prizes: level up | −150 Brainbucks; level +1 |
| Successful raid | −200 Brainbucks; one random unowned creature moves from the friend to the player |
| Blocked raid | 0 Brainbucks; shield blocks the steal |
| Empty raid | 0 Brainbucks; the friend has no creature you do not already own |

- A raid charges only when a creature is actually stolen.
- Shields are deterministic: Jake and Josephine are shielded; Martin and Kyle are not.
- Stolen creatures are removed from the friend's local collection and added to the player's.
- Friends never raid the player back; there is no asynchronous or real multiplayer.
- The weekly goal is 5 completed lessons. It resets when the local week changes and is a progress marker only.

### 4.5 Collectibles

There are 12 creatures across four rarities:

- **Common:** `no-cap-cat`, `bussin-berry`, `rizz-ray`, `sigma-slime`
- **Rare:** `rare-up-starfish`, `oozel-dolphin`, `noodle-rizz`
- **Ultra Rare:** `neon-cat`, `glitch-gremlin`, `mewing-moth`
- **Ultimate:** `aura-axolotl`, `chungus-cloud`

The collection shows **only owned creatures**, sorted Ultimate → Ultra Rare → Rare → Common. The highest-rarity owned creature is marked **Top**. Duplicate catches never add a second copy; they pay 25 Brainbucks instead.

### 4.6 Settings

- **Notifications:** demo-only stored toggle. No notification is ever sent.
- **Sound effects:** toggles short WebAudio chimes for correct/wrong answers.
- **Dark mode:** swaps the theme immediately and persists it.
- **Auto-save:** when off, routine game actions (lessons, gifts, purchases, raids) are not written. The toggle itself is force-saved, and changing another setting or logging out force-saves the current state too, including any progress made while off. A plain reload without one of those actions loses that progress.
- **Need help?** opens the rules modal.
- **Reset demo data** opens a confirmation dialog, clears `brainbuzz.demo.v1`, and reloads.

## 5. State and storage

One `localStorage` key: **`brainbuzz.demo.v1`**. The value is a JSON object:

```js
{
  user: { name, username } | null,
  lastUser: { name, username } | null, // keeps the display name after logout
  avatar: "🦊",
  brainbucks: 25,
  level: 1,
  caught: ["no-cap-cat"],
  bestScores: { "basic-math": 90 },
  weekly: 0,
  weekKey: "YYYY-MM-DD", // Monday of the current week
  settings: {
    notifications: true,
    sound: true,
    dark: false,
    autosave: true
  },
  onboarded: false,
  friends: [/* seeded local profiles */]
}
```

- **No password is stored.**
- Reads and writes are wrapped in `try/catch`; blocked or private storage degrades to an in-memory session.
- Unknown or malformed creature ids are filtered out on load.
- Friends are seeded on first load and stored locally so a stolen creature stays stolen after a reload.
- The key is deliberately a single key. The earlier v0.1 keys (`brainbuzz.caught.v1`, `brainbuzz.best.v1`) are obsolete because the full demo needs one coherent state object.

## 6. What the demo deliberately does not do

- No real authentication, accounts, sessions, password reset, or email. The auth screens are simulated.
- No backend, database, server logic, API calls, or cloud storage.
- No real friends, friend requests, chat, leaderboards, or multiplayer. Friends are local sample data.
- No cross-device sync or account recovery.
- No real push/local notifications.
- No custom decks, note upload, AI-generated questions, or teacher/parent dashboards.
- No payments, real currency, ads, analytics, tracking, or third-party scripts.
- No native mobile app; it is a responsive web page.
- No browser-history routing; use the in-app tabs and back buttons.
- No avatar upload; the avatar is a fixed emoji.
- No timers, lives, energy, loot boxes purchased with money, or other dark patterns.

## 7. User flow

1. The page opens on the welcome screen. App bar and tab bar are hidden.
2. The player logs in or signs up. First-time users see the tutorial.
3. Home shows the weekly goal, current lessons, balance, and top creature.
4. The player starts a lesson, answers 10 items, and gets feedback after each one.
5. Completing the lesson pays 0–75 Brainbucks based on accuracy and opens the gift screen.
6. The player picks one gift. The outcome is nothing, bonus Brainbucks, or a creature.
7. Home and the profile update immediately.
8. In Prizes, the player catches a creature, levels up, or starts a raid.
9. A raid either succeeds (charge 200, creature moves), is blocked by a shield (no charge), or finds nothing unowned (no charge).
10. Community shows updated friend collections; the player's collection shows the stolen creature.
11. Settings can change the theme, sound, and auto-save, or reset the demo.
12. Reloading restores the saved profile and progress.

## 8. Language and framework

- **Vanilla HTML, CSS, and JavaScript.** No framework, npm, bundler, TypeScript, or build step.
- **No dependencies or CDNs.** System font stack only; emoji come from the OS.
- **One page:** `index.html` is the app shell. `script.js` renders every screen into `#screen` with a small hash-free router.
- **Storage:** browser `localStorage` only, key `brainbuzz.demo.v1`.
- **Why:** the demo should run from a static file server or GitHub Pages with no setup. A framework would add cost without adding a user-facing feature.

## 9. How to run

Prerequisites: Python 3 (or any static file server) and a modern browser. Or Podman/Docker for the optional container run.

### Without a container

```bash
cd ds219-project
python -m http.server 8000
```

Open <http://localhost:8000>. Stop the server with `Ctrl+C`.

### With a container

```bash
cd ds219-project
podman build -t catch-a-brainbuzz .
podman run --rm -p 8000:8000 catch-a-brainbuzz
```

Docker works the same way with `docker` in place of `podman`.

### Settings

No environment variables are required, and `MODEL_URL` is not used because the app has no LLM/backend. In-app settings (notifications, sound, dark mode, auto-save) default to on/on/off/on and are stored in `brainbuzz.demo.v1`.

GitHub Pages (optional): push to `main`, then go to **Settings → Pages → Deploy from a branch → main / (root)**. No build configuration is needed.

## 10. How to test

Run the server and work through this checklist. Every applicable row should pass.

| # | Action | Expected result |
|---|--------|-----------------|
| 1 | Clear `localStorage` and reload | Welcome screen; app bar and tab bar hidden; no console errors |
| 2 | Press **Log In** with empty fields | Inline error appears and focus moves to the first empty field |
| 3 | Open **Sign up**, enter a 3-character password | Inline error says to use at least 4 characters |
| 4 | Sign up with valid fields | Tutorial opens; close it; Home shows the display name, 25 Brainbucks, Lv 1, weekly `0/5`, and a starter No-Cap Cat |
| 5 | Play Basic Math, answer 9 correctly and 1 wrong | Feedback is visible and announced; accuracy is 90%; balance gains 68; gift screen appears |
| 6 | Pick a gift | Outcome is nothing, +50, or a creature; a duplicate/all-owned creature pays +25 instead; Continue returns Home; weekly count increments |
| 7 | Play Division and submit a wrong number | Correct answer is shown; Next is focused; finishing the round pays a reduced amount |
| 8 | Play Multiplication; make one wrong pair, then finish both boards | Wrong message appears; board advances; accuracy and payout reflect the mistake; gift screen appears |
| 8b | Play Science Pop, Word Power, and World Explorer | Each new lesson runs its format and appears in the catalog with a saved best score |
| 9 | Open Prizes with enough balance | Catch (−100) and level up (−150) work and show a result screen; balance and level update; a duplicate/all-owned catch adds 25 back |
| 10 | Open Prizes with too little balance | Unaffordable buttons are disabled; earn-more actions still work |
| 11 | Open Community and a friend profile | Friend level, lessons, top creature, shield state, and raid button render |
| 12 | Raid Jake or Josephine | Result is **Steal blocked!**; balance does not change |
| 13 | Raid Martin or Kyle with 200+ Brainbucks | Result confirms the stolen creature; balance drops by 200; the creature leaves the friend and appears in the player's collection |
| 14 | Raid a friend whose unowned creatures are gone | Result is **Nothing to steal**; balance does not change |
| 15 | Open Profile → Collection | Only owned creatures appear, grouped by rarity, with one Top marker |
| 16 | Log out, then log back in with the same username | Progress, balance, level, collection, and display name are restored |
| 17 | Toggle dark mode, reload | Theme persists; contrast still passes |
| 18 | Turn auto-save off, earn Brainbucks, then reload without changing settings or logging out | Progress made while off is not saved; the auto-save setting itself persists |
| 19 | Open Help, the leave-lesson dialog, and Reset | Modal opens, Tab is trapped, Escape closes it, focus returns to the trigger where possible |
| 20 | Use Settings → Reset demo data | Confirmation dialog; confirming clears storage and returns to the welcome screen |
| 21 | Keyboard-only pass | Tab reaches every control; Enter/Space activates buttons; answer options, form fields, and Next are operable |
| 22 | Resize to 360 px width | No horizontal scrolling on Home, Community, Lessons, Prizes, Profile, Collection, Settings, lesson, gift, or result |
| 23 | Enable OS reduced motion | Background blobs and motion-heavy transitions stop; no information depends on animation |
| 24 | Watch the network panel and console after load | Only `index.html`, `style.css`, and `script.js` load; no console errors |
| 25 | Inspect `localStorage` | Only `brainbuzz.demo.v1`; no password anywhere in the value |

Lighthouse was last run manually on the welcome screen and on Home in light and dark mode: **Accessibility 100, Best Practices 100, SEO 100**. This is not wired into CI.

## 11. Design and accessibility requirements

- **Palette:** off-white paper `#fffdf7`, near-black ink `#1e1e1e`, purple `#ad46ff` / `#8200db`, pink `#fbcee9`, and yellow `#fdc700`. The prototype's chunky borders, hard shadows, and rounded cards are preserved.
- **Recognition over recall:** lesson tiles, lettered options, rarity labels, progress bars, and a collection that only shows owned creatures.
- **Low cognitive load:** one question or match board at a time, short feedback, and a single primary action.
- **Playful but school-appropriate:** meme-adjacent creature names and emoji; no profanity, slurs, gambling mechanics, or dark patterns.
- **Accessible:** semantic landmarks, real `<button>` elements, visible `:focus-visible` rings, a focus-trapped dialog, `aria-live` feedback, labelled progress bars, and reduced-motion support.
- **Responsive:** mobile-first with a 360 px layout. Below 900 px the sidebar and desktop grids collapse to a bottom nav and single-column cards; a 520 px breakpoint tightens spacing.
- **Themes:** light and dark, both contrast-checked.

## 12. Success criteria

- A first-time player can go from sign-up to a completed lesson and a gift in under three minutes without instructions.
- All screens and the whole economy are reachable with mouse and keyboard.
- A reload preserves the profile, collection, balance, level, and settings.
- The demo is honest about what is fake: auth, friends, raids, and notifications.
- The app runs from a clean clone by following only `README.md`.
- No network requests after the initial static assets, and no console errors.

## 13. Next (not this demo)

- A real backend with proper authentication, authorization, and privacy decisions.
- Real friend requests, asynchronous raids, and notifications.
- Custom decks, note upload, or teacher-approved question sets.
- More lessons, creatures, and rarity tiers.
- A shareable result card or opt-in leaderboard.
- Data export/import and a proper empty-state onboarding flow.
