/* MRJ Grammar Worksheets — 34 sheets, each with a 10-word gate (Jay, 2026-12-01) */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var who = document.getElementById("who");
  var DATA = null;
  var STORE = "mrj-ws-progress-v1";
  var PROGRAM = "mrj-worksheets";

  /* ---------- small helpers ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function progress() {
    try { return JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(STORE, JSON.stringify(p)); } catch (e) {}
    markWho();
  }
  function sheetState(n) { return progress()[pad2(n)] || {}; }
  function setSheetState(n, patch) {
    var p = progress();
    var k = pad2(n);
    p[k] = Object.assign({}, p[k] || {}, patch);
    saveProgress(p);
  }

  /* ---------- sign-in ---------- */
  function studentName() {
    try {
      var api = window.MRJSignin || window.MRJ_AUTH;
      if (!api) return "";
      if (typeof api.student === "function") return api.student() || "";
      if (typeof api.getStudent === "function") return api.getStudent() || "";
      if (api.studentName) return api.studentName;
      if (api.studentId) return api.studentId;
    } catch (e) {}
    return "";
  }
  function signedIn() {
    try {
      var api = window.MRJSignin || window.MRJ_AUTH;
      if (api && typeof api.isSignedIn === "function") return api.isSignedIn() === true;
    } catch (e) {}
    return studentName() !== "";
  }
  function markWho() {
    var name = studentName();
    who.textContent = name ? ("Signed in: " + name) : "Not signed in";
  }
  ["mrj-auth", "mrj-signin", "mrj-auth-ready", "mrj-teacher"].forEach(function (ev) {
    document.addEventListener(ev, markWho);
  });
  var ticks = 0;
  var timer = setInterval(function () {
    markWho();
    if (++ticks > 20) clearInterval(timer);
  }, 500);

  /* ---------- score rows ---------- */
  function post(opts) {
    if (!window.MRJ_SCORES || typeof window.MRJ_SCORES.post !== "function") return;
    if (!signedIn()) return;
    try {
      window.MRJ_SCORES.post(Object.assign({
        program: PROGRAM,
        appName: "Grammar Worksheets",
        source: "mrj-web",
        itemType: "worksheet_step",
        completed: true
      }, opts));
    } catch (e) {}
  }
  function gateRow(sheet, passed, attempts) {
    post({
      itemId: "ws" + pad2(sheet.n) + ":gate",
      scoreValue: passed ? 3 : 0,
      scoreMax: 3,
      scorePct: passed ? 100 : 0,
      courseName: "Grammar Worksheets",
      bookTitle: "Grammar Worksheets 01-34",
      metadata: { worksheet: sheet.n, topic: sheet.topic, attempts: attempts, gate: passed ? "pass" : "fail" }
    });
  }
  function stepRow(sheet, step, value, max, extra) {
    post({
      itemId: "ws" + pad2(sheet.n) + ":" + step,
      scoreValue: value,
      scoreMax: max,
      scorePct: max ? Math.round((value / max) * 100) : 0,
      courseName: "Grammar Worksheets",
      bookTitle: "Grammar Worksheets 01-34",
      metadata: Object.assign({ worksheet: sheet.n, topic: sheet.topic }, extra || {})
    });
  }

  /* ---------- views ---------- */
  function renderList() {
    clear(app);
    app.appendChild(el("h1", null, "Grammar Worksheets"));
    app.appendChild(el("p", "lead",
      "Pick your worksheet. Do the word practice on the computer, pass the three questions, and the site tells you that you may start the paper."));

    var grid = el("div", "grid");
    DATA.sheets.forEach(function (s) {
      var st = sheetState(s.n);
      var a = el("a", "tile");
      a.href = "#/ws/" + pad2(s.n);
      var img = document.createElement("img");
      img.src = s.img;
      img.alt = "Worksheet " + pad2(s.n) + " — " + s.topic;
      img.loading = "lazy";
      a.appendChild(img);
      var body = el("div", "body");
      body.appendChild(el("div", "num", "WORKSHEET " + pad2(s.n)));
      body.appendChild(el("div", "topic", s.topic));
      var b = el("span", "badge" + (st.gate ? " done" : ""), st.gate ? "Ready to start" : "Word practice first");
      body.appendChild(b);
      a.appendChild(body);
      grid.appendChild(a);
    });
    app.appendChild(grid);
  }

  function renderSheet(n) {
    var sheet = DATA.sheets.filter(function (s) { return s.n === n; })[0];
    if (!sheet) { location.hash = "#/"; return; }
    clear(app);
    var st = sheetState(n);

    var head = el("div", "sheet-head");
    var left = el("div");
    left.appendChild(el("h1", null, "Worksheet " + pad2(n) + " — " + sheet.topic));
    left.appendChild(el("div", "sub", "One page. Print it, then do it by hand."));
    head.appendChild(left);

    var actions = el("div");
    actions.style.marginLeft = "auto";
    var print = el("a", "btn", "Print the sheet");
    print.href = sheet.pdf;
    print.target = "_blank";
    print.rel = "noopener";
    actions.appendChild(print);
    head.appendChild(actions);
    app.appendChild(head);

    var wrap = el("div", "sheet-body");

    var paper = el("div", "paper");
    var pimg = document.createElement("img");
    pimg.src = sheet.img;
    pimg.alt = "Worksheet " + pad2(n);
    paper.appendChild(pimg);
    paper.appendChild(el("div", "hint", "Click the sheet to open the word practice"));
    paper.addEventListener("click", function () {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
      if (!panel.dataset.started) startSession();
    });
    wrap.appendChild(paper);

    var panel = el("div", "panel");
    panel.id = "panel";
    wrap.appendChild(panel);
    app.appendChild(wrap);

    buildPanel(panel, sheet, st);
  }

  /* ---------- session ---------- */
  function stageBar(current) {
    var bar = el("div", "stages");
    ["Words", "Match", "Three questions"].forEach(function (label, i) {
      var s = el("div", "stage" + (i + 1 === current ? " active" : (i + 1 < current ? " done" : "")), label);
      bar.appendChild(s);
    });
    return bar;
  }

  function buildPanel(panel, sheet, st) {
    clear(panel);
    panel.dataset.started = "";
    panel.appendChild(el("h2", null, "Word practice"));
    panel.appendChild(el("p", "note",
      "Ten words from this worksheet. Learn them first, then answer three questions. All three must be right before you start the paper."));

    if (st.gate) {
      panel.appendChild(el("div", "unlock",
        "You may start Worksheet " + pad2(sheet.n) + " on paper. Print it and work by hand."));
      var again = el("button", "btn ghost", "Do the word practice again");
      again.type = "button";
      again.style.marginTop = "12px";
      again.addEventListener("click", function () { startSession(); });
      panel.appendChild(again);
      panel.appendChild(el("p", "small", "Passed on " + st.gate + "."));
      return;
    }

    var start = el("button", "btn primary", "Start the word practice");
    start.type = "button";
    start.addEventListener("click", function () { startSession(); });
    panel.appendChild(start);
    panel.appendChild(el("p", "small", "Ten words, then three questions. About three minutes."));

    panel._start = start;
  }

  function startSession() {
    var panel = document.getElementById("panel");
    var m = location.hash.match(/#\/ws\/(\d+)/);
    var n = m ? parseInt(m[1], 10) : 0;
    var sheet = DATA.sheets.filter(function (s) { return s.n === n; })[0];
    if (!sheet) return;
    panel.dataset.started = "1";
    renderMemory(panel, sheet);
  }

  function renderMemory(panel, sheet) {
    clear(panel);
    panel.appendChild(el("h2", null, "Step 1 — Memory"));
    panel.appendChild(el("p", "note", "Turn two cards. Match each English word with its Korean meaning."));
    panel.appendChild(stageBar(1));

    var bar = el("div", "status", "");
    var rand = mulberry32(sheet.n * 7919 + Date.now() % 100000);
    var cards = [];
    sheet.words.forEach(function (w, i) {
      cards.push({ key: i, label: w.en });
      cards.push({ key: i, label: w.ko });
    });
    cards = shuffle(cards, rand);

    var grid = el("div", "mem-grid");
    var open = [];
    var matched = 0;
    var moves = 0;
    var locked = false;

    cards.forEach(function (c) {
      var card = el("div", "mcard");
      card.appendChild(el("span", "back", "?"));
      card.appendChild(el("span", "face", c.label));
      card.dataset.key = String(c.key);
      card.addEventListener("click", function () {
        if (locked || card.classList.contains("matched") || card.classList.contains("open")) return;
        card.classList.add("open");
        open.push(card);
        if (open.length < 2) return;
        moves++;
        var a = open[0], b = open[1];
        if (a.dataset.key === b.dataset.key) {
          a.classList.add("matched"); b.classList.add("matched");
          a.classList.remove("open"); b.classList.remove("open");
          open = [];
          matched++;
          bar.textContent = "Pairs " + matched + " / 10";
          if (matched === 10) {
            bar.className = "status ok";
            bar.textContent = "All ten pairs matched in " + moves + " tries.";
            stepRow(sheet, "memory", 10, 10, { moves: moves });
            setTimeout(function () { renderMatch(panel, sheet); }, 800);
          }
        } else {
          locked = true;
          setTimeout(function () {
            a.classList.remove("open"); b.classList.remove("open");
            open = []; locked = false;
          }, 700);
        }
        bar.textContent = "Pairs " + matched + " / 10";
      });
      grid.appendChild(card);
    });

    panel.appendChild(grid);
    panel.appendChild(bar);
  }

  function renderMatch(panel, sheet) {
    clear(panel);
    panel.appendChild(el("h2", null, "Step 2 — Match"));
    panel.appendChild(el("p", "note", "Click an English word, then its Korean meaning."));
    panel.appendChild(stageBar(2));

    var rand = mulberry32(sheet.n * 104729 + Date.now() % 100000);
    var lefts = shuffle(sheet.words.map(function (w) { return w.en; }), rand);
    var rights = shuffle(sheet.words.map(function (w) { return w.ko; }), rand);
    var pairs = {};
    sheet.words.forEach(function (w) { pairs[w.en] = w.ko; });

    var cols = el("div", "match-cols");
    var colL = el("div", "mcol");
    var colR = el("div", "mcol");
    var sel = null;
    var done = 0;
    var wrong = 0;

    function finish() {
      var bar = panel.querySelector(".status");
      bar.className = "status ok";
      bar.textContent = "All ten matched. " + (wrong ? wrong + " wrong tries." : "No mistakes.");
      stepRow(sheet, "match", 10, 10, { wrong: wrong });
      setTimeout(function () { renderGate(panel, sheet); }, 800);
    }

    function pickLeft(btn, word) {
      if (btn.disabled) return;
      if (sel) sel.classList.remove("sel");
      sel = btn;
      btn.classList.add("sel");
      sel.dataset.word = word;
    }
    function pickRight(btn, ko) {
      if (btn.disabled || !sel) return;
      var word = sel.dataset.word;
      if (pairs[word] === ko) {
        sel.classList.remove("sel");
        sel.classList.add("ok"); sel.disabled = true;
        btn.classList.add("ok"); btn.disabled = true;
        sel = null;
        done++;
        if (done === 10) finish();
      } else {
        wrong++;
        btn.classList.add("bad");
        var wasSel = sel;
        wasSel.classList.remove("sel");
        setTimeout(function () { btn.classList.remove("bad"); }, 600);
        sel = null;
      }
    }

    lefts.forEach(function (w) {
      var b = el("button", "mbtn", w);
      b.type = "button";
      b.addEventListener("click", function () { pickLeft(b, w); });
      colL.appendChild(b);
    });
    rights.forEach(function (k) {
      var b = el("button", "mbtn", k);
      b.type = "button";
      b.addEventListener("click", function () { pickRight(b, k); });
      colR.appendChild(b);
    });
    cols.appendChild(colL);
    cols.appendChild(colR);
    panel.appendChild(cols);
    panel.appendChild(el("div", "status", ""));
  }

  function gateQuestions(sheet) {
    var rand = mulberry32(sheet.n * 2654435761);
    var picks = [0, 4, 8].map(function (i) { return sheet.words[i % sheet.words.length]; });
    return picks.map(function (w) {
      var others = sheet.words
        .filter(function (x) { return x.ko !== w.ko; })
        .slice(0, 60)
        .map(function (x) { return x.ko; });
      var distract = shuffle(others, rand).slice(0, 3);
      var options = shuffle([w.ko].concat(distract), rand);
      return { en: w.en, ko: w.ko, options: options };
    });
  }

  function renderGate(panel, sheet) {
    clear(panel);
    panel.appendChild(el("h2", null, "Step 3 — Three questions"));
    panel.appendChild(el("p", "note",
      "Answer all three correctly, in a row. A wrong answer starts the three again."));
    panel.appendChild(stageBar(3));

    var qs = gateQuestions(sheet);
    var streak = 0;
    var attempts = 0;
    var bar = el("div", "status", "");
    var host = el("div", "gate-host");
    panel.appendChild(host);
    panel.appendChild(bar);

    function draw() {
      clear(host);
      var q = qs[streak];
      var box = el("div", "q");
      box.appendChild(el("div", "qtext", "What does “" + q.en + "” mean?"));
      var opts = el("div", "opts");
      q.options.forEach(function (ko) {
        var b = el("button", "opt", ko);
        b.type = "button";
        b.addEventListener("click", function () {
          if (b.disabled) return;
          attempts++;
          if (ko === q.ko) {
            b.classList.add("ok");
            host.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; });
            streak++;
            bar.className = "status ok";
            bar.textContent = streak + " of 3 correct.";
            if (streak === 3) {
              finishPass(attempts);
              return;
            }
            setTimeout(draw, 550);
          } else {
            b.classList.add("bad");
            host.querySelectorAll(".opt").forEach(function (x) {
              x.disabled = true;
              if (x.textContent === q.ko) x.classList.add("ok");
            });
            bar.className = "status bad";
            bar.textContent = "“" + q.en + "” is " + q.ko + ". The three start again.";
            streak = 0;
            setTimeout(draw, 1100);
          }
        });
        opts.appendChild(b);
      });
      box.appendChild(opts);
      host.appendChild(box);
    }

    function finishPass(tries) {
      clear(panel);
      panel.appendChild(el("h2", null, "Word practice complete"));
      panel.appendChild(stageBar(4));
      panel.appendChild(el("div", "unlock",
        "You may start Worksheet " + pad2(sheet.n) + " on paper. Print it and work by hand."));
      var when = new Date().toISOString().slice(0, 10);
      setSheetState(sheet.n, { gate: when, attempts: tries });
      gateRow(sheet, true, tries);
      var btn = el("a", "btn primary", "Print the sheet");
      btn.href = sheet.pdf;
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.style.marginTop = "12px";
      panel.appendChild(btn);
    }

    draw();
  }

  /* ---------- router ---------- */
  function route() {
    if (!DATA) return;
    var m = location.hash.match(/#\/ws\/(\d+)/);
    if (m) renderSheet(parseInt(m[1], 10));
    else renderList();
  }
  window.addEventListener("hashchange", route);

  fetch("data/worksheets.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (d) { DATA = d; markWho(); route(); })
    .catch(function (e) {
      app.textContent = "Could not load the worksheet list.";
      console.error(e);
    });
})();
