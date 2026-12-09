/* Catch a Brainbuzz — full clickable demo.
   Vanilla JS, no dependencies, localStorage only. No network calls, no stored passwords. */
(function () {
  "use strict";

  var STORAGE_KEY = "brainbuzz.demo.v1";
  var LESSON_PAYOUT = 75;
  var WEEKLY_GOAL = 5;
  var COSTS = { catch: 100, level: 150, steal: 200 };
  var AUTH_ROUTES = { welcome: true, signup: true, forgot: true };

  var RARITY_ORDER = { Common: 0, Rare: 1, "Ultra Rare": 2, Ultimate: 3 };
  var RARITY_CLASS = {
    Common: "common",
    Rare: "rare",
    "Ultra Rare": "ultra",
    Ultimate: "ultimate"
  };

  var CREATURES = [
    { id: "no-cap-cat", name: "No-Cap Cat", emoji: "🐱", rarity: "Common" },
    { id: "bussin-berry", name: "Bussin Berry", emoji: "🍓", rarity: "Common" },
    { id: "rizz-ray", name: "Rizz Ray", emoji: "🐟", rarity: "Common" },
    { id: "sigma-slime", name: "Sigma Slime", emoji: "🟢", rarity: "Common" },
    { id: "rare-up-starfish", name: "Rare-Up Starfish", emoji: "⭐", rarity: "Rare" },
    { id: "oozel-dolphin", name: "Oozel Dolphin", emoji: "🐬", rarity: "Rare" },
    { id: "noodle-rizz", name: "Noodle Rizz", emoji: "🍜", rarity: "Rare" },
    { id: "neon-cat", name: "Neon Cat", emoji: "🐈‍⬛", rarity: "Ultra Rare" },
    { id: "glitch-gremlin", name: "Glitch Gremlin", emoji: "👾", rarity: "Ultra Rare" },
    { id: "mewing-moth", name: "Mewing Moth", emoji: "🦋", rarity: "Ultra Rare" },
    { id: "aura-axolotl", name: "Aura Axolotl", emoji: "🦎", rarity: "Ultimate" },
    { id: "chungus-cloud", name: "Chungus Cloud", emoji: "☁️", rarity: "Ultimate" }
  ];

  var LESSONS = [
    {
      id: "basic-math",
      title: "Basic Math",
      emoji: "➕",
      color: "#fdc700",
      grade: "Grade 1 Math",
      blurb: "Addition and subtraction warm-up.",
      format: "mc",
      questions: [
        { q: "20 + 3 =", options: ["21", "22", "23", "24"], answer: 2 },
        { q: "24 - 2 =", options: ["20", "22", "24", "26"], answer: 1 },
        { q: "35 + 4 =", options: ["38", "39", "40", "41"], answer: 1 },
        { q: "42 - 3 =", options: ["38", "39", "40", "41"], answer: 1 },
        { q: "29 + 5 =", options: ["33", "34", "35", "36"], answer: 1 },
        { q: "50 - 7 =", options: ["41", "42", "43", "44"], answer: 2 },
        { q: "18 + 6 =", options: ["22", "23", "24", "25"], answer: 2 },
        { q: "27 - 9 =", options: ["16", "17", "18", "19"], answer: 2 },
        { q: "14 + 8 =", options: ["20", "21", "22", "23"], answer: 2 },
        { q: "33 - 5 =", options: ["26", "27", "28", "29"], answer: 2 }
      ]
    },
    {
      id: "science-pop",
      title: "Science Pop",
      emoji: "🔬",
      color: "#b8ffb8",
      grade: "Grade 2 Science",
      blurb: "Quick facts about plants, space, and matter.",
      format: "mc",
      questions: [
        { q: "What do plants need to make food?", options: ["Moonlight", "Sunlight", "Wind only", "Sand"], answer: 1 },
        { q: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Venus", "Jupiter"], answer: 1 },
        { q: "Water freezes at what temperature?", options: ["0°C", "10°C", "50°C", "100°C"], answer: 0 },
        { q: "Which animal is a mammal?", options: ["Shark", "Frog", "Dolphin", "Lizard"], answer: 2 },
        { q: "What gas do humans breathe in to live?", options: ["Oxygen", "Helium", "Smoke", "Carbon dioxide"], answer: 0 },
        { q: "How many legs does an insect have?", options: ["4", "6", "8", "10"], answer: 1 },
        { q: "Which part of a plant takes in water?", options: ["Leaf", "Flower", "Root", "Seed"], answer: 2 },
        { q: "The Sun is a...", options: ["Planet", "Star", "Moon", "Comet"], answer: 1 },
        { q: "Which state of matter is ice?", options: ["Solid", "Liquid", "Gas", "Plasma"], answer: 0 },
        { q: "What do caterpillars become?", options: ["Beetles", "Butterflies", "Spiders", "Ants"], answer: 1 }
      ]
    },
    {
      id: "division",
      title: "Division",
      emoji: "➗",
      color: "#b8e6ff",
      grade: "Grade 1 Math",
      blurb: "Type the missing number in the blank.",
      format: "fill",
      questions: [
        { q: "6 / 2 =", answer: "3" },
        { q: "9 / 3 =", answer: "3" },
        { q: "8 / 4 =", answer: "2" },
        { q: "10 / 5 =", answer: "2" },
        { q: "12 / 3 =", answer: "4" },
        { q: "12 / 4 =", answer: "3" },
        { q: "15 / 5 =", answer: "3" },
        { q: "14 / 2 =", answer: "7" },
        { q: "18 / 6 =", answer: "3" },
        { q: "20 / 4 =", answer: "5" }
      ]
    },
    {
      id: "word-power",
      title: "Word Power",
      emoji: "📝",
      color: "#ffd6a5",
      grade: "Grade 2 ELA",
      blurb: "Fill in the missing word or punctuation.",
      format: "fill",
      questions: [
        { q: "The opposite of hot is", answer: "cold" },
        { q: "A baby cat is called a", answer: "kitten" },
        { q: "The opposite of day is", answer: "night" },
        { q: "I ___ to school yesterday. (go)", answer: "went" },
        { q: "The plural of book is", answer: "books" },
        { q: "An ___ is a fruit that keeps the doctor away.", answer: "apple" },
        { q: "The opposite of big is", answer: "small" },
        { q: "She ___ running fast. (is/are)", answer: "is" },
        { q: "The color of grass is", answer: "green" },
        { q: "We use a ___ to write. (pencil/plate)", answer: "pencil" }
      ]
    },
    {
      id: "multiplication",
      title: "Multiplication",
      emoji: "✖️",
      color: "#fbcee9",
      grade: "Grade 1 Math",
      blurb: "Match each equation to its answer.",
      format: "match",
      boards: [
        {
          pairs: [
            { left: "2×3", right: "6" },
            { left: "5×2", right: "10" },
            { left: "1×6", right: "6" },
            { left: "2×4", right: "8" },
            { left: "3×3", right: "9" }
          ]
        },
        {
          pairs: [
            { left: "3×4", right: "12" },
            { left: "2×6", right: "12" },
            { left: "5×3", right: "15" },
            { left: "4×2", right: "8" },
            { left: "2×7", right: "14" }
          ]
        }
      ]
    },
    {
      id: "world-explorer",
      title: "World Explorer",
      emoji: "🌍",
      color: "#c7d2fe",
      grade: "Grade 2 Geography",
      blurb: "Match places and facts from around the world.",
      format: "match",
      boards: [
        {
          pairs: [
            { left: "France", right: "Paris" },
            { left: "Japan", right: "Tokyo" },
            { left: "Egypt", right: "Cairo" },
            { left: "Brazil", right: "Brasilia" },
            { left: "Kenya", right: "Nairobi" }
          ]
        },
        {
          pairs: [
            { left: "Ocean", right: "Salt water" },
            { left: "Desert", right: "Very dry" },
            { left: "Mountain", right: "Very high" },
            { left: "Forest", right: "Many trees" },
            { left: "Island", right: "Land in water" }
          ]
        }
      ]
    }
  ];

  function seedFriends() {
    return [
      { id: "jake", name: "Jake", avatar: "🐸", level: 12, shield: true, lessons: ["basic-math", "division"], buzzes: ["neon-cat", "rare-up-starfish"] },
      { id: "martin", name: "Martin", avatar: "🦊", level: 9, shield: false, lessons: ["multiplication"], buzzes: ["oozel-dolphin", "no-cap-cat"] },
      { id: "kyle", name: "Kyle", avatar: "🐼", level: 14, shield: false, lessons: ["division", "multiplication"], buzzes: ["glitch-gremlin", "noodle-rizz"] },
      { id: "josephine", name: "Josephine", avatar: "🦄", level: 11, shield: true, lessons: ["basic-math"], buzzes: ["aura-axolotl", "bussin-berry"] }
    ];
  }

  function byId(id) {
    for (var i = 0; i < CREATURES.length; i += 1) {
      if (CREATURES[i].id === id) return CREATURES[i];
    }
    return null;
  }

  function bestOf(ids) {
    var owned = (ids || []).map(byId).filter(Boolean);
    owned.sort(function (a, b) { return RARITY_ORDER[b.rarity] - RARITY_ORDER[a.rarity]; });
    return owned[0] || null;
  }

  function topCreature() {
    return bestOf(state.caught);
  }

  function lessonById(id) {
    for (var i = 0; i < LESSONS.length; i += 1) {
      if (LESSONS[i].id === id) return LESSONS[i];
    }
    return null;
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function shuffleIdx(n) {
    var order = [];
    for (var i = 0; i < n; i += 1) order.push(i);
    for (var j = order.length - 1; j > 0; j -= 1) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = order[j];
      order[j] = order[k];
      order[k] = tmp;
    }
    return order;
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function norm(value) {
    return String(value == null ? "" : value).trim().toLowerCase();
  }

  function money(n) {
    return Number(n || 0).toLocaleString("en-US");
  }

  function rarityClass(rarity) {
    return "rarity-" + (RARITY_CLASS[rarity] || "common");
  }

  function currentWeekKey() {
    var d = new Date();
    var day = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - day);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function freshState() {
    return {
      user: null,
      lastUser: null,
      avatar: "🦊",
      brainbucks: 25,
      level: 1,
      caught: ["no-cap-cat"],
      bestScores: {},
      weekly: 0,
      weekKey: currentWeekKey(),
      settings: { notifications: true, sound: true, dark: false, autosave: true },
      onboarded: false,
      friends: seedFriends()
    };
  }

  function loadState() {
    var base = freshState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;
      var merged = Object.assign(base, parsed);
      merged.settings = Object.assign(freshState().settings, parsed.settings || {});
      merged.caught = Array.isArray(parsed.caught) ? parsed.caught.filter(function (id) { return byId(id); }) : base.caught;
      merged.caught = merged.caught.filter(function (id, i, list) { return list.indexOf(id) === i; });
      merged.bestScores = parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {};
      merged.friends = Array.isArray(parsed.friends) && parsed.friends.length ? parsed.friends : seedFriends();
      merged.friends = merged.friends.map(function (friend) {
        return {
          id: String(friend.id || "friend"),
          name: String(friend.name || "Friend"),
          avatar: friend.avatar || "🙂",
          level: Number(friend.level) || 1,
          shield: Boolean(friend.shield),
          lessons: Array.isArray(friend.lessons) ? friend.lessons : [],
          buzzes: Array.isArray(friend.buzzes) ? friend.buzzes.filter(function (id) { return byId(id); }) : []
        };
      });
      merged.brainbucks = Number.isFinite(Number(merged.brainbucks)) ? Number(merged.brainbucks) : 25;
      merged.level = Number.isFinite(Number(merged.level)) ? Number(merged.level) : 1;
      merged.weekly = Number.isFinite(Number(merged.weekly)) ? Number(merged.weekly) : 0;
      merged.onboarded = Boolean(merged.onboarded);
      return merged;
    } catch (err) {
      return base;
    }
  }

  function save(force) {
    if (!force && !state.settings.autosave) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* Private mode or blocked storage: keep playing in memory. */
    }
  }

  var state = loadState();

  var screen = document.getElementById("screen");
  var appbar = document.getElementById("appbar");
  var tabbar = document.getElementById("tabbar");
  var sidebar = document.getElementById("sidebar");
  var sideWeekly = document.getElementById("sideWeekly");
  var sideWeeklyBar = document.getElementById("sideWeeklyBar");
  var sideWeeklyText = document.getElementById("sideWeeklyText");
  var sideLevel = document.getElementById("sideLevel");
  var profileChip = document.getElementById("profileChip");
  var balanceValue = document.getElementById("balanceValue");
  var profileName = document.getElementById("profileName");
  var profileLevel = document.getElementById("profileLevel");
  var profileAvatar = document.getElementById("profileAvatar");
  var modalBackdrop = document.getElementById("modalBackdrop");
  var modalTitle = document.getElementById("modalTitle");
  var modalBody = document.getElementById("modalBody");
  var modalClose = document.getElementById("modalClose");
  var toast = document.getElementById("toast");

  var currentRoute = "welcome";
  var currentParams = {};
  var lessonRun = null;
  var toastTimer = null;
  var lastFocus = null;
  var audioCtx = null;

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.settings.dark ? "dark" : "light");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.settings.dark ? "#141018" : "#ad46ff");
  }

  function applyWeeklyReset() {
    var key = currentWeekKey();
    if (state.weekKey !== key) {
      state.weekKey = key;
      state.weekly = 0;
      save();
    }
  }

  function saveSettings() {
    save(true);
  }

  function syncTopbar() {
    balanceValue.textContent = money(state.brainbucks);
    profileName.textContent = state.user ? state.user.name : "Player";
    profileLevel.textContent = "Lv " + state.level;
    profileAvatar.textContent = state.avatar;
    var goal = Math.min(state.weekly, WEEKLY_GOAL);
    if (sideWeekly) sideWeekly.textContent = goal + "/" + WEEKLY_GOAL + " lessons";
    if (sideWeeklyBar) sideWeeklyBar.style.width = Math.round((goal / WEEKLY_GOAL) * 100) + "%";
    if (sideWeeklyText) {
      sideWeeklyText.textContent = state.weekly >= WEEKLY_GOAL
        ? "Weekly goal crushed. Keep the streak going."
        : "Finish " + (WEEKLY_GOAL - state.weekly) + " more lesson" + (WEEKLY_GOAL - state.weekly === 1 ? "" : "s") + " this week.";
    }
    if (sideLevel) sideLevel.textContent = "Lv " + state.level;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  function openModal(options) {
    modalTitle.textContent = options.title || "";
    modalBody.innerHTML = options.body || "";
    modalClose.textContent = options.actionText || "Got it";
    lastFocus = document.activeElement;
    modalBackdrop.hidden = false;
    modalClose.focus();
  }

  function closeModal(restoreFocus) {
    modalBackdrop.hidden = true;
    if (restoreFocus !== false && lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
    lastFocus = null;
  }

  function beep(ok) {
    if (!state.settings.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = audioCtx || new Ctx();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      var now = audioCtx.currentTime;
      osc.type = "sine";
      osc.frequency.value = ok ? 740 : 200;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch (err) {
      /* Audio is a nice-to-have. */
    }
  }

  var CHROME = {
    welcome: { bar: false, nav: null },
    signup: { bar: false, nav: null },
    forgot: { bar: false, nav: null },
    home: { bar: true, nav: "home" },
    community: { bar: true, nav: "community" },
    friend: { bar: true, nav: "community" },
    lessons: { bar: true, nav: "lessons" },
    prizes: { bar: true, nav: "prizes" },
    profile: { bar: true, nav: "home" },
    collection: { bar: true, nav: "home" },
    settings: { bar: true, nav: null },
    lesson: { bar: false, nav: null },
    gift: { bar: false, nav: null },
    steal: { bar: true, nav: "prizes" },
    result: { bar: true, nav: null }
  };

  function updateChrome() {
    var chrome = CHROME[currentRoute] || { bar: false, nav: null };
    var authed = !!state.user;
    var authRoute = !!AUTH_ROUTES[currentRoute];
    appbar.hidden = !authed || !chrome.bar;
    tabbar.hidden = !authed || !chrome.nav;
    sidebar.hidden = !authed || authRoute;
    screen.classList.toggle("auth-screen", authRoute);
    var buttons = document.querySelectorAll("#tabbar [data-nav], #sidebar [data-nav]");
    for (var i = 0; i < buttons.length; i += 1) {
      if (chrome.nav && buttons[i].getAttribute("data-nav") === chrome.nav) {
        buttons[i].setAttribute("aria-current", "page");
      } else {
        buttons[i].removeAttribute("aria-current");
      }
    }
  }

  function go(route, params) {
    if (!state.user && !AUTH_ROUTES[route]) route = "welcome";
    if (lessonRun && route !== "lesson" && route !== "gift") lessonRun = null;
    if (!modalBackdrop.hidden) closeModal(false);
    currentRoute = route;
    currentParams = params || {};
    render();
  }

  function render() {
    if (!state.user && !AUTH_ROUTES[currentRoute]) currentRoute = "welcome";
    applyWeeklyReset();
    updateChrome();
    syncTopbar();
    screen.scrollTop = 0;
    screen.focus({ preventScroll: true });
    var renderRoute = ROUTES[currentRoute] || ROUTES.welcome;
    renderRoute(currentParams);
  }

  var ROUTES = {
    welcome: renderWelcome,
    signup: renderSignup,
    forgot: renderForgot,
    home: renderHome,
    community: renderCommunity,
    friend: renderFriend,
    lessons: renderLessons,
    prizes: renderPrizes,
    profile: renderProfile,
    collection: renderCollection,
    settings: renderSettings,
    lesson: renderLesson,
    gift: renderGift,
    steal: renderSteal,
    result: renderResult
  };

  function tutorialHTML(name) {
    return '' +
      '<p>You are in, <strong>' + esc(name) + '</strong>. Here is the loop:</p>' +
      '<ol>' +
      '<li><strong>Study:</strong> finish a 10-question lesson to earn <strong>up to 75 Brainbucks</strong>, scaled by your accuracy.</li>' +
      '<li><strong>Catch:</strong> open one of three mystery gifts. You might get nothing, bonus Brainbucks, or a Brainbuzz.</li>' +
      '<li><strong>Compete:</strong> spend Brainbucks on creatures, levels, or raids. A shield blocks a steal.</li>' +
      '</ol>' +
      '<p class="fine">Demo: progress is saved in this browser only. No accounts, no passwords stored, no network calls.</p>';
  }

  function helpHTML() {
    return '' +
      '<p><strong>Earn:</strong> finish all 10 questions in a lesson. Your payout scales with accuracy: 9 out of 10 earns 90% of the 75 Brainbucks.</p>' +
      '<p><strong>Gift:</strong> pick one mystery box. Outcomes are random: nothing, +50 Brainbucks, or a new Brainbuzz.</p>' +
      '<p><strong>Spend:</strong> catch a random Brainbuzz for 100, level up for 150, or raid a friend for 200.</p>' +
      '<p><strong>Shields:</strong> a shielded friend blocks the raid. You are only charged when a steal succeeds.</p>' +
      '<p><strong>Collect:</strong> your collection shows only Brainbuzzes you own, sorted by rarity.</p>' +
      '<p class="fine">This is a front-end demo. Friends and their collections are local sample data.</p>';
  }

  function authHeroHTML() {
    return '' +
      '<div class="auth-hero">' +
        '<div class="auth-hero-top">' +
          '<span class="brand-mark xl" aria-hidden="true">🧠</span>' +
          '<p class="eyebrow">Welcome to Catch a Brainbuzz</p>' +
        '</div>' +
        '<h2>Dive into exciting lessons and collect ultra-rare Brainbuzzes.</h2>' +
        '<p>Finish 10-question rounds, earn Brainbucks, and open mystery gifts. Watch out&mdash;friends can raid your collection, so save up for a shield.</p>' +
        '<div class="auth-chip-row" aria-hidden="true">' +
          '<span class="auth-chip">10-question lessons</span>' +
          '<span class="auth-chip">12 Brainbuzzes</span>' +
          '<span class="auth-chip">Local demo</span>' +
        '</div>' +
        '<div class="auth-bubbles" aria-hidden="true">' +
          '<span class="auth-bubble bubble-a">🦊</span>' +
          '<span class="auth-bubble bubble-b">🎁</span>' +
          '<span class="auth-bubble bubble-c">🐱</span>' +
          '<span class="auth-bubble bubble-d">⭐</span>' +
        '</div>' +
        '<div class="auth-hero-stats">' +
          '<div><strong>+75</strong><span>max per lesson</span></div>' +
          '<div><strong>12</strong><span>Brainbuzzes to collect</span></div>' +
          '<div><strong>4</strong><span>demo friends to raid</span></div>' +
        '</div>' +
      '</div>';
  }

  function authShell(panelHTML) {
    return '<div class="page auth-page"><section class="auth">' + authHeroHTML() + '<div class="auth-panel">' + panelHTML + '</div></section></div>';
  }

  function maybeShowTutorial() {
    if (!state.user || state.onboarded) return;
    state.onboarded = true;
    save(true);
    openModal({
      title: "Welcome to Catch a Brainbuzz!",
      body: tutorialHTML(state.user.name),
      actionText: "Let's go"
    });
  }

  function showFormError(el, message) {
    el.textContent = message;
    el.hidden = false;
  }

  function renderWelcome() {
    screen.innerHTML = authShell('' +
      '<div class="auth-logo" aria-hidden="true">🧠</div>' +
      '<h1>Catch a Brainbuzz</h1>' +
      '<p class="auth-sub">Turn study time into a catch-and-collect adventure.</p>' +
      '<form id="loginForm" novalidate>' +
      '<div class="field"><label for="loginUser">Username</label><input id="loginUser" name="username" autocomplete="username" required></div>' +
      '<div class="field"><label for="loginPass">Password</label><input id="loginPass" name="password" type="password" autocomplete="current-password" required></div>' +
      '<p class="form-error" id="loginError" role="alert" hidden></p>' +
      '<button class="btn btn-primary btn-block" type="submit">Log In</button>' +
      '</form>' +
      '<div class="auth-links">' +
      '<button class="link-btn" type="button" data-go="forgot" data-mode="password">Forgot password?</button>' +
      '<button class="link-btn" type="button" data-go="forgot" data-mode="username">Forgot username?</button>' +
      '<button class="link-btn" type="button" data-go="signup">Sign up</button>' +
      '</div>' +
      '<p class="fine">Demo login: any username and password work. Nothing is sent anywhere, and the password is never stored.</p>');

    var form = document.getElementById("loginForm");
    var error = document.getElementById("loginError");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var userInput = document.getElementById("loginUser");
      var passInput = document.getElementById("loginPass");
      var username = userInput.value.trim();
      var password = passInput.value;
      if (!username || !password) {
        showFormError(error, "Enter a username and password to continue.");
        (!username ? userInput : passInput).focus();
        return;
      }
      var previous = state.lastUser || state.user;
      var sameUser = previous && previous.username && previous.username.toLowerCase() === username.toLowerCase();
      state.user = { name: sameUser ? previous.name : username, username: username };
      state.lastUser = state.user;
      state.avatar = state.avatar || "🦊";
      save(true);
      go("home");
      maybeShowTutorial();
    });

    bindAuthLinks();
  }

  function renderSignup() {
    screen.innerHTML = authShell('' +
      '<div class="auth-logo" aria-hidden="true">🧠</div>' +
      '<h1>Join Brainbuzz!</h1>' +
      '<p class="auth-sub">Create a demo profile and start catching.</p>' +
      '<form id="signupForm" novalidate>' +
      '<div class="field"><label for="signupName">Display name</label><input id="signupName" name="name" autocomplete="nickname" required></div>' +
      '<div class="field"><label for="signupUser">Username</label><input id="signupUser" name="username" autocomplete="username" required></div>' +
      '<div class="field"><label for="signupPass">Password</label><input id="signupPass" name="password" type="password" autocomplete="new-password" required></div>' +
      '<p class="form-error" id="signupError" role="alert" hidden></p>' +
      '<button class="btn btn-primary btn-block" type="submit">Create account</button>' +
      '</form>' +
      '<div class="auth-links"><button class="link-btn" type="button" data-go="welcome">Back to log in</button></div>' +
      '<p class="fine">Demo only: the password is checked for length but never saved. One local profile lives in this browser.</p>');

    var form = document.getElementById("signupForm");
    var error = document.getElementById("signupError");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameInput = document.getElementById("signupName");
      var userInput = document.getElementById("signupUser");
      var passInput = document.getElementById("signupPass");
      var display = nameInput.value.trim();
      var username = userInput.value.trim();
      var password = passInput.value;
      if (!display || !username || !password) {
        showFormError(error, "Fill in a display name, username, and password.");
        (!display ? nameInput : (!username ? userInput : passInput)).focus();
        return;
      }
      if (password.length < 4) {
        showFormError(error, "Use at least 4 characters for the demo password.");
        passInput.focus();
        return;
      }
      state.user = { name: display, username: username };
      state.lastUser = state.user;
      state.avatar = state.avatar || "🦊";
      save(true);
      go("home");
      maybeShowTutorial();
    });

    bindAuthLinks();
  }

  function bindAuthLinks() {
    var links = screen.querySelectorAll("[data-go]");
    for (var i = 0; i < links.length; i += 1) {
      links[i].addEventListener("click", function () {
        go(this.getAttribute("data-go"), { mode: this.getAttribute("data-mode") });
      });
    }
  }

  function renderForgot(params) {
    var mode = params && params.mode === "username" ? "username" : "password";
    var title = mode === "username" ? "Forgot your username?" : "Forgot your password?";
    var blurb = mode === "username"
      ? "Enter the username or email you used and we will pretend to send a reminder."
      : "Enter your username or email and we will pretend to send a reset link.";

    screen.innerHTML = authShell('' +
      '<div class="auth-logo" aria-hidden="true">🧠</div>' +
      '<h1>' + title + '</h1>' +
      '<p class="auth-sub">' + blurb + '</p>' +
      '<form id="forgotForm" novalidate>' +
      '<div class="field"><label for="forgotInput">Username or email</label><input id="forgotInput" autocomplete="username" required></div>' +
      '<p class="form-error" id="forgotError" role="alert" hidden></p>' +
      '<button class="btn btn-primary btn-block" type="submit">Send reset</button>' +
      '</form>' +
      '<div id="forgotSuccess" class="feedback good" role="status" hidden>' +
      '<p class="feedback-title">Demo only</p>' +
      '<p>No email is sent. Go back and log in with any password.</p>' +
      '</div>' +
      '<div class="auth-links"><button class="link-btn" type="button" data-go="welcome">Back to log in</button></div>');

    var form = document.getElementById("forgotForm");
    var input = document.getElementById("forgotInput");
    var error = document.getElementById("forgotError");
    var success = document.getElementById("forgotSuccess");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!input.value.trim()) {
        showFormError(error, "Enter a username or email first.");
        input.focus();
        return;
      }
      form.hidden = true;
      success.hidden = false;
      success.setAttribute("tabindex", "-1");
      success.focus();
    });

    bindAuthLinks();
  }

  function lessonCardHTML(lesson) {
    var pct = Number(state.bestScores[lesson.id]) || 0;
    return '<button class="lesson-card" type="button" data-lesson="' + lesson.id + '" style="--tile:' + lesson.color + '">' +
      '<span class="lesson-icon" aria-hidden="true">' + lesson.emoji + '</span>' +
      '<span class="lesson-copy"><strong>' + lesson.title + '</strong><small>' + lesson.grade + ' · ' + lesson.blurb + '</small></span>' +
      '<span class="lesson-pct">' + (pct ? pct + '%' : 'New') + '<small>' + (pct ? 'best' : 'start') + '</small></span>' +
      '</button>';
  }

  function creatureCardHTML(creature, opts) {
    opts = opts || {};
    return '<div class="buzz-card">' +
      (opts.top ? '<span class="tag tag-top">★ Top</span>' : '') +
      '<span class="buzz-art" aria-hidden="true">' + creature.emoji + '</span>' +
      '<span class="buzz-name">' + esc(creature.name) + '</span>' +
      '<span class="rarity ' + rarityClass(creature.rarity) + '">' + creature.rarity + '</span>' +
      '</div>';
  }

  function bindLessonCards() {
    var cards = screen.querySelectorAll("[data-lesson]");
    for (var i = 0; i < cards.length; i += 1) {
      cards[i].addEventListener("click", function () {
        startLesson(this.getAttribute("data-lesson"));
      });
    }
  }

  function renderHome() {
    var hour = new Date().getHours();
    var greeting = hour < 12 ? "Good morning" : (hour < 18 ? "Good afternoon" : "Good evening");
    var done = state.weekly;
    var pct = Math.min(100, Math.round((done / WEEKLY_GOAL) * 100));
    var remaining = Math.max(0, WEEKLY_GOAL - done);
    var top = topCreature();
    var topCard = top
      ? '<section class="card top-buzz">' +
          '<p class="eyebrow">Top Brainbuzz</p>' +
          '<div class="top-buzz-main"><span class="buzz-art" aria-hidden="true">' + top.emoji + '</span><div><h2>' + esc(top.name) + '</h2><p>' + top.rarity + ' · your highest rarity catch</p></div></div>' +
          '<button class="btn btn-soft btn-block" type="button" id="homeCollection">View collection</button>' +
        '</section>'
      : '<section class="card top-buzz">' +
          '<p class="eyebrow">Top Brainbuzz</p>' +
          '<div class="top-buzz-main"><span class="buzz-art" aria-hidden="true">🥚</span><div><h2>No Brainbuzz yet</h2><p>Finish a lesson and open a gift to catch one.</p></div></div>' +
          '<button class="btn btn-soft btn-block" type="button" id="homeCollection">View collection</button>' +
        '</section>';

    screen.innerHTML = '' +
      '<div class="page home-page">' +
        '<header class="home-hero">' +
          '<div class="home-hero-copy">' +
            '<p class="eyebrow">' + greeting + '</p>' +
            '<h1>Hey, <span class="highlight">' + esc(state.user.name) + '</span>!</h1>' +
            '<p class="home-lede">Ready for a quick round? Finish a 10-question lesson, earn Brainbucks, and open a mystery gift.</p>' +
            '<div class="hero-actions">' +
              '<button class="btn btn-primary" type="button" id="homeStart">Start a lesson</button>' +
              '<button class="btn btn-soft" type="button" id="homePrizes">Spend Brainbucks</button>' +
            '</div>' +
            '<div class="hero-stats">' +
              '<span class="stat-pill">🪙 <strong>' + money(state.brainbucks) + '</strong> Brainbucks</span>' +
              '<span class="stat-pill">🏆 <strong>' + state.level + '</strong> Level</span>' +
              '<span class="stat-pill">🧠 <strong>' + state.caught.length + '</strong> Brainbuzzes</span>' +
            '</div>' +
          '</div>' +
          '<div class="home-hero-art" aria-hidden="true">' +
            '<span class="hero-bubble bubble-1">+75</span>' +
            '<span class="hero-bubble bubble-2">🪙</span>' +
            '<span class="hero-mascot">🧠</span>' +
            '<span class="hero-bubble bubble-3">🎁</span>' +
          '</div>' +
        '</header>' +
        '<div class="home-grid">' +
          '<div class="home-main">' +
            '<section class="card weekly">' +
              '<div class="weekly-top"><h2>Weekly progress</h2><span class="weekly-count">' + done + '/' + WEEKLY_GOAL + '</span></div>' +
              '<div class="bar" role="progressbar" aria-label="Weekly lesson goal" aria-valuemin="0" aria-valuemax="' + WEEKLY_GOAL + '" aria-valuenow="' + Math.min(done, WEEKLY_GOAL) + '"><span style="width:' + pct + '%"></span></div>' +
              '<p>' + (remaining ? 'Finish ' + remaining + ' more lesson' + (remaining === 1 ? '' : 's') + ' this week to hit the goal.' : 'Weekly goal smashed. Keep going for bragging rights.') + ' You have ' + money(state.brainbucks) + ' Brainbucks.</p>' +
            '</section>' +
            '<div class="section-head"><h2>Current lessons</h2><button class="link-btn" type="button" id="seeAll">See all</button></div>' +
            '<div class="lesson-list">' + LESSONS.map(lessonCardHTML).join('') + '</div>' +
          '</div>' +
          '<aside class="home-side">' +
            topCard +
            '<section class="card quick-card">' +
              '<p class="eyebrow">Next move</p>' +
              '<h2>Catch something rare</h2>' +
              '<p>Open a mystery gift after a lesson, or raid a friend for their top Brainbuzz.</p>' +
              '<div class="quick-actions">' +
                '<button class="btn btn-primary btn-block" type="button" id="homeCatch">Open prizes</button>' +
                '<button class="btn btn-soft btn-block" type="button" id="homeCommunity">Visit community</button>' +
              '</div>' +
            '</section>' +
          '</aside>' +
        '</div>' +
      '</div>';

    bindLessonCards();
    document.getElementById("seeAll").addEventListener("click", function () { go("lessons"); });
    document.getElementById("homeStart").addEventListener("click", function () { go("lessons"); });
    document.getElementById("homePrizes").addEventListener("click", function () { go("prizes"); });
    document.getElementById("homeCatch").addEventListener("click", function () { go("prizes"); });
    document.getElementById("homeCommunity").addEventListener("click", function () { go("community"); });
    var homeCollection = document.getElementById("homeCollection");
    if (homeCollection) homeCollection.addEventListener("click", function () { go("collection"); });
  }

  function renderLessons() {
    var formatLabel = { mc: "Multiple choice", fill: "Fill in the blank", match: "Matching" };
    var cards = LESSONS.map(function (lesson) {
      var pct = Number(state.bestScores[lesson.id]) || 0;
      return '<article class="card catalog-card" style="--tile:' + lesson.color + '">' +
        '<div class="catalog-top">' +
          '<span class="catalog-icon" aria-hidden="true">' + lesson.emoji + '</span>' +
          '<div class="ring" style="--pct:' + pct + '" role="img" aria-label="' + pct + ' percent best score"><span>' + pct + '%</span></div>' +
        '</div>' +
        '<p class="catalog-meta">' + lesson.grade + ' · ' + (formatLabel[lesson.format] || "Lesson") + '</p>' +
        '<h2>' + lesson.title + '</h2>' +
        '<p>' + lesson.blurb + '</p>' +
        '<button class="btn btn-primary" type="button" data-lesson="' + lesson.id + '">' + (pct ? 'Practice again' : 'Start lesson') + '</button>' +
        '</article>';
    }).join('');

    screen.innerHTML = '' +
      '<div class="page lessons-page">' +
        '<div class="page-head">' +
          '<p class="eyebrow">Pick a topic</p>' +
          '<h1>Lessons</h1>' +
          '<p class="muted">Ten questions per round. Multiple choice, fill in the blank, and matching. Every finished lesson pays up to 75 Brainbucks, scaled by your accuracy.</p>' +
        '</div>' +
        '<div class="catalog">' + cards + '</div>' +
        '<p class="fine">Your best accuracy is saved per lesson. A perfect round pays the full 75; 9 out of 10 pays 90%.</p>' +
      '</div>';

    bindLessonCards();
  }

  function startLesson(id) {
    var lesson = lessonById(id);
    if (!lesson) return;
    var boardSize = lesson.format === "match" ? lesson.boards[0].pairs.length : 0;
    lessonRun = {
      lesson: lesson,
      index: 0,
      correct: 0,
      mistakes: 0,
      answered: false,
      feedback: null,
      board: 0,
      matched: [],
      matchedRight: [],
      matchedTotal: 0,
      selectedLeft: null,
      rightOrder: lesson.format === "match" ? shuffleIdx(boardSize) : [],
      rewarded: false,
      giftOutcome: null,
      scorePct: 0,
      payout: 0
    };
    go("lesson");
  }

  function confirmLeaveLesson() {
    openModal({
      title: "Leave this lesson?",
      body: '<p>Your answers in this round will not count. You can start again any time.</p><button class="btn btn-danger btn-block" id="confirmLeave" type="button">Leave lesson</button>',
      actionText: "Keep studying"
    });
    document.getElementById("confirmLeave").addEventListener("click", function () {
      lessonRun = null;
      closeModal(false);
      go("lessons");
    });
  }

  function renderLesson() {
    if (!lessonRun) {
      go("lessons");
      return;
    }
    var run = lessonRun;
    var lesson = run.lesson;
    var isMatch = lesson.format === "match";
    var totalDone = isMatch ? run.matchedTotal : run.index + (run.answered ? 1 : 0);
    var shown = isMatch ? run.matchedTotal : run.index + 1;
    var label = isMatch ? "Matches" : "Question";

    screen.innerHTML = '' +
      '<div class="page lesson-page">' +
        '<div class="lesson-layout">' +
          '<aside class="card lesson-side">' +
            '<button class="icon-btn" id="lessonBack" type="button" aria-label="Leave lesson">←</button>' +
            '<p class="eyebrow">Now studying</p>' +
            '<h1>' + lesson.title + '</h1>' +
            '<div class="progress-row"><span>' + label + ' ' + shown + '/10</span><span>' + run.correct + ' correct</span></div>' +
            '<div class="bar" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="10" aria-valuenow="' + totalDone + '"><span style="width:' + (totalDone * 10) + '%"></span></div>' +
            '<p class="fine">' + (isMatch ? 'Pick an equation, then its answer.' : 'Pick one answer. Feedback appears right away.') + '</p>' +
          '</aside>' +
          '<div class="lesson-main" id="lessonBody"></div>' +
        '</div>' +
      '</div>';

    document.getElementById("lessonBack").addEventListener("click", confirmLeaveLesson);
    var body = document.getElementById("lessonBody");
    if (isMatch) renderMatch(body);
    else if (lesson.format === "fill") renderFill(body);
    else renderMc(body);
  }

  function feedbackHTML() {
    var run = lessonRun;
    if (!run || !run.feedback) return "";
    var f = run.feedback;
    var q = run.lesson.questions[run.index];
    var last = run.index === run.lesson.questions.length - 1;
    var title = f.ok ? "Correct! 🎉" : "Not quite.";
    var detail = f.ok
      ? (f.kind === "fill" ? "Yes — " + q.q + " " + q.answer + "." : "You got it. Keep the streak going.")
      : "The correct answer is " + (f.kind === "mc" ? q.options[q.answer] : q.answer) + ".";
    return '<div class="feedback ' + (f.ok ? 'good' : 'bad') + '" role="status" aria-live="polite">' +
      '<p class="feedback-title">' + title + '</p>' +
      '<p>' + detail + '</p>' +
      '<button class="btn btn-primary" id="nextBtn" type="button">' + (last ? "See results" : "Next question") + '</button>' +
      '</div>';
  }

  function bindLessonFeedback() {
    var next = document.getElementById("nextBtn");
    if (next) {
      next.addEventListener("click", advanceLesson);
      next.focus();
    }
  }

  function answerMc(index) {
    var run = lessonRun;
    if (!run || run.answered) return;
    var q = run.lesson.questions[run.index];
    run.answered = true;
    var ok = index === q.answer;
    run.feedback = { kind: "mc", ok: ok, chosen: index };
    if (ok) { run.correct += 1; beep(true); } else { run.mistakes += 1; beep(false); }
    render();
  }

  function renderMc(body) {
    var run = lessonRun;
    var q = run.lesson.questions[run.index];
    var options = q.options.map(function (opt, i) {
      var cls = "option";
      var disabled = "";
      if (run.answered) {
        disabled = " disabled";
        if (i === q.answer) cls += " correct";
        else if (run.feedback && run.feedback.chosen === i) cls += " wrong";
      }
      return '<button class="' + cls + '" type="button" data-opt="' + i + '"' + disabled + '>' +
        '<span class="option-letter" aria-hidden="true">' + "ABCD".charAt(i) + '</span><span>' + opt + '</span>' +
        '</button>';
    }).join('');

    body.innerHTML = '<div class="card">' +
      '<p class="eyebrow">' + run.lesson.title + '</p>' +
      '<h2 class="question" id="questionText" tabindex="-1">' + q.q + '</h2>' +
      '<div class="options">' + options + '</div>' +
      feedbackHTML() +
      '</div>';

    var optionButtons = body.querySelectorAll("[data-opt]");
    for (var i = 0; i < optionButtons.length; i += 1) {
      if (!run.answered) {
        optionButtons[i].addEventListener("click", function () {
          answerMc(Number(this.getAttribute("data-opt")));
        });
      }
    }
    if (run.answered) bindLessonFeedback();
    else {
      var question = document.getElementById("questionText");
      if (question) question.focus({ preventScroll: true });
    }
  }

  function renderFill(body) {
    var run = lessonRun;
    var q = run.lesson.questions[run.index];
    var value = run.answered && run.feedback ? esc(run.feedback.value) : "";
    var numeric = /^-?\d+(\.\d+)?$/.test(String(q.answer).trim());
    body.innerHTML = '<div class="card">' +
      '<p class="eyebrow">' + run.lesson.title + '</p>' +
      '<h2 class="question" id="questionText" tabindex="-1">' + q.q + '</h2>' +
      '<form class="fill-form" id="fillForm" novalidate>' +
      '<label class="sr-only" for="fillAnswer">Your answer</label>' +
      '<input id="fillAnswer" type="text"' + (numeric ? ' inputmode="numeric"' : ' inputmode="text" autocapitalize="none" spellcheck="false"') + ' autocomplete="off" autocorrect="off" value="' + value + '"' + (run.answered ? ' disabled' : '') + '>' +
      '<button class="btn btn-primary" type="submit"' + (run.answered ? ' disabled' : '') + '>Submit</button>' +
      '</form>' +
      feedbackHTML() +
      '</div>';

    if (run.answered) {
      bindLessonFeedback();
      return;
    }

    var form = document.getElementById("fillForm");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = document.getElementById("fillAnswer");
      var raw = input.value.trim();
      if (!raw) {
        input.focus();
        return;
      }
      var ok = numeric ? Number(raw) === Number(q.answer) : norm(raw) === norm(q.answer);
      run.answered = true;
      run.feedback = { kind: "fill", ok: ok, value: raw };
      if (ok) { run.correct += 1; beep(true); } else { run.mistakes += 1; beep(false); }
      render();
    });
    document.getElementById("fillAnswer").focus({ preventScroll: true });
  }

  function matchFeedbackHTML(board, complete) {
    if (!complete) return "";
    var run = lessonRun;
    var last = run.board === run.lesson.boards.length - 1;
    var mistakeText = run.mistakes
      ? run.mistakes + ' mistake' + (run.mistakes === 1 ? '' : 's') + ' so far.'
      : 'No mistakes so far.';
    return '<div class="feedback good" role="status" aria-live="polite">' +
      '<p class="feedback-title">Board cleared! ✅</p>' +
      '<p>You matched all ' + board.pairs.length + ' pairs. ' + mistakeText + '</p>' +
      '<button class="btn btn-primary" id="nextBtn" type="button">' + (last ? 'See results' : 'Next board') + '</button>' +
      '</div>';
  }

  function renderMatch(body) {
    var run = lessonRun;
    var board = run.lesson.boards[run.board];
    var complete = run.matched.length === board.pairs.length;

    var leftHTML = board.pairs.map(function (pair, li) {
      var matched = run.matched.indexOf(li) !== -1;
      var cls = "match-btn" + (matched ? " matched" : "") + (run.selectedLeft === li ? " selected" : "");
      return '<button class="' + cls + '" type="button" data-left="' + li + '"' + (matched ? ' disabled' : '') + '>' + pair.left + '</button>';
    }).join('');

    var rightHTML = run.rightOrder.map(function (li) {
      var pair = board.pairs[li];
      var matched = run.matchedRight.indexOf(li) !== -1;
      return '<button class="match-btn' + (matched ? ' matched' : '') + '" type="button" data-right="' + li + '"' + (matched ? ' disabled' : '') + '>' + pair.right + '</button>';
    }).join('');

    body.innerHTML = '<div class="card">' +
      '<p class="eyebrow">Board ' + (run.board + 1) + ' of ' + run.lesson.boards.length + '</p>' +
      '<h2 class="question" id="questionText" tabindex="-1">Match each equation to its answer.</h2>' +
      '<p class="match-hint" id="matchMsg" role="status" aria-live="polite">Pick an equation, then its answer.</p>' +
      '<div class="match-grid">' +
      '<div class="match-col">' + leftHTML + '</div>' +
      '<div class="match-col">' + rightHTML + '</div>' +
      '</div>' +
      matchFeedbackHTML(board, complete) +
      '</div>';

    if (complete) {
      bindLessonFeedback();
      return;
    }

    var leftButtons = body.querySelectorAll("[data-left]");
    for (var i = 0; i < leftButtons.length; i += 1) {
      leftButtons[i].addEventListener("click", function () {
        var li = Number(this.getAttribute("data-left"));
        if (run.matched.indexOf(li) !== -1) return;
        run.selectedLeft = li;
        var allLeft = screen.querySelectorAll("[data-left]");
        for (var j = 0; j < allLeft.length; j += 1) {
          allLeft[j].classList.toggle("selected", Number(allLeft[j].getAttribute("data-left")) === li);
        }
        var msg = document.getElementById("matchMsg");
        if (msg) msg.textContent = "Now pick its answer on the right.";
      });
    }

    var rightButtons = body.querySelectorAll("[data-right]");
    for (var k = 0; k < rightButtons.length; k += 1) {
      rightButtons[k].addEventListener("click", function () {
        var msg = document.getElementById("matchMsg");
        if (run.selectedLeft === null) {
          if (msg) msg.textContent = "Pick an equation on the left first.";
          return;
        }
        var li = Number(this.getAttribute("data-right"));
        if (run.matchedRight.indexOf(li) !== -1) return;
        var selected = run.selectedLeft;
        if (board.pairs[li].right === board.pairs[selected].right) {
          run.matched.push(selected);
          run.matchedRight.push(li);
          run.matchedTotal += 1;
          run.correct += 1;
          run.selectedLeft = null;
          beep(true);
          render();
        } else {
          run.mistakes += 1;
          beep(false);
          this.classList.add("wrong");
          var button = this;
          setTimeout(function () { button.classList.remove("wrong"); }, 320);
          if (msg) msg.textContent = "Not a match — try again.";
        }
      });
    }

    var firstLeft = body.querySelector("[data-left]:not(:disabled)");
    if (firstLeft) firstLeft.focus({ preventScroll: true });
  }

  function advanceLesson() {
    var run = lessonRun;
    if (!run) return;
    if (run.lesson.format === "match") {
      if (run.board < run.lesson.boards.length - 1) {
        run.board += 1;
        run.matched = [];
        run.matchedRight = [];
        run.selectedLeft = null;
        run.rightOrder = shuffleIdx(run.lesson.boards[run.board].pairs.length);
        render();
      } else {
        completeLesson();
      }
      return;
    }
    if (run.index >= run.lesson.questions.length - 1) {
      completeLesson();
      return;
    }
    run.index += 1;
    run.answered = false;
    run.feedback = null;
    render();
  }

  function completeLesson() {
    var run = lessonRun;
    if (!run) { go("home"); return; }
    if (run.rewarded) { go("home"); return; }
    var attempts = run.correct + run.mistakes;
    var pct = attempts ? Math.round((run.correct / attempts) * 100) : 100;
    run.scorePct = pct;
    run.payout = Math.round(LESSON_PAYOUT * pct / 100);
    var id = run.lesson.id;
    state.bestScores[id] = Math.max(Number(state.bestScores[id]) || 0, pct);
    state.weekly += 1;
    state.weekKey = currentWeekKey();
    state.brainbucks += run.payout;
    run.rewarded = true;
    save();
    go("gift");
  }

  function grantRandomCreature() {
    var creature = pick(CREATURES);
    if (state.caught.indexOf(creature.id) !== -1) {
      state.brainbucks += 25;
      return {
        type: "bonus",
        amount: 25,
        duplicate: true,
        allOwned: state.caught.length >= CREATURES.length,
        creature: creature
      };
    }
    state.caught.push(creature.id);
    return { type: "creature", creature: creature };
  }

  function giftOutcomeHTML(outcome) {
    var continueBtn = '<button class="btn btn-primary" id="giftContinue" type="button">Continue</button>';
    if (outcome.type === "creature") {
      var creature = outcome.creature;
      return '<div class="gift-result">' +
        '<span class="big" aria-hidden="true">🎊</span>' +
        '<p class="eyebrow">You caught a Brainbuzz</p>' +
        '<h1 id="giftTitle" tabindex="-1">' + esc(creature.name) + '!</h1>' +
        creatureCardHTML(creature) +
        '<p>A new <strong>' + creature.rarity + '</strong> joined your collection.</p>' +
        '<p class="fine">Balance: ' + money(state.brainbucks) + ' Brainbucks</p>' +
        continueBtn +
        '</div>';
    }
    if (outcome.type === "bonus") {
      var bonusText = outcome.allOwned
        ? 'You already own every Brainbuzz, so you got a Brainbucks top-up instead.'
        : (outcome.duplicate
          ? 'You already own ' + esc(outcome.creature.name) + ', so you got a Brainbucks top-up instead.'
          : 'Bonus Brainbucks. Spend them in the Prizes store.');
      return '<div class="gift-result">' +
        '<span class="big" aria-hidden="true">🤑</span>' +
        '<p class="eyebrow">Gift opened</p>' +
        '<h1 id="giftTitle" tabindex="-1">+' + outcome.amount + ' Brainbucks!</h1>' +
        '<p>' + bonusText + '</p>' +
        '<p class="fine">Balance: ' + money(state.brainbucks) + ' Brainbucks</p>' +
        continueBtn +
        '</div>';
    }
    return '<div class="gift-result">' +
      '<span class="big" aria-hidden="true">🫥</span>' +
      '<p class="eyebrow">Gift opened</p>' +
      '<h1 id="giftTitle" tabindex="-1">You won... nothing!</h1>' +
      '<p>Low stakes, high drama. Your Brainbucks are safe.</p>' +
      '<p class="fine">Balance: ' + money(state.brainbucks) + ' Brainbucks</p>' +
      continueBtn +
      '</div>';
  }

  function renderGift() {
    var run = lessonRun;
    if (!run || !run.rewarded) {
      go("home");
      return;
    }

    if (run.giftOutcome) {
      screen.innerHTML = '<div class="page gift-page"><div class="card gift-result-card">' + giftOutcomeHTML(run.giftOutcome) + '</div></div>';
      var giftTitle = document.getElementById("giftTitle");
      if (giftTitle) giftTitle.focus({ preventScroll: true });
      document.getElementById("giftContinue").addEventListener("click", function () {
        lessonRun = null;
        go("home");
      });
      return;
    }

    screen.innerHTML = '' +
      '<div class="page gift-page">' +
        '<div class="gift-layout">' +
          '<div class="gift-copy">' +
            '<span class="big" aria-hidden="true">🎉</span>' +
            '<p class="eyebrow">Lesson complete</p>' +
            '<h1>Choose a gift</h1>' +
            '<p class="muted">' + run.lesson.title + ' · ' + run.scorePct + '% accuracy</p>' +
            '<span class="gift-reward">🪙 +' + run.payout + ' Brainbucks</span>' +
            '<p class="fine">One pick. The outcome is random: nothing, bonus Brainbucks, or a Brainbuzz.</p>' +
          '</div>' +
          '<div class="card gift-panel">' +
            '<div class="gift-boxes">' +
              [1, 2, 3].map(function (n) {
                return '<button class="gift-box" type="button" data-gift="' + n + '"><span aria-hidden="true">🎁</span><span>Gift ' + n + '</span></button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var boxes = screen.querySelectorAll("[data-gift]");
    for (var i = 0; i < boxes.length; i += 1) {
      boxes[i].addEventListener("click", pickGift);
    }
    boxes[0].focus();
  }

  function pickGift() {
    var run = lessonRun;
    if (!run || run.giftOutcome) return;
    var roll = Math.random();
    if (roll < 0.4) {
      run.giftOutcome = { type: "nothing" };
    } else if (roll < 0.7) {
      state.brainbucks += 50;
      run.giftOutcome = { type: "bonus", amount: 50, allOwned: false };
    } else {
      run.giftOutcome = grantRandomCreature();
    }
    save();
    render();
  }

  function storeCardHTML(opts) {
    var disabled = state.brainbucks >= opts.cost ? '' : ' disabled';
    return '<article class="card store-card" style="--tile:' + opts.tile + '">' +
      '<span class="store-icon" aria-hidden="true">' + opts.icon + '</span>' +
      '<div>' +
      '<h2>' + opts.title + '</h2>' +
      '<p>' + opts.desc + '</p>' +
      '<span class="price">🪙 ' + opts.cost + '</span>' +
      '</div>' +
      '<button class="btn ' + (opts.primary ? 'btn-primary' : 'btn-soft') + '" type="button" id="' + opts.id + '"' + disabled + '>' + opts.action + '</button>' +
      '</article>';
  }

  function renderPrizes() {
    screen.innerHTML = '' +
      '<div class="page prizes-page">' +
        '<div class="page-head">' +
          '<p class="eyebrow">Spend your Brainbucks</p>' +
          '<h1>Prizes</h1>' +
          '<p class="muted">Catch creatures, level up, or raid a friend. Duplicate catches pay you back 25 Brainbucks.</p>' +
        '</div>' +
        '<div class="balance-note"><span>Your balance</span><strong>🪙 ' + money(state.brainbucks) + '</strong></div>' +
        '<div class="store" style="margin-top:20px">' +
          storeCardHTML({ icon: '🎲', title: 'Catch a Brainbuzz', desc: 'Try to catch a random Brainbuzz. Duplicates pay 25 Brainbucks.', cost: COSTS.catch, id: 'buyCatch', action: 'Catch', primary: true, tile: '#fdc700' }) +
          storeCardHTML({ icon: '⬆️', title: 'Level Up', desc: 'Bump your profile level by one.', cost: COSTS.level, id: 'buyLevel', action: 'Level up', primary: false, tile: '#e9d5ff' }) +
          storeCardHTML({ icon: '🦹', title: 'Steal a Brainbuzz', desc: 'Raid a friend. A shield blocks the steal, and you are only charged on success.', cost: COSTS.steal, id: 'startSteal', action: 'Find a target', primary: false, tile: '#fbcee9' }) +
        '</div>' +
        '<section class="card" style="margin-top:20px">' +
          '<h2>How the economy works</h2>' +
          '<p class="muted">Finishing a lesson pays up to 75 Brainbucks, scaled by accuracy. Gifts can pay 50 or grant a creature. A raid costs 200 only when it succeeds.</p>' +
          '<button class="btn btn-soft" type="button" id="earnBtn">Earn Brainbucks in a lesson</button>' +
        '</section>' +
      '</div>';

    document.getElementById("buyCatch").addEventListener("click", buyCatch);
    document.getElementById("buyLevel").addEventListener("click", buyLevel);
    document.getElementById("startSteal").addEventListener("click", function () {
      if (state.brainbucks < COSTS.steal) {
        showToast("You need 200 Brainbucks to raid.");
        return;
      }
      go("steal");
    });
    document.getElementById("earnBtn").addEventListener("click", function () { go("lessons"); });
  }

  function buyCatch() {
    if (state.brainbucks < COSTS.catch) {
      showToast("Not enough Brainbucks yet. Finish a lesson!");
      return;
    }
    state.brainbucks -= COSTS.catch;
    var grant = grantRandomCreature();
    save();
    go("result", { kind: "catch", grant: grant });
  }

  function buyLevel() {
    if (state.brainbucks < COSTS.level) {
      showToast("Not enough Brainbucks yet. Finish a lesson!");
      return;
    }
    state.brainbucks -= COSTS.level;
    state.level += 1;
    save();
    go("result", { kind: "level", level: state.level });
  }

  function renderResult(params) {
    if (!params || !params.kind) {
      go("home");
      return;
    }

    var icon = "🎉";
    var title = "";
    var text = "";
    var card = "";
    var next = "home";
    var nextLabel = "Continue";

    if (params.kind === "catch") {
      next = "prizes";
      var grant = params.grant || {};
      if (grant.type === "creature") {
        icon = "🎉";
        title = "Congrats on selection!";
        card = creatureCardHTML(grant.creature);
        text = "A new <strong>" + grant.creature.rarity + "</strong> " + esc(grant.creature.name) + " joined your collection.";
      } else if (grant.allOwned) {
        icon = "🪙";
        title = "Inventory complete!";
        text = "You already own every Brainbuzz, so we added 25 Brainbucks instead.";
      } else {
        icon = "🪙";
        title = "Duplicate catch!";
        text = "You already own " + esc(grant.creature ? grant.creature.name : "that Brainbuzz") + ", so we added 25 Brainbucks instead.";
      }
    } else if (params.kind === "level") {
      next = "prizes";
      icon = "⬆️";
      title = "Level up!";
      text = "You reached <strong>Level " + params.level + "</strong>. Look at you go.";
    } else if (params.kind === "blocked") {
      var blockedName = params.friend ? esc(params.friend.name) : "This friend";
      next = "community";
      icon = "🛡";
      title = "Steal blocked!";
      text = blockedName + " has a shield protecting their Brainbuzz. You were not charged.";
    } else if (params.kind === "steal") {
      next = "community";
      icon = "🦹";
      title = "You stole a Brainbuzz!";
      card = creatureCardHTML(params.creature);
      text = "You took <strong>" + esc(params.creature.name) + "</strong> from " + esc(params.friend.name) + ". " + COSTS.steal + " Brainbucks spent.";
    } else if (params.kind === "empty") {
      next = "community";
      icon = "🫥";
      title = "Nothing to steal";
      text = esc(params.friend.name) + " has no Brainbuzz you do not already own. You were not charged.";
    } else {
      go("home");
      return;
    }

    screen.innerHTML = '' +
      '<div class="page result-page">' +
        '<div class="result">' +
          '<span class="big-icon" aria-hidden="true">' + icon + '</span>' +
          '<h1 id="resultTitle" tabindex="-1">' + title + '</h1>' +
          card +
          '<p>' + text + '</p>' +
          '<button class="btn btn-primary" type="button" id="resultContinue">' + nextLabel + '</button>' +
        '</div>' +
      '</div>';

    var resultTitle = document.getElementById("resultTitle");
    if (resultTitle) resultTitle.focus({ preventScroll: true });
    document.getElementById("resultContinue").addEventListener("click", function () { go(next); });
  }

  function friendById(id) {
    for (var i = 0; i < state.friends.length; i += 1) {
      if (state.friends[i].id === id) return state.friends[i];
    }
    return null;
  }

  function renderCommunity() {
    var cards = state.friends.map(function (friend) {
      var top = bestOf(friend.buzzes);
      var shield = friend.shield ? '<span class="shield-tag">🛡 Shielded</span>' : '';
      return '<button class="friend-card" type="button" data-friend="' + friend.id + '">' +
        '<span class="friend-avatar" aria-hidden="true">' + friend.avatar + '</span>' +
        '<span class="friend-copy"><strong>' + esc(friend.name) + '</strong><small>Level ' + friend.level + ' · ' + (top ? top.emoji + ' ' + esc(top.name) : 'No Brainbuzz yet') + '</small>' + shield + '</span>' +
        '<span aria-hidden="true">›</span>' +
        '</button>';
    }).join('');
    var shielded = state.friends.filter(function (friend) { return friend.shield; }).length;

    screen.innerHTML = '' +
      '<div class="page community-page">' +
        '<div class="page-head">' +
          '<p class="eyebrow">Compare and compete</p>' +
          '<h1>Community</h1>' +
          '<p class="muted">Check your friends, compare collections, then raid a friend for a Brainbuzz you do not own.</p>' +
        '</div>' +
        '<div class="community-stats">' +
          '<span class="stat-pill">👥 <strong>' + state.friends.length + '</strong> friends</span>' +
          '<span class="stat-pill">🛡 <strong>' + shielded + '</strong> shielded</span>' +
          '<span class="stat-pill">🪙 <strong>' + money(state.brainbucks) + '</strong> Brainbucks</span>' +
        '</div>' +
        '<div class="friend-list">' + cards + '</div>' +
        '<button class="btn btn-primary btn-block" type="button" id="communityRaid" style="margin-top:20px">Steal a Brainbuzz · ' + COSTS.steal + '</button>' +
        '<p class="fine">Shields block a raid. You are only charged when a steal succeeds.</p>' +
      '</div>';

    var friendCards = screen.querySelectorAll("[data-friend]");
    for (var i = 0; i < friendCards.length; i += 1) {
      friendCards[i].addEventListener("click", function () {
        go("friend", { id: this.getAttribute("data-friend") });
      });
    }
    document.getElementById("communityRaid").addEventListener("click", function () {
      if (state.brainbucks < COSTS.steal) {
        showToast("You need 200 Brainbucks to raid. Finish a lesson first.");
        return;
      }
      go("steal");
    });
  }

  function renderFriend(params) {
    var friend = friendById(params && params.id);
    if (!friend) {
      go("community");
      return;
    }
    var top = bestOf(friend.buzzes);
    var chips = friend.lessons.map(lessonById).filter(Boolean).map(function (lesson) {
      return '<span class="tag">' + lesson.title + '</span>';
    }).join('');
    var collection = friend.buzzes.map(byId).filter(Boolean).map(function (creature) {
      return creatureCardHTML(creature);
    }).join('');

    screen.innerHTML = '' +
      '<div class="page friend-page">' +
        '<div class="page-head">' +
          '<button class="link-btn" type="button" id="friendBack">← Community</button>' +
          '<h1>' + esc(friend.name) + '</h1>' +
          '<p class="muted">Friend profile</p>' +
        '</div>' +
        '<div class="friend-profile-grid">' +
          '<section class="card friend-profile-card">' +
            '<div class="profile-hero">' +
              '<span class="avatar-xl" aria-hidden="true">' + friend.avatar + '</span>' +
              '<div><h2 style="margin:0 0 2px">' + esc(friend.name) + '</h2><p class="muted" style="margin:0">Level ' + friend.level + '</p>' +
              (friend.shield ? '<span class="shield-tag">🛡 Shield active</span>' : '<span class="tag">Open to raid</span>') +
              '</div>' +
            '</div>' +
            '<h2>Top Brainbuzz</h2>' +
            (top ? '<div class="top-buzz" style="margin-top:0"><span class="buzz-art" aria-hidden="true">' + top.emoji + '</span><div><h2 style="margin:0">' + esc(top.name) + '</h2><p>' + top.rarity + '</p></div></div>' : '<p class="fine" style="margin:0">No Brainbuzz yet.</p>') +
            '<h2 style="margin-top:20px">Current lessons</h2>' +
            '<div class="tag-row">' + (chips || '<span class="tag">No lessons yet</span>') + '</div>' +
            '<button class="btn btn-primary btn-block" type="button" id="raidFriend" style="margin-top:20px">Steal a Brainbuzz · ' + COSTS.steal + '</button>' +
            '<p class="fine">' + (friend.shield ? 'This friend has a shield, so the raid will be blocked.' : 'No shield. The steal can go through.') + ' You are only charged on success.</p>' +
          '</section>' +
          '<section class="card friend-collection-card">' +
            '<div class="section-head" style="margin-top:0"><h2>Their Brainbuzzes</h2><span class="tag">' + friend.buzzes.length + ' owned</span></div>' +
            (collection ? '<div class="buzz-grid">' + collection + '</div>' : '<p class="fine">No Brainbuzzes to show.</p>') +
          '</section>' +
        '</div>' +
      '</div>';

    document.getElementById("friendBack").addEventListener("click", function () { go("community"); });
    document.getElementById("raidFriend").addEventListener("click", function () {
      attemptSteal(friend.id);
    });
  }

  function renderSteal() {
    var affordable = state.brainbucks >= COSTS.steal;
    var targets = state.friends.map(function (friend) {
      var top = bestOf(friend.buzzes);
      return '<button class="raid-target" type="button" data-target="' + friend.id + '"' + (affordable ? '' : ' disabled') + '>' +
        '<span class="friend-avatar" aria-hidden="true">' + friend.avatar + '</span>' +
        '<strong>' + esc(friend.name) + '</strong>' +
        '<small>Lv ' + friend.level + (top ? ' · ' + top.emoji + ' ' + esc(top.name) : '') + '</small>' +
        (friend.shield ? '<span class="shield-tag">🛡 Shielded</span>' : '<span class="fine" style="margin:0">Open to raid</span>') +
        '</button>';
    }).join('');

    screen.innerHTML = '' +
      '<div class="page steal-page">' +
        '<div class="page-head">' +
          '<button class="link-btn" type="button" id="stealBack">← Prizes</button>' +
          '<h1>Steal a Brainbuzz</h1>' +
          '<p class="muted">Pick a friend to raid. Shields block the steal.</p>' +
        '</div>' +
        '<div class="balance-note"><span>Raid cost</span><strong>🪙 ' + COSTS.steal + ' · you have ' + money(state.brainbucks) + '</strong></div>' +
        (affordable ? '' : '<p class="feedback bad" style="margin:16px 0"><strong>You need ' + (COSTS.steal - state.brainbucks) + ' more Brainbucks.</strong> Finish a lesson or open a gift.</p>') +
        '<div class="raid-targets" style="margin-top:20px">' + targets + '</div>' +
      '</div>';

    document.getElementById("stealBack").addEventListener("click", function () { go("prizes"); });
    var targetButtons = screen.querySelectorAll("[data-target]");
    for (var i = 0; i < targetButtons.length; i += 1) {
      targetButtons[i].addEventListener("click", function () {
        attemptSteal(this.getAttribute("data-target"));
      });
    }
  }

  function attemptSteal(friendId) {
    var friend = friendById(friendId);
    if (!friend) return;
    if (state.brainbucks < COSTS.steal) {
      showToast("You need 200 Brainbucks to raid.");
      go("prizes");
      return;
    }
    if (friend.shield) {
      go("result", { kind: "blocked", friend: friend });
      return;
    }
    var candidates = friend.buzzes.filter(function (id) {
      return state.caught.indexOf(id) === -1;
    });
    if (!candidates.length) {
      go("result", { kind: "empty", friend: friend });
      return;
    }
    var stolenId = pick(candidates);
    state.brainbucks -= COSTS.steal;
    friend.buzzes = friend.buzzes.filter(function (id) { return id !== stolenId; });
    state.caught.push(stolenId);
    save();
    go("result", { kind: "steal", friend: friend, creature: byId(stolenId) });
  }

  function renderProfile() {
    var top = topCreature();
    var lessonRows = LESSONS.map(function (lesson) {
      var pct = Number(state.bestScores[lesson.id]) || 0;
      return '<div class="mini-lesson"><span>' + lesson.emoji + ' ' + lesson.title + '</span><span>' + pct + '%</span></div>';
    }).join('');

    screen.innerHTML = '' +
      '<div class="page profile-page">' +
        '<div class="page-head">' +
          '<p class="eyebrow">Your profile</p>' +
          '<h1>Player card</h1>' +
          '<p class="muted">Your demo profile, progress, and collection shortcuts.</p>' +
        '</div>' +
        '<div class="profile-grid">' +
          '<section class="card profile-main">' +
            '<div class="profile-hero">' +
              '<span class="avatar-xl" aria-hidden="true">' + state.avatar + '</span>' +
              '<div><h1>' + esc(state.user.name) + '</h1><p>@' + esc(state.user.username || "player") + '</p><span class="level-chip">Level ' + state.level + '</span></div>' +
            '</div>' +
            '<div class="balance-note" style="margin:18px 0"><span>Brainbucks</span><strong>🪙 ' + money(state.brainbucks) + '</strong></div>' +
            '<h2>Top Brainbuzz</h2>' +
            (top
              ? '<div class="top-buzz" style="margin-top:0"><span class="buzz-art" aria-hidden="true">' + top.emoji + '</span><div><h2 style="margin:0">' + esc(top.name) + '</h2><p>' + top.rarity + '</p></div></div>'
              : '<p class="fine" style="margin:0">Catch your first Brainbuzz from a gift or the Prizes store.</p>') +
            '<div class="action-row">' +
              '<button class="btn btn-primary" type="button" id="collectionBtn">My Brainbuzz Collection</button>' +
              '<button class="btn btn-soft" type="button" id="settingsBtn">Settings</button>' +
            '</div>' +
          '</section>' +
          '<aside class="profile-side">' +
            '<section class="card"><h2>Current lessons</h2>' + lessonRows + '</section>' +
            '<section class="card"><h2>About this demo</h2><p class="muted">Your profile, collection, and Brainbucks live in this browser only. No account or password is ever stored.</p></section>' +
            '<button class="btn btn-danger btn-block" type="button" id="logoutBtn">Log Out</button>' +
          '</aside>' +
        '</div>' +
      '</div>';

    document.getElementById("collectionBtn").addEventListener("click", function () { go("collection"); });
    document.getElementById("settingsBtn").addEventListener("click", function () { go("settings"); });
    document.getElementById("logoutBtn").addEventListener("click", function () {
      state.lastUser = state.user;
      state.user = null;
      save(true);
      go("welcome");
      showToast("Logged out. Your demo progress is still here.");
    });
  }

  function renderCollection() {
    var owned = state.caught.map(byId).filter(Boolean);
    var top = topCreature();
    var pct = Math.round((owned.length / CREATURES.length) * 100);
    var groups = ["Ultimate", "Ultra Rare", "Rare", "Common"].map(function (rarity) {
      var list = owned.filter(function (creature) { return creature.rarity === rarity; });
      if (!list.length) return "";
      return '<h2 class="group-title">' + rarity + ' · ' + list.length + '</h2>' +
        '<div class="buzz-grid">' + list.map(function (creature) {
          return creatureCardHTML(creature, { top: top && creature.id === top.id });
        }).join('') + '</div>';
    }).join('');

    screen.innerHTML = '' +
      '<div class="page collection-page">' +
        '<div class="page-head">' +
          '<button class="link-btn" type="button" id="collectionBack">← Profile</button>' +
          '<h1>My Brainbuzz Collection</h1>' +
          '<p class="muted">Only your catches are shown. Grouped by rarity, with one Top marker.</p>' +
        '</div>' +
        '<section class="card collection-summary">' +
          '<div><p class="eyebrow">Collection progress</p><h1>' + owned.length + ' of ' + CREATURES.length + '</h1><p class="muted">Brainbuzzes owned</p></div>' +
          '<div class="collection-meta"><strong>' + pct + '% complete</strong><div class="bar" role="progressbar" aria-label="Collection completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div></div>' +
        '</section>' +
        (groups || '<div class="empty"><span class="big" aria-hidden="true">🎉</span>No Brainbuzz yet. Finish a lesson and open a gift.</div>') +
      '</div>';

    document.getElementById("collectionBack").addEventListener("click", function () { go("profile"); });
  }

  function settingRow(key, label, description, checked) {
    return '<label class="setting-row">' +
      '<span><strong>' + label + '</strong><small>' + description + '</small></span>' +
      '<input type="checkbox" role="switch" data-setting="' + key + '"' + (checked ? ' checked' : '') + '>' +
      '</label>';
  }

  function renderSettings() {
    screen.innerHTML = '' +
      '<div class="page settings-page">' +
        '<div class="page-head">' +
          '<button class="link-btn" type="button" id="settingsBack">← Profile</button>' +
          '<h1>Settings</h1>' +
          '<p class="muted">Tune the demo to your taste.</p>' +
        '</div>' +
        '<div class="settings-layout">' +
          '<section class="card settings-card">' +
            '<h2>Preferences</h2>' +
            '<div class="settings-list">' +
              settingRow("notifications", "Notifications", "Study reminders (demo only)", state.settings.notifications) +
              settingRow("sound", "Sound Effects", "Correct and wrong answer chimes", state.settings.sound) +
              settingRow("dark", "Dark Mode", "Swap the app theme", state.settings.dark) +
              settingRow("autosave", "Auto Save Progress", "Keep progress in this browser", state.settings.autosave) +
            '</div>' +
          '</section>' +
          '<aside class="settings-side">' +
            '<section class="card"><h2>Demo boundary</h2><p class="muted">There are no real accounts, notifications, or payments. Progress and settings stay in this browser.</p><button class="btn btn-soft btn-block" type="button" id="helpBtn">Need help?</button></section>' +
            '<section class="card"><h2>Reset</h2><p class="muted">Clear your demo progress and start over.</p><button class="btn btn-danger btn-block" type="button" id="resetBtn">Reset demo data</button></section>' +
          '</aside>' +
        '</div>' +
      '</div>';

    var switches = screen.querySelectorAll("[data-setting]");
    for (var i = 0; i < switches.length; i += 1) {
      switches[i].addEventListener("change", function () {
        var key = this.getAttribute("data-setting");
        var labels = { notifications: "Notifications", sound: "Sound effects", dark: "Dark mode", autosave: "Auto save" };
        state.settings[key] = this.checked;
        if (key === "dark") applyTheme();
        saveSettings();
        showToast(labels[key] + (this.checked ? " on." : " off."));
        if (key === "autosave" && !this.checked) {
          showToast("Auto save off. Progress will not be saved this session.");
        }
      });
    }

    document.getElementById("helpBtn").addEventListener("click", function () {
      openModal({ title: "How to play", body: helpHTML(), actionText: "Got it" });
    });
    document.getElementById("resetBtn").addEventListener("click", function () {
      openModal({
        title: "Reset demo data?",
        body: '<p>This clears your Brainbucks, level, collection, friends, and settings in this browser.</p><button class="btn btn-danger btn-block" type="button" id="confirmReset">Yes, reset everything</button>',
        actionText: "Cancel"
      });
      document.getElementById("confirmReset").addEventListener("click", function () {
        try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
        location.reload();
      });
    });
    document.getElementById("settingsBack").addEventListener("click", function () { go("profile"); });
  }

  function bindGlobal() {
    var navClick = function (event) {
      var button = event.target.closest("[data-nav]");
      if (button) go(button.getAttribute("data-nav"));
    };
    tabbar.addEventListener("click", navClick);
    sidebar.addEventListener("click", navClick);
    profileChip.addEventListener("click", function () { go("profile"); });
    modalClose.addEventListener("click", function () { closeModal(); });
    modalBackdrop.addEventListener("click", function (event) {
      if (event.target === modalBackdrop) closeModal();
    });
    modalBackdrop.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var focusables = modalBackdrop.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
    });
  }

  applyTheme();
  applyWeeklyReset();
  bindGlobal();
  if (state.user && (!state.user.name || !state.user.username)) state.user = null;
  currentRoute = state.user ? "home" : "welcome";
  render();
  if (state.user && !state.onboarded) maybeShowTutorial();
})();
