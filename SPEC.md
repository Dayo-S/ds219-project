# SPEC.md — Catch a Brainbuzz v0.1

> **Gen Alpha students waste time re-reading notes without checking what actually stuck. The smallest version is one screen that quizzes them on a starter deck and lets them catch a collectible Brainbuzz for every correct answer.**

## 1. Problem

Students like Olivia, the Gen Alpha persona from the UI/UX research, study by re-reading the same notes for hours and still cannot tell what stuck. Passive review is boring, gives no feedback, and loses to the short, high-stimulation games already on their phones. The result is wasted study time and academic burnout.

Catch a Brainbuzz borrows the collection-and-competition loop of games such as *Catch a Brainrot* and turns it into a quick, productive quiz round.

## 2. Target user

- **Primary:** Gen Alpha middle/high-school students (roughly ages 11–15) who already play Roblox, Blooket, and Kahoot and respond to collecting, streaks, and friendly competition.
- **Context:** a short break, a bus ride, or the last five minutes before a test. The round must be finishable in about two minutes.
- **Not for:** teachers managing classes, parents tracking grades, or anyone who needs accounts and long-term analytics.

## 3. What v0.1 does

Three features, no more:

1. **Play a 10-question round.** A built-in "Starter Mix" deck spans Math, Science, and Words. Each question has four options, one correct answer, and a one-line explanation shown after answering.
2. **Catch or get stolen from.** A correct answer catches that question's Brainbuzz (+10 points, streak +1). A wrong answer gives the rival +10, resets the streak, and shows the correct answer. The screen always shows score, streak, caught count, progress, and the rival's score.
3. **Keep a collection and a personal best.** Caught Brainbuzzes are saved in `localStorage` and displayed on the results screen as a 10-slot collection (`caught` vs `locked`). The best round score is saved and shown on later visits. The player can replay immediately.

## 4. What v0.1 does not do

- No accounts, sign-in, email, or profile.
- No real multiplayer, friend codes, or stealing between real players. "Rival Rizz" is a local bot.
- No custom decks, uploading notes, or AI-generated questions.
- No teacher dashboard, class rosters, grades, or analytics.
- No leaderboards, sharing cards, or social feeds.
- No backend, database, server logic, or API calls.
- No native mobile app; it is a responsive web page.
- No timers, lives, ads, purchases, or push notifications.

## 5. User flow

1. Page loads on the intro state: title, one-sentence pitch, and **Start the round**.
2. The quiz state shows the progress bar, lesson tag, rival score, question, and four answer buttons.
3. The player chooses an answer.
   - **Correct:** the chosen option turns green; the caught Brainbuzz appears with "You caught [name]!"; explanation and **Next question** show.
   - **Wrong:** the chosen option turns red, the correct option turns green; "Rival Rizz stole [name]!" appears with the correct answer and explanation.
4. **Next question** advances. On the last question the button reads **See results**.
5. The results state shows win/tie/loss against Rival Rizz, final score, personal best, the full collection grid, and **Play again**.
6. Reloading keeps the collection and best score.

## 6. Language and framework

- **Vanilla HTML, CSS, and JavaScript.** No framework, no build step, no bundler, no npm.
- **No dependencies or CDNs.** System font stack only. Everything is local.
- **Storage:** browser `localStorage` only. Keys: `brainbuzz.caught.v1` (array of character ids) and `brainbuzz.best.v1` (number). No personal data is collected.
- **Why:** the smallest version should be one screen that runs anywhere and can be hosted free on GitHub Pages. A framework would add setup cost without adding a user-facing feature.

## 7. How to run

Prerequisites: Python 3 (or any static file server) and a modern browser.

```bash
cd ds219-project
python -m http.server 8000
```

Open <http://localhost:8000>. Stop the server with `Ctrl+C`.

GitHub Pages (optional): push to `main`, then in the repo go to **Settings → Pages → Deploy from a branch → main / (root)**. No build configuration is needed.

## 8. How to test

Run the server and work through this checklist. Every row should pass.

| # | Action | Expected result |
|---|--------|-----------------|
| 1 | Clear `localStorage` (DevTools console: `localStorage.clear()`) and reload | Intro state, progress at 0, caught count `0/10`, Rival Rizz at 0 |
| 2 | Press Start | Question 1 appears with four options and a lesson tag (Math, Science, or Words) |
| 3 | Pick the correct answer | Option turns green, score +10, streak becomes 1, caught +1, feedback names the Brainbuzz, Next is focused |
| 4 | Pick a wrong answer | Chosen option turns red, correct option turns green, rival +10, streak resets to 0, correct answer and explanation show |
| 5 | Answer all 10 questions | Results show final score, rival score, win/tie/loss, personal best, 10 collection tiles, Play again |
| 6 | Reload the page | Caught count and personal best persist; the round itself starts over |
| 7 | Play again | New round, score reset, collection retained |
| 8 | Keyboard only: Tab / Enter | Options are reachable, answer with Enter, focus moves to Next, next question reachable without a mouse |
| 9 | Resize to 360 px wide | Options stack to one column; no horizontal scrolling; buttons remain tappable |
| 10 | Enable OS "reduce motion" | Floating background blobs stop; no essential information depends on animation |
| 11 | Watch the network/console | No requests after page load and no console errors |
| 12 | Inspect the deck data in `script.js` | 10 questions, 4 options each, answer index 0–3, every `buzz` id exists in `CHARACTERS` |

Data sanity can also be checked quickly in the browser console:

```js
// paste after the page loads
const { questions, characters } = window.BrainbuzzDebug;
questions.length === 10 &&
  questions.every(q => q.options.length === 4 && q.answer >= 0 && q.answer < 4) &&
  questions.every(q => characters.some(c => c.id === q.buzz))
```

## 9. Design and UX requirements

- **Palette:** deep plum/near-black base with hot pink `#ff3d9a`, prototype pink `#e579b8`, lavender `#c2b8dc`, blush `#ffd1d1`, and ice blue `#cfdfe8`. High saturation, high contrast.
- **Recognition over recall:** lesson tags, lettered options, a visible progress bar, and a collection grid that marks caught versus locked creatures.
- **Low cognitive load:** one question at a time, four options, short feedback, no menus or side panels.
- **Playful but school-appropriate:** meme-adjacent creature names and emoji, no profanity, no dark patterns, no pressure loops.
- **Accessible:** semantic landmarks, real `<button>` elements, visible `:focus-visible` rings, `aria-live="polite"` feedback, progressbar semantics, and reduced-motion support.
- **Responsive:** one column under 600 px, two-column answer grid above it.

## 10. Success criteria

- A first-time player can finish a round in under three minutes without instructions.
- The app runs from a clean clone by following only `README.md`.
- One person other than the author has played a full round.
- The scope sentence stays true: one screen, one job.

## 11. Next (not v0.1)

- A "steal" power-up that lets the player take back one stolen Brainbuzz.
- Custom decks pasted in by the student.
- A shareable results card or friend challenge code.
- A real leaderboard (would require a backend and explicit privacy decisions first).
