/* Catch a Brainbuzz — one-screen study game.
   Vanilla JS, no dependencies, localStorage only. */
(function () {
  "use strict";

  var CHARACTERS = [
    { id: "rizz-ray", name: "Rizz Ray", emoji: "🐟", color: "#ff6fb5" },
    { id: "sigma-slime", name: "Sigma Slime", emoji: "🟢", color: "#b8ff3d" },
    { id: "mewing-moth", name: "Mewing Moth", emoji: "🦋", color: "#c2b8dc" },
    { id: "glitch-gremlin", name: "Glitch Gremlin", emoji: "👾", color: "#8b5cf6" },
    { id: "aura-orb", name: "Aura Orb", emoji: "🔮", color: "#bfe6f0" },
    { id: "noodle-rizz", name: "Noodle Rizz", emoji: "🍜", color: "#ffb26b" },
    { id: "bussin-berry", name: "Bussin Berry", emoji: "🍓", color: "#ff5c7a" },
    { id: "no-cap-cat", name: "No-Cap Cat", emoji: "🐱", color: "#ffd93d" },
    { id: "skibidi-sprout", name: "Skibidi Sprout", emoji: "🌱", color: "#7ee787" },
    { id: "chungus-cloud", name: "Chungus Cloud", emoji: "☁️", color: "#b7d8ff" }
  ];

  var MATH = "#ffd93d";
  var SCIENCE = "#bfe6f0";
  var WORDS = "#c2b8dc";

  var QUESTIONS = [
    {
      lesson: "Math",
      color: MATH,
      q: "What is 7 × 8?",
      options: ["48", "54", "56", "64"],
      answer: 2,
      why: "7 × 8 = 56. Split it: 7 × 5 = 35 and 7 × 3 = 21, then add 35 + 21.",
      buzz: "rizz-ray"
    },
    {
      lesson: "Science",
      color: SCIENCE,
      q: "Which gas do plants take in for photosynthesis?",
      options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
      answer: 1,
      why: "Plants take in carbon dioxide and give off oxygen.",
      buzz: "sigma-slime"
    },
    {
      lesson: "Words",
      color: WORDS,
      q: "Which word is a synonym for “brief”?",
      options: ["Lengthy", "Ancient", "Short", "Loud"],
      answer: 2,
      why: "Brief means short in time or length, so “short” is the closest match.",
      buzz: "mewing-moth"
    },
    {
      lesson: "Math",
      color: MATH,
      q: "Which number is prime?",
      options: ["21", "27", "29", "33"],
      answer: 2,
      why: "29 has only two factors, 1 and 29. The others are all divisible by 3.",
      buzz: "glitch-gremlin"
    },
    {
      lesson: "Science",
      color: SCIENCE,
      q: "Which organelle is called the powerhouse of the cell?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Vacuole"],
      answer: 2,
      why: "Mitochondria produce most of the cell's usable energy.",
      buzz: "aura-orb"
    },
    {
      lesson: "Words",
      color: WORDS,
      q: "Choose the correct word: “___ going to the game.”",
      options: ["Their", "There", "They're", "Theyre"],
      answer: 2,
      why: "“They're” is short for “they are.” “Their” shows possession and “there” is a place.",
      buzz: "noodle-rizz"
    },
    {
      lesson: "Math",
      color: MATH,
      q: "What is 25% of 80?",
      options: ["15", "20", "25", "40"],
      answer: 1,
      why: "25% is one quarter, and 80 ÷ 4 = 20.",
      buzz: "bussin-berry"
    },
    {
      lesson: "Science",
      color: SCIENCE,
      q: "At sea level, water boils at what temperature?",
      options: ["90 °C", "100 °C", "110 °C", "120 °C"],
      answer: 1,
      why: "At sea level water boils at 100 °C (212 °F).",
      buzz: "no-cap-cat"
    },
    {
      lesson: "Words",
      color: WORDS,
      q: "Which sentence uses a metaphor?",
      options: [
        "The classroom was a zoo.",
        "She ran quickly.",
        "The bell rang.",
        "He smiled warmly."
      ],
      answer: 0,
      why: "A metaphor says one thing is another. The classroom was not literally a zoo.",
      buzz: "skibidi-sprout"
    },
    {
      lesson: "Math",
      color: MATH,
      q: "What is the plural of “analysis”?",
      options: ["Analysises", "Analysi", "Analyses", "Analysis"],
      answer: 2,
      why: "Analysis becomes analyses, the same way crisis becomes crises.",
      buzz: "chungus-cloud"
    }
  ];

  var STORAGE = {
    caught: "brainbuzz.caught.v1",
    best: "brainbuzz.best.v1"
  };

  var TOTAL = QUESTIONS.length;
  var BY_ID = {};
  CHARACTERS.forEach(function (character) {
    BY_ID[character.id] = character;
  });
  var KNOWN_IDS = Object.keys(BY_ID);

  var els = {
    progress: document.getElementById("progress"),
    progressFill: document.getElementById("progressFill"),
    lessonTag: document.getElementById("lessonTag"),
    rivalScore: document.getElementById("rivalScore"),
    score: document.getElementById("score"),
    streak: document.getElementById("streak"),
    caughtCount: document.getElementById("caughtCount"),
    introView: document.getElementById("introView"),
    quizView: document.getElementById("quizView"),
    resultView: document.getElementById("resultView"),
    questionText: document.getElementById("questionText"),
    options: document.getElementById("options"),
    feedback: document.getElementById("feedback"),
    catchEmoji: document.getElementById("catchEmoji"),
    catchTitle: document.getElementById("catchTitle"),
    catchDetail: document.getElementById("catchDetail"),
    explain: document.getElementById("explain"),
    nextBtn: document.getElementById("nextBtn"),
    startBtn: document.getElementById("startBtn"),
    replayBtn: document.getElementById("replayBtn"),
    resultTitle: document.getElementById("resultTitle"),
    resultSummary: document.getElementById("resultSummary"),
    collection: document.getElementById("collection")
  };

  function loadJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      return JSON.parse(raw);
    } catch (error) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* Storage can be blocked (private mode); the round still works. */
    }
  }

  var storedCaught = loadJSON(STORAGE.caught, []);
  var caught = new Set(
    Array.isArray(storedCaught)
      ? storedCaught.filter(function (id) {
          return KNOWN_IDS.indexOf(id) !== -1;
        })
      : []
  );

  var storedBest = Number(loadJSON(STORAGE.best, 0));
  var best = Number.isFinite(storedBest) && storedBest > 0 ? storedBest : 0;

  var round = null;

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var swap = copy[i];
      copy[i] = copy[j];
      copy[j] = swap;
    }
    return copy;
  }

  function setView(name) {
    els.introView.hidden = name !== "intro";
    els.quizView.hidden = name !== "quiz";
    els.resultView.hidden = name !== "result";
  }

  function setProgress(done) {
    var percent = TOTAL === 0 ? 0 : Math.round((done / TOTAL) * 100);
    els.progressFill.style.width = percent + "%";
    els.progress.setAttribute("aria-valuemax", String(TOTAL));
    els.progress.setAttribute("aria-valuenow", String(done));
  }

  function updateHud() {
    els.score.textContent = round ? String(round.score) : "0";
    els.streak.textContent = round ? String(round.streak) : "0";
    els.caughtCount.textContent = caught.size + "/" + TOTAL;
    els.rivalScore.textContent = "Rival Rizz: " + (round ? round.rival : 0);
  }

  function renderCollection() {
    els.collection.textContent = "";
    CHARACTERS.forEach(function (character) {
      var owned = caught.has(character.id);
      var item = document.createElement("li");
      item.className = "buzz-tile" + (owned ? "" : " locked");
      item.style.setProperty("--tile", character.color);
      item.setAttribute(
        "aria-label",
        owned ? character.name + ", caught" : "Locked Brainbuzz"
      );

      var emoji = document.createElement("span");
      emoji.className = "buzz-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = owned ? character.emoji : "❓";

      var name = document.createElement("span");
      name.className = "buzz-name";
      name.textContent = owned ? character.name : "???";

      item.append(emoji, name);
      els.collection.append(item);
    });
  }

  function renderQuestion() {
    var question = QUESTIONS[round.order[round.index]];
    round.answered = false;

    els.lessonTag.textContent = question.lesson;
    els.lessonTag.style.background = question.color;
    els.questionText.textContent = question.q;
    els.feedback.hidden = true;
    els.options.textContent = "";

    question.options.forEach(function (label, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "option";

      var letter = document.createElement("span");
      letter.className = "option-letter";
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = "ABCD".charAt(index);

      var text = document.createElement("span");
      text.className = "option-text";
      text.textContent = label;

      button.append(letter, text);
      button.addEventListener("click", function () {
        chooseAnswer(index);
      });
      els.options.append(button);
    });

    setProgress(round.index);
    els.questionText.focus({ preventScroll: true });
  }

  function chooseAnswer(choice) {
    if (!round || round.answered) {
      return;
    }
    round.answered = true;

    var question = QUESTIONS[round.order[round.index]];
    var buzz = BY_ID[question.buzz];
    var correct = choice === question.answer;
    var buttons = els.options.querySelectorAll(".option");

    Array.prototype.forEach.call(buttons, function (button, index) {
      button.disabled = true;
      if (index === question.answer) {
        button.classList.add("correct");
      }
      if (index === choice && !correct) {
        button.classList.add("wrong");
      }
    });

    if (correct) {
      round.score += 10;
      round.streak += 1;
      caught.add(buzz.id);
      saveJSON(STORAGE.caught, Array.from(caught));
      els.catchTitle.textContent = "You caught " + buzz.name + "!";
      els.catchDetail.textContent = "+10 points. Added to your collection.";
    } else {
      round.rival += 10;
      round.streak = 0;
      els.catchTitle.textContent = "Rival Rizz stole " + buzz.name + "!";
      els.catchDetail.textContent =
        "The correct answer was “" + question.options[question.answer] + "”.";
    }

    if (round.score > best) {
      best = round.score;
      round.newBest = true;
      saveJSON(STORAGE.best, best);
    }

    els.catchEmoji.textContent = buzz.emoji;
    els.catchEmoji.style.background = buzz.color;
    els.explain.textContent = question.why;
    els.nextBtn.textContent =
      round.index === TOTAL - 1 ? "See results" : "Next question";

    updateHud();
    setProgress(round.index + 1);
    els.feedback.hidden = false;
    els.nextBtn.focus();
  }

  function finishRound() {
    var tied = round.score === round.rival;
    var won = round.score > round.rival;

    els.resultTitle.textContent = won
      ? "You beat Rival Rizz! 🏆"
      : tied
        ? "A tie with Rival Rizz. 🤝"
        : "Rival Rizz got the edge. 😤";

    els.resultSummary.textContent =
      "You " +
      round.score +
      " · Rival Rizz " +
      round.rival +
      ". Best round: " +
      best +
      (round.newBest ? " — new personal best!" : ".");

    setProgress(TOTAL);
    renderCollection();
    els.lessonTag.textContent = "Round complete";
    els.lessonTag.style.background = "";
    updateHud();
    setView("result");
    els.replayBtn.focus({ preventScroll: true });
  }

  function advance() {
    if (!round) {
      return;
    }
    round.index += 1;
    if (round.index >= TOTAL) {
      finishRound();
      return;
    }
    renderQuestion();
  }

  function startRound() {
    round = {
      order: shuffle(
        QUESTIONS.map(function (_, index) {
          return index;
        })
      ),
      index: 0,
      score: 0,
      rival: 0,
      streak: 0,
      answered: false,
      newBest: false
    };
    setView("quiz");
    updateHud();
    renderQuestion();
  }

  els.startBtn.addEventListener("click", startRound);
  els.replayBtn.addEventListener("click", startRound);
  els.nextBtn.addEventListener("click", advance);

  /* Debug handle for the manual data-sanity check in SPEC.md. */
  window.BrainbuzzDebug = { questions: QUESTIONS, characters: CHARACTERS };

  setProgress(0);
  updateHud();
  setView("intro");
})();
