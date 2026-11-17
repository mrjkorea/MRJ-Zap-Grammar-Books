(function () {
  "use strict";

  var app = document.getElementById("mrj-app-root");
  var catalog = window.MRJ_CATALOG;
  var engine = window.MRJ_ENGINE;
  var progress = window.MRJ_ZAP_PROGRESS;
  var review = window.MRJ_REVIEW;
  var SEL_BOOK = "gz.book";
  var SEL_UNIT = "gz.unit";
  var CHUNILMUN_BOOK = "chunilmun-grammar-1";
  var CHUNILMUN2_BOOK = "chunilmun-grammar-2";

  function cmHashRoot(bookId) {
    return bookId === CHUNILMUN2_BOOK ? "chunilmun2" : "chunilmun";
  }
  var HUB_TITLE = "MRJ Grammar Practice Hub — ZAP & 천일문";
  var ZAP_HUB_TITLE = "MRJ Zap Grammar Books";
  var QUICK_TEST_URL = "https://mrjkorea.github.io/MRJ-Zap-Grammar-Books/quicktest/";
  var ZAP_LANES = {
    red: { title: "ZAP Red", kicker: "MRJ · RedZap" },
    blue: { title: "ZAP Blue", kicker: "MRJ · BlueZap" },
    green: { title: "ZAP Green", kicker: "MRJ · GreenZap" },
  };

  function $(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }

  function getSel(key, fallback) {
    try {
      return sessionStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setSel(key, val) {
    try {
      sessionStorage.setItem(key, val);
    } catch (e) {}
  }

  function studentLabel() {
    if (window.MRJ_STUDENT) return window.MRJ_STUDENT;
    if (window.MRJ_AUTH && window.MRJ_AUTH.student) return window.MRJ_AUTH.student() || "";
    return "";
  }

  function mrjTeacher() {
    try {
      if (window.MRJ_ZAP_TEACHER && typeof window.MRJ_ZAP_TEACHER.isActive === "function") {
        if (window.MRJ_ZAP_TEACHER.isActive()) return true;
      }
      var api = window.MRJSignin || window.MRJ_AUTH;
      return !!(api && typeof api.isTeacher === "function" && api.isTeacher());
    } catch (e) {
      return false;
    }
  }

  function practiceMustRetry(practiceId, bookId) {
    if (progress && typeof progress.mustRetryPractice === "function") {
      return progress.mustRetryPractice(practiceId, bookId);
    }
    return engine.mustRetry(practiceId);
  }

  function holdProgressLockUi() {
    return !!(progress && progress.shouldHoldLockUi && progress.shouldHoldLockUi());
  }

  function isChunilmunBook(bookId) {
    return bookId === CHUNILMUN_BOOK || /chunilmun/.test(bookId || "");
  }

  function isZapBook(bookId) {
    return !isChunilmunBook(bookId);
  }

  function zapLaneOf(bookId) {
    var id = String(bookId || "");
    if (/^zap-red-/.test(id)) return "red";
    if (/^zap-blue-/.test(id)) return "blue";
    if (/^zap-green-/.test(id)) return "green";
    return null;
  }

  function zapBooksInLane(lane) {
    return (catalog.books || []).filter(function (b) {
      return zapLaneOf(b.id) === lane;
    });
  }

  function laneBookSummary(lane) {
    var books = zapBooksInLane(lane).filter(function (b) {
      return b.enabled;
    });
    if (!books.length) return "Coming soon";
    var levels = books
      .map(function (b) {
        var m = String(b.id).match(/(\d+)$/);
        return m ? +m[1] : null;
      })
      .filter(function (n) {
        return n != null;
      });
    var name = lane.charAt(0).toUpperCase() + lane.slice(1);
    if (levels.length === books.length && levels.length) {
      var sequential = levels.every(function (n, i) {
        return i === 0 || n === levels[i - 1] + 1;
      });
      if (sequential) {
        return levels.length === 1 ? name + " " + levels[0] : name + " " + levels[0] + "–" + levels[levels.length - 1];
      }
    }
    return books
      .map(function (b) {
        return String(b.title || "").replace(/^ZAP\s+/i, "");
      })
      .join(" · ");
  }

  function zapLaneRoute(lane) {
    return "#/zap/" + lane;
  }

  function setDocumentTitle(title) {
    document.title = title;
  }

  function chunilmunUnitRoute(unitId, bookId) {
    var root = "#/" + cmHashRoot(bookId || CHUNILMUN_BOOK);
    if (!unitId) return root;
    if (/^wb-chapter-(\d+)$/.test(unitId)) {
      return root + "/chapter-" + unitId.match(/^wb-chapter-(\d+)$/)[1] + "/wb";
    }
    if (/^chapter-(\d+)$/.test(unitId)) {
      return root + "/chapter-" + unitId.match(/^chapter-(\d+)$/)[1] + "/sb";
    }
    if (/^review-/.test(unitId)) return root + "/" + unitId;
    return root;
  }

  function chunilmunUnitFromRoute(parts) {
    if (!parts || !parts[1]) return null;
    if (/^review-\d+$/.test(parts[1])) return parts[1];
    var m = parts[1].match(/^chapter-(\d+)$/i);
    if (!m) return null;
    var kind = (parts[2] || "sb").toLowerCase();
    return kind === "wb" ? "wb-chapter-" + m[1] : "chapter-" + m[1];
  }

  function chunilmunCatalog(bookId) {
    var units = catalog.units[bookId || CHUNILMUN_BOOK] || [];
    var chapters = [];
    var reviews = [];
    units.forEach(function (u) {
      if (/^review-/.test(u.id)) {
        reviews.push(u);
        return;
      }
      var m = u.id.match(/^chapter-(\d+)$/);
      if (!m) return;
      chapters.push({
        n: +m[1],
        title: u.title.replace(/^Ch\s*\d+\s*SB\s*—\s*/i, ""),
        sbId: u.id,
        wbId: "wb-chapter-" + m[1],
        sbLabel: u.title,
        wbLabel: (units.filter(function (x) {
          return x.id === "wb-chapter-" + m[1];
        })[0] || { title: "Ch " + m[1] + " WB" }).title,
      });
    });
    chapters.sort(function (a, b) {
      return a.n - b.n;
    });
    return { chapters: chapters, reviews: reviews };
  }

  function brandForBook(bookId) {
    if (isChunilmunBook(bookId)) {
      var cm = catalog.findBook(bookId) || catalog.findBook(CHUNILMUN_BOOK);
      return (cm && cm.appName) || "천일문 Grammar 1";
    }
    var book = catalog.findBook(bookId) || catalog.findBook("zap-green-1");
    var name = (book && book.appName) || engine.APP_NAME;
    return name + " · " + ZAP_HUB_TITLE;
  }

  function indexBackHref(bookId) {
    if (isChunilmunBook(bookId)) return chunilmunUnitRoute(getSel(SEL_UNIT, "chapter-01"), bookId);
    var id = bookId || getSel(SEL_BOOK, "zap-green-1");
    return "#/zap/" + id;
  }

  function zapBookRoute(bookId) {
    return "#/zap/" + (bookId || getSel(SEL_BOOK, "zap-green-1"));
  }

  function parseZapBookRoute(parts) {
    if (parts[0] !== "zap" || !parts[1]) return null;
    return parts[1];
  }

  function parseZapLane(parts) {
    if (!parts || parts[0] !== "zap" || parts.length !== 2) return null;
    return ZAP_LANES[parts[1]] ? parts[1] : null;
  }

  /* ---- Latest score beside the finished mark (Jay 2026-11-17) ----
     One progress request for the signed-in student, then each finished practice or
     chapter shows its newest try. No row and no sign-in mean no text: a score is
     never made up, added up or averaged. */
  function scoreApi() {
    return window.MRJ_LATEST_SCORE || null;
  }

  function scoreTextOf(s) {
    var api = scoreApi();
    return api && s ? api.scoreText(s) : "";
  }

  function scoreFor(slot) {
    var api = scoreApi();
    if (!api) return null;
    var many = slot.getAttribute("data-score-items");
    if (many) {
      var items = String(many).split("|").filter(Boolean);
      return api.pickNewest(api.all(), slot.getAttribute("data-score-program"), items);
    }
    return api.of(slot.getAttribute("data-score-program"), slot.getAttribute("data-score-item"));
  }

  function paintScoreSlot(slot) {
    var t = scoreTextOf(scoreFor(slot));
    slot.textContent = t;
    slot.className = slot.className.replace(/\s*has-score/g, "") + (t ? " has-score" : "");
    if (t) {
      slot.title = "Latest try · " + t;
      /* One number per row: drop the older local percentage chip. */
      var row = slot.parentNode;
      var dup = row && row.querySelector ? row.querySelector(".pv-score") : null;
      if (dup && dup.parentNode) dup.parentNode.removeChild(dup);
    } else slot.removeAttribute("title");
  }

  function scoreSlot(program, item) {
    var slot = $("span", "score-tag");
    slot.setAttribute("data-score-program", program);
    slot.setAttribute("data-score-item", item || "");
    paintScoreSlot(slot);
    return slot;
  }

  function unitScoreSlot(bookId, unitId, program) {
    var slot = $("span", "score-tag score-tag-unit");
    var key = catalog && catalog.unitKey ? catalog.unitKey(bookId, unitId) : "";
    var exs = (catalog && catalog.exercises && catalog.exercises[key]) || [];
    var items = [];
    for (var i = 0; i < exs.length; i++) {
      if (exs[i] && exs[i].practiceId) items.push(exs[i].practiceId);
    }
    slot.setAttribute("data-score-program", program || "greenzap");
    slot.setAttribute("data-score-items", items.join("|"));
    slot.title = "Latest try in this chapter";
    paintScoreSlot(slot);
    return slot;
  }

  function paintScores() {
    if (!scoreApi()) return;
    var slots = document.querySelectorAll(".score-tag[data-score-program]");
    for (var i = 0; i < slots.length; i++) paintScoreSlot(slots[i]);
  }

  function applyExerciseLock(btn, bookId, unitId, ex, index) {
    if (!progress) return;
    if (holdProgressLockUi()) return;
    var unitLocked = !progress.isUnitIdUnlocked(bookId, unitId);
    var exLocked = !progress.isExerciseUnlocked(bookId, unitId, index);
    if (unitLocked || exLocked) {
      btn.classList.add("locked");
      btn.setAttribute("aria-disabled", "true");
      btn.addEventListener("click", function (e) {
        if (mrjTeacher()) return;
        e.preventDefault();
        if (unitLocked) {
          alert("Finish the previous unit at 50% or higher on every exercise to unlock this unit.");
        } else {
          alert("Finish the previous exercise at 50% or higher before opening the next one.");
        }
      });
      btn.appendChild($("span", "lock-tag", unitLocked ? " 🔒 Unit locked" : " 🔒 Locked"));
      return;
    }
    if (progress.isPracticeDone(ex.practiceId, bookId)) {
      btn.classList.add("is-done");
      btn.appendChild($("span", "done-tag", " ✓ Done (≥50%)"));
    }
    if (practiceMustRetry(ex.practiceId, bookId)) {
      btn.appendChild($("span", "retry-tag", " · Please try again (score was under 50%)"));
    }
  }

  function unitTitleFor(bookId, unitId) {
    var units = (catalog.units && catalog.units[bookId]) || [];
    for (var i = 0; i < units.length; i++) {
      if (units[i].id === unitId) return units[i].title || unitId;
    }
    return unitId;
  }

  function appendTeacherStartHere(listRow, bookId, unitId, ex, index) {
    if (!mrjTeacher()) return;
    var btn = $("button", "mrj-zap-start-here-btn", "Start from here");
    btn.type = "button";
    btn.setAttribute("aria-label", "Set student start at " + (ex.title || ex.slug));
    btn.onclick = function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var api = window.MRJ_ZAP_TEACHER;
      if (!api || typeof api.setStartPointForExercise !== "function") return;
      var row = {
        unitId: unitId,
        slug: ex.slug,
        practiceId: ex.practiceId,
        unitTitle: unitTitleFor(bookId, unitId),
        exTitle: ex.title || ex.slug,
        exerciseIndex: index,
      };
      api.setStartPointForExercise(bookId, row).then(function (res) {
        if (res && res.ok) route();
      });
    };
    listRow.appendChild(btn);
  }

  function practiceHref(bookId, unitId, slug) {
    return "#/p/" + bookId + "/" + unitId + "/" + slug;
  }

  function applyBookTheme(bookId) {
    var id = bookId || getSel(SEL_BOOK, "zap-green-1");
    var attr = isChunilmunBook(id)
      ? "chunilmun-grammar-1"
      : /red/.test(id)
        ? "red"
        : /blue/.test(id)
          ? "blue"
          : "green";
    document.documentElement.setAttribute("data-book", attr);
    document.documentElement.setAttribute(
      "data-view",
      /^#\/p\//.test(location.hash) ? "practice" : "index"
    );
  }

  function applyHubTheme() {
    document.documentElement.setAttribute("data-book", "hub");
    document.documentElement.setAttribute("data-view", "hub");
  }

  function applyLaneTheme(lane) {
    document.documentElement.setAttribute("data-book", lane);
    document.documentElement.setAttribute("data-view", "lane");
  }

  function itemDisplayLabel(item, idx) {
    if (item && item.label) return String(item.label);
    return "Q" + (idx + 1);
  }

  function sectionDef(practice, sectionId) {
    var secs = practice.sections || [];
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].id === sectionId) return secs[i];
    }
    return null;
  }

  function introKoForPractice(practice) {
    if (practice.introKo) return practice.introKo;
    var secs = practice.sections || [];
    if (!secs.length) return "";
    return secs
      .map(function (s) {
        var tag = s.answerModeTag || "";
        var modeShort = tag.indexOf("·") >= 0 ? tag.split("·")[1].trim() : tag;
        var title = s.title || (s.id ? "Section " + s.id : "Section");
        return title + " " + s.itemCount + "문항(" + modeShort + ")";
      })
      .join(", ");
  }

  function sectionBannerTitle(item, practice) {
    if (item.sectionTitle) return item.sectionTitle;
    var def = item.section ? sectionDef(practice, item.section) : null;
    if (def && def.title) return def.title;
    if (item.section) return "Section " + item.section;
    return "";
  }

  function sectionBannerInstruction(item, practice) {
    if (item.sectionInstructionKo) return item.sectionInstructionKo;
    var def = item.section ? sectionDef(practice, item.section) : null;
    if (def && def.instructionKo) return def.instructionKo;
    return "";
  }

  function sectionBannerModeTag(item, practice) {
    if (item.answerModeTag) return item.answerModeTag;
    var def = item.section ? sectionDef(practice, item.section) : null;
    if (def && def.answerModeTag) return def.answerModeTag;
    return "";
  }

  function appendModeChip(parent, tag) {
    if (!tag) return;
    parent.appendChild($("span", "mode-chip", tag));
  }

  function sectionWordBank(practice, sectionId) {
    var sections = practice.sections || [];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].id === sectionId && sections[i].wordBank && sections[i].wordBank.length) {
        return sections[i].wordBank;
      }
    }
    return null;
  }

  function practiceUsesSectionWordBanks(practice) {
    return (practice.sections || []).some(function (s) {
      return s.wordBank && s.wordBank.length;
    });
  }

  function appendWordBankEl(parent, words) {
    if (!words || !words.length) return;
    var bank = $("div", "word-bank");
    words.forEach(function (w) {
      bank.appendChild($("span", null, w));
    });
    parent.appendChild(bank);
  }

  function appendSectionBanner(form, item, practice, lastSection) {
    if (!item.section || item.section === lastSection) return lastSection;
    var banner = $("div", "section-banner");
    var head = $("div", "section-banner-head");
    head.appendChild($("span", "section-banner-title", sectionBannerTitle(item, practice)));
    appendModeChip(head, sectionBannerModeTag(item, practice));
    banner.appendChild(head);
    var instr = sectionBannerInstruction(item, practice);
    if (instr) banner.appendChild($("div", "section-banner-instr", instr));
    appendWordBankEl(banner, sectionWordBank(practice, item.section));
    form.appendChild(banner);
    return item.section;
  }

  function inputPlaceholder(item) {
    if (item.answerMode === "match") return "";
    if (item.answerMode === "words") return "빈칸 말만";
    if (item.answerMode === "sentence") return "문장 전체를 쓰세요";
    return "";
  }

  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededShuffle(list, seed) {
    var arr = list.slice();
    var state = seed >>> 0;
    function rnd() {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 4294967296;
    }
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function matchRightOrder(item, practiceId) {
    var rights = (item.pairs || []).map(function (p) {
      return p.right;
    });
    return seededShuffle(rights, hashSeed(practiceId + ":" + item.id + ":right"));
  }

  function draftStorageKey(practice) {
    var pid = engine.practiceIdOf(practice);
    var ver = practice.sectionsVersion != null ? practice.sectionsVersion : 0;
    return "gz.draft:" + pid + ":v" + ver;
  }

  function clearStaleDrafts(practice) {
    var key = draftStorageKey(practice);
    try {
      var keys = [];
      for (var i = 0; i < sessionStorage.length; i++) keys.push(sessionStorage.key(i));
      keys.forEach(function (k) {
        if (k && k.indexOf("gz.draft:") === 0 && k !== key) sessionStorage.removeItem(k);
      });
    } catch (e) {}
  }

  function renderPracticeIntro(practice) {
    var intro = introKoForPractice(practice);
    if (intro) app.appendChild($("p", "intro-ko", intro));
    var secs = practice.sections || [];
    if (!secs.length) return;
    var row = $("div", "section-intro-row");
    secs.forEach(function (s) {
      var cell = $("div", "section-intro-cell");
      cell.appendChild($("span", "section-intro-title", s.title || ("Section " + s.id)));
      if (s.answerModeTag) appendModeChip(cell, s.answerModeTag);
      row.appendChild(cell);
    });
    app.appendChild(row);
  }

  function escapeHtmlText(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /** Book stems: [wrong] → underline; preserve <u> from scan-backed JSON. */
  function promptEnToHtml(raw) {
    var s = String(raw || "");
    var under = [];
    s = s.replace(/<u>([\s\S]*?)<\/u>/gi, function (_, inner) {
      var tok = "\x00U" + under.length + "\x00";
      under.push(escapeHtmlText(inner));
      return tok;
    });
    s = escapeHtmlText(s);
    s = s.replace(/\[([^\[\]]+)\]/g, '<span class="q-mark">$1</span>');
    for (var i = 0; i < under.length; i++) {
      s = s.split("\x00U" + i + "\x00").join('<span class="q-mark">' + under[i] + "</span>");
    }
    return s.replace(/\n/g, "<br>");
  }

  function appendPromptLines(card, item) {
    if (item.image) {
      var img = document.createElement("img");
      img.className = "q-image";
      img.src = item.image;
      img.alt = "";
      img.loading = "lazy";
      card.appendChild(img);
    }
    if (item.promptKo) {
      var ko = $("div", "q-ko");
      ko.style.whiteSpace = "pre-line";
      ko.textContent = item.promptKo;
      card.appendChild(ko);
    }
    if (item.promptEn) {
      var en = $("div", "q-en");
      en.innerHTML = promptEnToHtml(item.promptEn);
      card.appendChild(en);
    }
    if (item.hintKo) card.appendChild($("div", "q-note", item.hintKo));
    if (item.noteKo) card.appendChild($("div", "q-note", item.noteKo));
    // Blank = box rule notes (see README): never reveal the answer, only how to type it
    if (item.sharedAnswer) card.appendChild($("div", "q-note", "※ 두 빈칸에 공통으로 들어갈 한 단어를 한 번만 쓰세요."));
    if (item.phraseBlanks) card.appendChild($("div", "q-note", "※ 이 문항은 한 칸에 두 단어 이상을 쓸 수 있어요."));
  }

  function renderExampleCard(item) {
    var card = $("div", "q-card example-card");
    var head = $("div", "q-head");
    head.appendChild($("span", "q-num", itemDisplayLabel(item, 0) + " · 예시 (채점 안 함)"));
    card.appendChild(head);
    appendPromptLines(card, item);
    if (item.exampleAnswer) {
      card.appendChild($("div", "example-answer", "예시 답: " + item.exampleAnswer));
    }
    return card;
  }

  function renderMatchWidget(card, item, practiceId, matchStore) {
    var stateKey = item.id;
    if (!matchStore[stateKey]) {
      matchStore[stateKey] = { selectedLeft: null, links: {} };
    }
    var st = matchStore[stateKey];
    var rights = matchRightOrder(item, practiceId);
    var lefts = (item.pairs || []).map(function (p) {
      return p.left;
    });
    var wrap = $("div", "match-wrap");
    wrap.setAttribute("data-match-id", item.id);
    var cols = $("div", "match-cols");
    var colL = $("div", "match-col match-col-left");
    var colR = $("div", "match-col match-col-right");
    colL.appendChild($("div", "match-col-title", "왼쪽"));
    colR.appendChild($("div", "match-col-title", "오른쪽"));

    function pairIndexForLeft(leftVal) {
      if (!st.links[leftVal]) return 0;
      for (var i = 0; i < lefts.length; i++) {
        if (lefts[i] === leftVal) return i + 1;
      }
      return 0;
    }

    function refreshButtons() {
      colL.querySelectorAll(".match-btn-left").forEach(function (btn) {
        var lv = btn.getAttribute("data-value");
        var badge = btn.querySelector(".match-badge");
        var idx = pairIndexForLeft(lv);
        btn.classList.toggle("match-selected", st.selectedLeft === lv);
        btn.classList.toggle("match-linked", !!st.links[lv]);
        if (badge) {
          badge.textContent = idx ? String(idx) : "";
          badge.style.display = idx ? "" : "none";
        }
      });
      colR.querySelectorAll(".match-btn-right").forEach(function (btn) {
        var rv = btn.getAttribute("data-value");
        var used = false;
        var badgeNum = 0;
        Object.keys(st.links).forEach(function (lk) {
          if (st.links[lk] === rv) {
            used = true;
            badgeNum = pairIndexForLeft(lk);
          }
        });
        btn.classList.toggle("match-linked", used);
        var badge = btn.querySelector(".match-badge");
        if (badge) {
          badge.textContent = badgeNum ? String(badgeNum) : "";
          badge.style.display = badgeNum ? "" : "none";
        }
      });
    }

    lefts.forEach(function (lv) {
      var btn = $("button", "match-btn match-btn-left");
      btn.type = "button";
      btn.setAttribute("data-value", lv);
      btn.appendChild($("span", "match-badge", ""));
      btn.appendChild($("span", "match-label", lv));
      btn.onclick = function () {
        if (st.links[lv]) {
          delete st.links[lv];
          st.selectedLeft = lv;
        } else {
          st.selectedLeft = lv;
        }
        refreshButtons();
      };
      colL.appendChild(btn);
    });

    rights.forEach(function (rv) {
      var btn = $("button", "match-btn match-btn-right");
      btn.type = "button";
      btn.setAttribute("data-value", rv);
      btn.appendChild($("span", "match-badge", ""));
      btn.appendChild($("span", "match-label", rv));
      btn.onclick = function () {
        if (!st.selectedLeft) return;
        var sl = st.selectedLeft;
        Object.keys(st.links).forEach(function (lk) {
          if (st.links[lk] === rv) delete st.links[lk];
        });
        st.links[sl] = rv;
        st.selectedLeft = null;
        refreshButtons();
      };
      colR.appendChild(btn);
    });

    cols.appendChild(colL);
    cols.appendChild(colR);
    wrap.appendChild(cols);
    wrap.appendChild($("p", "match-hint", "왼쪽을 누른 다음 오른쪽을 눌러 연결하세요. 연결을 바꾸려면 왼쪽을 다시 누르세요."));
    card.appendChild(wrap);
    refreshButtons();
  }

  function appendChoiceLabel(lab, ch, index, total) {
    if (total > 2) lab.appendChild(document.createTextNode(index + 1 + ". "));
    var span = document.createElement("span");
    span.className = "mc-choice-text";
    span.innerHTML = promptEnToHtml(ch);
    lab.appendChild(span);
  }

  function renderMcOptions(parent, item, opts) {
    opts = opts || {};
    var choices = opts.choices || item.choices || [];
    var multi = !!opts.multi;
    var name = opts.name || item.id;
    var box = $("div", "mc-options" + (multi ? " mc-multi" : ""));
    choices.forEach(function (ch, ci) {
      var lab = document.createElement("label");
      var inp = document.createElement("input");
      inp.type = multi ? "checkbox" : "radio";
      inp.name = name;
      inp.value = ch;
      if (!multi) inp.required = true;
      lab.appendChild(inp);
      lab.appendChild(document.createTextNode(" "));
      appendChoiceLabel(lab, ch, ci, choices.length);
      box.appendChild(lab);
    });
    parent.appendChild(box);
    return box;
  }

  function renderOxWidget(card, item, idx) {
    var wrap = $("div", "ox-widget");
    renderMcOptions(wrap, { id: item.id, choices: ["O", "X"] }, { choices: ["O", "X"] });
    var rewrite = $("div", "ox-rewrite");
    rewrite.hidden = true;
    rewrite.appendChild($("div", "ox-rewrite-label", "X이면, 틀린 부분만 바르게 고친 말을 쓰세요."));
    var inp = document.createElement("input");
    inp.type = "text";
    inp.name = item.id + "_rewrite";
    inp.autocomplete = "off";
    inp.placeholder = "고친 말만";
    inp.setAttribute("aria-label", "Correction for " + itemDisplayLabel(item, idx));
    rewrite.appendChild(inp);
    wrap.appendChild(rewrite);
    wrap.querySelectorAll('input[type="radio"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        var show = radio.checked && radio.value === "X";
        var anyX = wrap.querySelector('input[value="X"]:checked');
        rewrite.hidden = !anyX;
        inp.required = !!anyX;
        if (!show && !anyX) inp.value = "";
      });
    });
    card.appendChild(wrap);
  }

  function renderPartsWidget(card, item, idx) {
    var spec = item.parts || [];
    spec.forEach(function (part, pi) {
      var block = $("div", "part-block");
      if (part.label) block.appendChild($("div", "part-label", part.label));
      if (part.kind === "mc") {
        renderMcOptions(block, item, { choices: part.choices || [], name: item.id + "_p" + pi });
      } else {
        var inp = document.createElement("input");
        inp.type = "text";
        inp.name = item.id + "_p" + pi;
        inp.autocomplete = "off";
        inp.required = true;
        inp.placeholder = part.placeholder || "여기에 쓰세요";
        inp.setAttribute("aria-label", (part.label || "Answer") + " " + itemDisplayLabel(item, idx));
        block.appendChild(inp);
      }
      card.appendChild(block);
    });
  }

  function renderQuestionCard(item, idx, practiceId, matchStore) {
    var card = $("div", "q-card");
    var head = $("div", "q-head");
    head.appendChild($("span", "q-num", itemDisplayLabel(item, idx)));
    appendModeChip(head, item.answerModeTag);
    card.appendChild(head);
    appendPromptLines(card, item);

    if (item.type === "match") {
      renderMatchWidget(card, item, practiceId || "", matchStore || {});
      return card;
    }

    if (item.type === "ox") {
      renderOxWidget(card, item, idx);
    } else if (item.type === "parts") {
      renderPartsWidget(card, item, idx);
    } else if (item.type === "mc") {
      renderMcOptions(card, item, { multi: item.select === "multi" });
      if (item.select === "multi") {
        card.appendChild($("p", "mc-multi-hint", "해당하는 것을 모두 누르세요."));
      }
    } else {
      var blanks = item.blanks || 1;
      var row = $("div", "blank-row");
      var ph = inputPlaceholder(item);
      if (blanks <= 1) {
        var inp = document.createElement("input");
        inp.type = "text";
        inp.name = item.id;
        inp.autocomplete = "off";
        inp.required = true;
        if (ph) inp.placeholder = ph;
        inp.setAttribute("aria-label", "Answer for " + itemDisplayLabel(item, idx));
        row.appendChild(inp);
      } else {
        var partLabels = item.blankPartLabels;
        for (var b = 0; b < blanks; b++) {
          var slot = $("label", "blank-slot");
          var lbl =
            partLabels && partLabels[b] != null && String(partLabels[b]).length
              ? String(partLabels[b])
              : String(b + 1);
          slot.appendChild($("span", "blank-num", lbl));
          var inp2 = document.createElement("input");
          inp2.type = "text";
          inp2.name = item.id + "_" + b;
          inp2.autocomplete = "off";
          inp2.required = true;
          if (ph) inp2.placeholder = ph;
          inp2.setAttribute("aria-label", "Answer part " + (b + 1));
          slot.appendChild(inp2);
          row.appendChild(slot);
        }
      }
      card.appendChild(row);
    }
    return card;
  }

  function walkPracticeItems(practice, onItem) {
    var lastSection = null;
    (practice.items || []).forEach(function (item, idx) {
      if (item.section) lastSection = item.section;
      onItem(item, idx, lastSection);
    });
  }

  function selfTestPracticeRender(practice) {
    var graded = 0;
    var examples = 0;
    var banners = 0;
    var last = null;
    (practice.items || []).forEach(function (item) {
      if (item.section && item.section !== last) {
        banners++;
        last = item.section;
      }
      if (item.displayOnly) examples++;
      else graded++;
    });
    return { graded: graded, examples: examples, banners: banners };
  }

  function parsePracticeRoute(parts) {
    if (parts[0] !== "p" || !parts[1]) return null;
    if (parts.length >= 4) {
      return { bookId: parts[1], unitId: parts[2], slug: parts[3] };
    }
    return { bookId: null, unitId: null, slug: parts[1] };
  }

  function route() {
    routeView();
    paintScores();
  }

  function routeView() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var parts = hash.split("/").filter(Boolean);
    var pr = parsePracticeRoute(parts);
    if (pr) {
      renderPractice(pr);
      return;
    }
    if (parts[0] === "zap") {
      var zapLane = parseZapLane(parts);
      if (zapLane) {
        renderZapLane(zapLane);
        return;
      }
      var zapBook = parseZapBookRoute(parts);
      if (zapBook && catalog.findBook(zapBook) && isZapBook(zapBook)) {
        renderZapBook(zapBook);
        return;
      }
      renderZapIndex();
      return;
    }
    if (parts[0] === "chunilmun" || parts[0] === "chunilmun2") {
      var cmBook = parts[0] === "chunilmun2" ? CHUNILMUN2_BOOK : CHUNILMUN_BOOK;
      var unitId = chunilmunUnitFromRoute(parts);
      if (unitId) {
        renderChunilmunUnit(unitId, cmBook);
      } else {
        renderChunilmunIndex(cmBook);
      }
      return;
    }
    renderHomeHub();
  }

  function topbar(backHref, brandText, backLabel) {
    var bar = $("div", "topbar");
    if (backHref) {
      var label = backLabel;
      if (!label) {
        if (backHref === "#/") label = "← Home";
        else if (backHref === "#/chunilmun" || backHref === "#/chunilmun2") label = "← Chapters";
        else if (backHref === "#/zap") label = "← ZAP colors";
        else if (backHref === "#/zap/red") label = "← ZAP Red";
        else if (backHref === "#/zap/blue") label = "← ZAP Blue";
        else if (backHref === "#/zap/green") label = "← ZAP Green";
        else label = "← Back";
      }
      var a = $("a", "back-link", label);
      a.href = backHref;
      bar.appendChild(a);
    }
    bar.appendChild($("div", "brand", brandText || brandForBook(getSel(SEL_BOOK, "zap-green-1"))));
    var pill = $("span", "student-pill", studentLabel() || "Signed in");
    bar.appendChild(pill);
    return bar;
  }

  function makeHubLink(className, href, kicker, title, sub) {
    var a = document.createElement("a");
    a.className = "hub-entry " + className;
    a.href = href;
    a.appendChild($("span", "hub-entry-kicker", kicker));
    a.appendChild(hubTitleEl(title));
    if (sub) a.appendChild($("span", "hub-entry-sub", sub));
    return a;
  }

  function hubTitleEl(title) {
    var el = $("span", "hub-entry-title");
    String(title).split("\n").forEach(function (line, i) {
      if (i) el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(line));
    });
    return el;
  }

  function makeHubSoon(kicker, title) {
    var b = $("button", "hub-entry hub-entry-soon");
    b.type = "button";
    b.disabled = true;
    b.setAttribute("aria-disabled", "true");
    b.setAttribute("aria-label", String(title).replace(/\n/g, " ") + " — Coming soon");
    b.appendChild($("span", "hub-entry-kicker", kicker));
    b.appendChild(hubTitleEl(title));
    b.appendChild($("span", "hub-entry-sub hub-soon-label", "Coming soon"));
    return b;
  }

  function makeZapLaneCard(lane) {
    var meta = ZAP_LANES[lane];
    return makeHubLink(
      "hub-entry-" + lane,
      zapLaneRoute(lane),
      meta.kicker,
      meta.title,
      laneBookSummary(lane)
    );
  }

  function renderHomeHub() {
    app.innerHTML = "";
    applyHubTheme();
    setDocumentTitle(HUB_TITLE);
    app.appendChild(topbar(null, "MRJ Grammar Practice Hub"));
    app.appendChild($("h1", null, "Choose your book series"));
    app.appendChild(
      $("p", "lead", "Pick a ZAP color, or a 천일문 Middle School Grammar book. Each ZAP color opens only that series.")
    );

    var stack = $("div", "hub-stack");

    var zapBlock = $("section", "hub-block hub-block-neutral");
    zapBlock.appendChild($("h2", "hub-block-title", "ZAP Grammar"));
    zapBlock.appendChild(
      $("p", "hub-block-lead", "Tap Red, Blue, or Green. Each button opens that color’s book list.")
    );
    var zapGrid = $("div", "hub-lane-grid");
    ["red", "blue", "green"].forEach(function (lane) {
      zapGrid.appendChild(makeZapLaneCard(lane));
    });
    zapBlock.appendChild(zapGrid);
    stack.appendChild(zapBlock);

    stack.appendChild($("div", "hub-divider", "Different publisher — 천일문 · 쎄듀 CEDU"));

    var cmBlock = $("section", "hub-block hub-block-chunilmun");
    cmBlock.appendChild($("h2", "hub-block-title", "천일문"));
    cmBlock.appendChild(
      $("p", "hub-block-lead", "Middle School Grammar · Student Book and Workbook chapter lists.")
    );
    var cmGrid = $("div", "hub-lane-grid");
    cmGrid.appendChild(
      makeHubLink(
        "hub-entry-chunilmun",
        "#/chunilmun",
        "천일문",
        "Middle School\nGrammar 1",
        "Chapter list · SB / WB"
      )
    );
    cmGrid.appendChild(
      makeHubLink(
        "hub-entry-chunilmun",
        "#/chunilmun2",
        "천일문",
        "Middle School\nGrammar 2",
        "Chapter list · SB / WB"
      )
    );
    cmGrid.appendChild(makeHubSoon("천일문", "Middle School\nGrammar 3"));
    cmBlock.appendChild(cmGrid);
    stack.appendChild(cmBlock);

    var qtBlock = $("section", "hub-block hub-block-neutral");
    qtBlock.appendChild($("h2", "hub-block-title", "Quick Test · 중학 영문법"));
    qtBlock.appendChild(
      $("p", "hub-block-lead", "25 questions, timed. T3 and F3 give you 15 minutes, TF gives you 5. Pass at 23 of 25, and you may try again as often as you like.")
    );
    var qtGrid = $("div", "hub-lane-grid");
    var qtLink = makeHubLink("hub-entry-quick", QUICK_TEST_URL, "Quick Test", "빠른 문법 테스트", "50 grammar points · 3 test types");
    qtLink.target = "_blank";
    qtLink.rel = "noopener";
    qtGrid.appendChild(qtLink);
    qtBlock.appendChild(qtGrid);
    stack.appendChild(qtBlock);

    app.appendChild(stack);
    app.appendChild(
      $("p", "note", "Timer: when time runs out, your answers are submitted automatically (you cannot change them after that).")
    );
  }

  function decorateChunilmunPick(link, unitId, bookId) {
    bookId = bookId || CHUNILMUN_BOOK;
    if (!progress || !unitId) return;
    if (holdProgressLockUi()) return;
    var st = progress.unitStatusLabel(bookId, unitId);
    if (st === "locked") {
      link.classList.add("locked");
      link.addEventListener("click", function (e) {
        if (mrjTeacher()) return;
        e.preventDefault();
        alert("Finish the previous 천일문 set at 50%+ on every exercise to unlock this one.");
      });
      return;
    }
    if (st === "done") link.classList.add("is-done");
    else if (st === "retry") link.classList.add("needs-retry");
    var sum = progress.unitProgressSummary(bookId, unitId);
    if (sum.total) {
      link.title = (link.title ? link.title + " · " : "") + sum.done + "/" + sum.total + " done (≥50%)";
    }
  }

  function renderChunilmunIndex(bookId) {
    bookId = bookId || CHUNILMUN_BOOK;
    var book = catalog.findBook(bookId);
    var appName = (book && book.appName) || "천일문 Grammar 1";
    var root = "#/" + cmHashRoot(bookId);
    app.innerHTML = "";
    setSel(SEL_BOOK, bookId);
    applyBookTheme(bookId);
    setDocumentTitle(appName + " · CEDU · MRJ Practice Hub");
    var bar = topbar("#/", appName + " · CEDU");
    app.appendChild(bar);
    app.appendChild($("h1", null, appName));
    app.appendChild(
      $("p", "lead", "Pick a chapter, then Student Book (SB) or Workbook (WB). Each opens that chapter’s practice list.")
    );

    var meta = chunilmunCatalog(bookId);
    var list = $("div", "cm-chapter-list");
    meta.chapters.forEach(function (ch) {
      var row = $("div", "cm-chapter-row");
      row.appendChild($("span", "cm-chapter-num", String(ch.n).padStart(2, "0")));
      var info = $("div", "cm-chapter-info");
      info.appendChild($("span", "cm-chapter-label", "Chapter " + ch.n));
      info.appendChild($("span", "cm-chapter-topic", ch.title));
      row.appendChild(info);
      var actions = $("div", "cm-chapter-actions");
      var sb = document.createElement("a");
      sb.className = "cm-pick cm-pick-sb";
      sb.href = root + "/chapter-" + String(ch.n).padStart(2, "0") + "/sb";
      sb.textContent = "Student Book";
      var wb = document.createElement("a");
      wb.className = "cm-pick cm-pick-wb";
      wb.href = root + "/chapter-" + String(ch.n).padStart(2, "0") + "/wb";
      wb.textContent = "Workbook";
      if (progress) {
        decorateChunilmunPick(sb, ch.sbId, bookId);
        decorateChunilmunPick(wb, ch.wbId, bookId);
      }
      /* The score comes from the sheet, not from the progress pack, so it shows
         even while the pack is still loading. */
      sb.appendChild(unitScoreSlot(bookId, ch.sbId, "greenzap"));
      wb.appendChild(unitScoreSlot(bookId, ch.wbId, "greenzap"));
      actions.appendChild(sb);
      actions.appendChild(wb);
      row.appendChild(actions);
      list.appendChild(row);
    });
    app.appendChild(list);

    if (meta.reviews.length) {
      app.appendChild($("h2", "cm-reviews-title", "총괄평가"));
      var revWrap = $("div", "cm-review-list");
      meta.reviews.forEach(function (r) {
        var a = document.createElement("a");
        a.className = "cm-review-btn";
        a.href = root + "/" + r.id;
        a.textContent = r.title.replace(/^Ch\s*\d+\s*/, "");
        if (progress) decorateChunilmunPick(a, r.id, bookId);
        a.appendChild(unitScoreSlot(bookId, r.id, "greenzap"));
        revWrap.appendChild(a);
      });
      app.appendChild(revWrap);
    }

    app.appendChild(
      $("p", "note", "Not a ZAP book — 천일문 is published by 쎄듀 (CEDU). Use the SB/WB buttons so you always know which book you are in.")
    );
  }

  function renderChunilmunUnit(unitId, bookId) {
    bookId = bookId || CHUNILMUN_BOOK;
    var book = catalog.findBook(bookId);
    var appName = (book && book.appName) || "천일문 Grammar 1";
    setSel(SEL_BOOK, bookId);
    setSel(SEL_UNIT, unitId);
    var units = catalog.units[bookId] || [];
    var unitMeta = units.filter(function (u) {
      return u.id === unitId;
    })[0];
    var heading = unitMeta ? unitMeta.title : "천일문 · Practice";
    renderBookIndex({
      bookId: bookId,
      unitId: unitId,
      fixedUnitId: unitId,
      backHref: "#/" + cmHashRoot(bookId),
      pageTitle: appName + " · " + heading,
      heading: heading,
      lead: "3 · 연습 고르기 — tap a set below to start (timed).",
      bookFilter: function (b) {
        return b.id === bookId;
      },
      hideBookPicker: true,
      hideUnitPicker: true,
      chunilmunUnitBanner: true,
    });
  }

  function renderZapLane(lane) {
    var meta = ZAP_LANES[lane];
    if (!meta) {
      renderZapIndex();
      return;
    }
    var books = zapBooksInLane(lane);
    app.innerHTML = "";
    applyLaneTheme(lane);
    setDocumentTitle(meta.title + " · " + ZAP_HUB_TITLE);
    app.appendChild(topbar("#/", meta.title));
    app.appendChild($("h1", null, meta.title));
    app.appendChild($("p", "lead", "Choose a book, then pick a unit on the next screen."));
    var list = $("div", "lane-books");
    books.forEach(function (b) {
      var level = (String(b.id).match(/(\d+)$/) || ["", ""])[1];
      if (!b.enabled) {
        var soon = $("div", "lane-book lane-book-" + lane + " is-soon");
        soon.setAttribute("aria-disabled", "true");
        soon.appendChild($("span", "lane-book-kicker", b.appName || b.title));
        soon.appendChild($("span", "lane-book-title", b.title));
        soon.appendChild($("span", "lane-book-sub", "Coming soon"));
        list.appendChild(soon);
        return;
      }
      var a = document.createElement("a");
      a.className = "lane-book lane-book-" + lane;
      a.href = "#/zap/" + b.id;
      a.appendChild($("span", "lane-book-kicker", b.appName || meta.kicker));
      a.appendChild($("span", "lane-book-title", b.title));
      if (level) a.appendChild($("span", "lane-book-level", level));
      list.appendChild(a);
    });
    if (!books.length) list.appendChild($("p", "note", "No books in this color yet."));
    app.appendChild(list);
  }

  function renderZapIndex() {
    app.innerHTML = "";
    applyHubTheme();
    setDocumentTitle(ZAP_HUB_TITLE);
    app.appendChild(topbar("#/", "ZAP books"));
    app.appendChild($("h1", null, "Choose a ZAP color"));
    app.appendChild($("p", "lead", "Red, Blue, and Green each open their own book list."));
    var grid = $("div", "hub-lane-grid");
    ["red", "blue", "green"].forEach(function (lane) {
      grid.appendChild(makeZapLaneCard(lane));
    });
    app.appendChild(grid);
  }

  function renderZapBook(bookId) {
    var lane = zapLaneOf(bookId);
    if (!bookId || !lane || !catalog.findBook(bookId)) {
      bookId = "zap-green-1";
      lane = "green";
    }
    setSel(SEL_BOOK, bookId);
    var book = catalog.findBook(bookId);
    renderBookIndex({
      bookId: bookId,
      backHref: "#/zap/" + lane,
      pageTitle: (book && book.title) || "ZAP",
      heading: (book && book.title) || "ZAP book",
      lead: "Unit map — finish each unit at 50%+ on every exercise to unlock the next.",
      bookFilter: function (b) {
        return zapLaneOf(b.id) === lane;
      },
      hideBookPicker: true,
    });
  }

  function renderBookIndex(opts) {
    opts = opts || {};
    app.innerHTML = "";
    var bookId = opts.bookId || getSel(SEL_BOOK, "zap-green-1");
    if (isChunilmunBook(bookId)) setSel(SEL_BOOK, bookId);
    applyBookTheme(bookId);
    setDocumentTitle(opts.pageTitle || brandForBook(bookId));
    app.appendChild(topbar(opts.backHref || null, brandForBook(bookId)));
    app.appendChild($("h1", null, opts.heading || "Practice index"));
    if (opts.lead) app.appendChild($("p", "lead", opts.lead));

    var unitId = opts.unitId || getSel(SEL_UNIT, isChunilmunBook(bookId) ? "chapter-01" : "unit-01");

    if (opts.chunilmunUnitBanner && unitId) {
      var kind = /^wb-/.test(unitId) ? "Workbook (WB)" : /^review-/.test(unitId) ? "총괄평가" : "Student Book (SB)";
      var banner = $("div", "cm-unit-banner");
      banner.appendChild($("span", "cm-unit-kind", kind));
      banner.appendChild(
        $("span", "cm-unit-hint", /^review-/.test(unitId) ? "Comprehensive review" : "Chapter practices only — switch SB/WB from the chapter list.")
      );
      app.appendChild(banner);
    }

    var panel = $("div", "panel");
    var grid = $("div", "grid-2");

    var bookField = $("div");
    if (!opts.hideBookPicker) {
      bookField.appendChild($("label", "field-label", "Book"));
    }
    var bookSel = $("select");
    catalog.books.forEach(function (b) {
      if (opts.bookFilter && !opts.bookFilter(b)) return;
      var opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = b.title + (b.enabled ? "" : " (coming soon)");
      opt.disabled = !b.enabled;
      if (b.id === bookId && b.enabled) opt.selected = true;
      bookSel.appendChild(opt);
    });
    if (!bookSel.value) {
      bookSel.value = "zap-green-1";
      bookId = "zap-green-1";
    }
    bookField.appendChild(bookSel);
    if (!opts.hideBookPicker) grid.appendChild(bookField);
    else {
      bookField.className = "pv-sr-only";
      grid.appendChild(bookField);
    }

    var unitField = $("div");
    if (!opts.hideUnitPicker) unitField.appendChild($("label", "field-label", "Unit"));
    var unitSel = $("select");
    var units = catalog.units[bookId] || [];
    if (opts.fixedUnitId) {
      units = units.filter(function (u) {
        return u.id === opts.fixedUnitId;
      });
    }
    units.forEach(function (u) {
      var opt = document.createElement("option");
      opt.value = u.id;
      opt.textContent = u.title + (u.enabled ? "" : " (coming soon)");
      opt.disabled = !u.enabled;
      if (progress && u.enabled && !progress.isUnitIdUnlocked(bookId, u.id)) {
        opt.disabled = true;
        opt.textContent = u.title + " (locked)";
      }
      if (u.id === unitId && u.enabled) opt.selected = true;
      unitSel.appendChild(opt);
    });
    unitField.appendChild(unitSel);
    if (!opts.hideUnitPicker) grid.appendChild(unitField);
    else {
      unitField.className = "pv-sr-only";
      grid.appendChild(unitField);
    }

    panel.appendChild(grid);

    var listTitle = $("h2", null, "Exercises");
    listTitle.style.fontSize = "1.15rem";
    listTitle.style.marginTop = "1rem";
    panel.appendChild(listTitle);

    var list = $("div", "exercise-list");
    function fillExercises() {
      list.innerHTML = "";
      var key = catalog.unitKey(bookId, unitId);
      var exs = catalog.exercises[key] || [];
      if (progress && !progress.isUnitIdUnlocked(bookId, unitId) && !mrjTeacher()) {
        list.appendChild(
          $("p", "note", "This unit is locked. Finish every exercise in the previous unit at 50% or higher to continue.")
        );
        return;
      }
      if (!exs.length) {
        list.appendChild($("p", "note", "No exercises for this unit yet."));
        return;
      }
      exs.forEach(function (ex, index) {
        var listRow = $("div", "exercise-list-row");
        var btn = document.createElement("a");
        btn.className = "exercise-btn";
        btn.href = practiceHref(bookId, unitId, ex.slug);
        var title = $("span", null, ex.title);
        btn.appendChild(title);
        btn.appendChild($("span", "hint", ex.hint));
        applyExerciseLock(btn, bookId, unitId, ex, index);
        /* The score comes from the sheet, not from the progress pack, so a finished
           exercise shows its newest try even while the pack is still loading. */
        btn.appendChild(scoreSlot("greenzap", ex.practiceId));
        listRow.appendChild(btn);
        appendTeacherStartHere(listRow, bookId, unitId, ex, index);
        list.appendChild(listRow);
      });
    }

    bookSel.onchange = function () {
      bookId = bookSel.value;
      setSel(SEL_BOOK, bookId);
      applyBookTheme(bookId);
      if (!opts.hideBookPicker && isZapBook(bookId)) {
        try {
          location.hash = "#/zap/" + bookId;
        } catch (e) {}
      }
      units = catalog.units[bookId] || [];
      unitSel.innerHTML = "";
      units.forEach(function (u) {
        var opt = document.createElement("option");
        opt.value = u.id;
        opt.textContent = u.title + (u.enabled ? "" : " (coming soon)");
        opt.disabled = !u.enabled;
        if (progress && u.enabled && !progress.isUnitIdUnlocked(bookId, u.id)) {
          opt.disabled = true;
          opt.textContent = u.title + " (locked)";
        }
        unitSel.appendChild(opt);
      });
      unitId = unitSel.value;
      if (!unitId || (progress && !progress.isUnitIdUnlocked(bookId, unitId))) {
        var firstOpen = units.filter(function (u) {
          return u.enabled && (!progress || progress.isUnitIdUnlocked(bookId, u.id));
        })[0];
        unitId = firstOpen ? firstOpen.id : units[0] && units[0].id;
        if (unitId) unitSel.value = unitId;
      }
      setSel(SEL_UNIT, unitId);
      fillExercises();
      var brandEl = app.querySelector(".brand");
      if (brandEl) brandEl.textContent = brandForBook(bookId);
    };

    unitSel.onchange = function () {
      unitId = unitSel.value;
      setSel(SEL_UNIT, unitId);
      fillExercises();
    };

    fillExercises();
    panel.appendChild(list);
    app.appendChild(panel);

    var links = $("div", "links-row");
    var res = $("a", null, "Results (coming soon)");
    res.href = "#/results";
    res.onclick = function (e) {
      e.preventDefault();
      alert("Results overview (Index 2) will be added later.");
    };
    links.appendChild(res);
    app.appendChild(links);

    app.appendChild(
      $("p", "note", "Timer: when time runs out, your answers are submitted automatically (you cannot change them after that).")
    );
  }

  function loadPractice(routeInfo) {
    var bookId = routeInfo.bookId || getSel(SEL_BOOK, "zap-green-1");
    var unitId = routeInfo.unitId || getSel(SEL_UNIT, "unit-01");
    if (routeInfo.bookId) {
      setSel(SEL_BOOK, bookId);
      setSel(SEL_UNIT, unitId);
    }
    var meta = catalog.findExercise(bookId, unitId, routeInfo.slug);
    if (!meta) return Promise.reject(new Error("Unknown exercise"));
    return fetch(meta.data, { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (data) {
        data._meta = Object.assign({}, meta, { bookId: bookId, unitId: unitId });
        if (!data.practiceId && meta.practiceId) data.practiceId = meta.practiceId;
        return data;
      });
  }

  function renderPractice(routeInfo) {
    var bookId = routeInfo.bookId || getSel(SEL_BOOK, "zap-green-1");
    var unitId = routeInfo.unitId || getSel(SEL_UNIT, "unit-01");
    var slug = routeInfo.slug;
    if (progress && slug && !mrjTeacher()) {
      var gate = progress.canOpenExercise(bookId, unitId, slug);
      if (!gate.ok) {
        applyBookTheme(bookId);
        app.innerHTML = "";
        app.appendChild(topbar(indexBackHref(bookId), brandForBook(bookId)));
        app.appendChild($("h1", null, "Practice locked"));
        app.appendChild(
          $("p", "lead", gate.reason === "unit_locked"
            ? "This unit is still locked. Finish the previous unit at 50%+ on every exercise first."
            : "This exercise is locked. Finish the previous exercise at 50%+ before continuing.")
        );
        var back = $("a", "btn btn-primary", "Back to unit list");
        back.href = indexBackHref(bookId);
        app.appendChild(back);
        return;
      }
    }
    applyBookTheme(bookId);
    app.innerHTML = "";
    app.appendChild(topbar(indexBackHref(bookId), brandForBook(bookId)));
    app.appendChild($("p", "lead", "Loading…"));
    loadPractice(routeInfo)
      .then(function (practice) {
        startPracticeUI(practice, routeInfo);
      })
      .catch(function () {
        app.innerHTML = "";
        app.appendChild(topbar(indexBackHref(bookId), brandForBook(bookId)));
        app.appendChild($("p", "lead", "Could not load this practice."));
      });
  }

  function startPracticeUI(practice, routeInfo) {
    var bookId = (practice._meta && practice._meta.bookId) || getSel(SEL_BOOK, "zap-green-1");
    applyBookTheme(bookId);
    var unitId = (practice._meta && practice._meta.unitId) || getSel(SEL_UNIT, "unit-01");
    var slug = routeInfo.slug || (practice._meta && practice._meta.slug);
    var practiceId = engine.practiceIdOf(practice);

    app.innerHTML = "";
    app.appendChild(topbar(indexBackHref(bookId), brandForBook(bookId)));
    app.appendChild($("h1", null, practice.title));
    if (practice.subtitle) app.appendChild($("p", "lead", practice.subtitle + (practice.pages ? " · p. " + practice.pages : "")));

    if (practiceMustRetry(practiceId, bookId)) {
      app.appendChild(
        $("p", "note", "Your last score was below 50%. Please complete this practice again.")
      );
    }

    if (review && practiceMustRetry(practiceId, bookId)) {
      var prev = review.loadLastReview(practice);
      if (prev && prev.results && prev.responses) {
        var prevPanel = review.renderWrongReviewPanel(document, practice, prev.responses, prev.results, {
          heading: "지난 시도에서 틀린 문제",
          lead: mrjTeacher()
            ? "아래는 지난번에 쓴 답입니다. Teacher mode: correct answers are shown."
            : "아래는 지난번에 쓴 답입니다. 정답은 화면에 나오지 않습니다. 다시 풀어 보세요.",
          showCorrectAnswers: mrjTeacher(),
        });
        if (prevPanel) app.appendChild(prevPanel);
      }
    }

    renderPracticeIntro(practice);
    clearStaleDrafts(practice);

    var timerSec = (practice.timerMinutes || 15) * 60;
    var startedAt = Date.now();
    var locked = false;
    var timerEl = $("div", "timer-bar");
    var timerText = $("span", null, "");
    timerEl.appendChild(timerText);
    timerEl.appendChild($("span", null, "Pass: 80%+"));

    function fmt(sec) {
      var m = Math.floor(sec / 60);
      var s = sec % 60;
      return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    }

    var remain = timerSec;
    timerText.textContent = "Time left: " + fmt(remain);
    app.appendChild(timerEl);

    var form = $("form");
    var matchStore = {};
    if (practice.wordBank && practice.wordBank.length && !practiceUsesSectionWordBanks(practice)) {
      appendWordBankEl(form, practice.wordBank);
    }

    var items = practice.items.filter(function (it) {
      return !it.displayOnly;
    });

    var lastSection = null;
    (practice.items || []).forEach(function (item, idx) {
      lastSection = appendSectionBanner(form, item, practice, lastSection);
      if (item.displayOnly || item.example) {
        form.appendChild(renderExampleCard(item));
        return;
      }
      form.appendChild(renderQuestionCard(item, idx, practiceId, matchStore));
    });

    var actions = $("div", "actions");
    var submitBtn = $("button", "btn btn-primary", "Submit");
    submitBtn.type = "submit";
    actions.appendChild(submitBtn);
    form.appendChild(actions);
    app.appendChild(form);

    function lockForm() {
      if (mrjTeacher()) return;
      locked = true;
      submitBtn.disabled = true;
      form.querySelectorAll("input, select, button, .match-btn").forEach(function (el) {
        el.disabled = true;
      });
      timerEl.classList.add("low");
      timerText.textContent = "Time's up — submitted";
    }

    function collectResponses() {
      var responses = {};
      items.forEach(function (item) {
        if (item.type === "match") {
          var st = matchStore[item.id] || { links: {} };
          responses[item.id] = { links: Object.assign({}, st.links) };
        } else if (item.type === "ox") {
          var oxPicked = form.querySelector('input[name="' + item.id + '"]:checked');
          var oxRewrite = form.querySelector('[name="' + item.id + '_rewrite"]');
          var oxShow = oxPicked && oxPicked.value === "X";
          responses[item.id] = {
            value: oxPicked ? oxPicked.value : "",
            rewrite: oxShow && oxRewrite ? oxRewrite.value : "",
          };
        } else if (item.type === "parts") {
          var partVals = [];
          (item.parts || []).forEach(function (part, pi) {
            if (part.kind === "mc") {
              var partPick = form.querySelector('input[name="' + item.id + "_p" + pi + '"]:checked');
              partVals.push(partPick ? partPick.value : "");
            } else {
              var partEl = form.querySelector('[name="' + item.id + "_p" + pi + '"]');
              partVals.push(partEl ? partEl.value : "");
            }
          });
          responses[item.id] = { parts: partVals, value: partVals.join("|") };
        } else if (item.type === "mc" && item.select === "multi") {
          var boxes = form.querySelectorAll('input[name="' + item.id + '"]:checked');
          var pickedVals = [];
          boxes.forEach(function (box) { pickedVals.push(box.value); });
          responses[item.id] = { values: pickedVals, value: pickedVals.join("|") };
        } else if (item.type === "mc") {
          var picked = form.querySelector('input[name="' + item.id + '"]:checked');
          responses[item.id] = { value: picked ? picked.value : "" };
        } else {
          var blanks = item.blanks || 1;
          if (blanks > 1) {
            var parts = [];
            for (var b = 0; b < blanks; b++) {
              var el = form.querySelector('[name="' + item.id + "_" + b + '"]');
              parts.push(el ? el.value : "");
            }
            responses[item.id] = { parts: parts, value: parts.join(" ") };
          } else {
            var el2 = form.querySelector('[name="' + item.id + '"]');
            responses[item.id] = { value: el2 ? el2.value : "" };
          }
        }
      });
      return responses;
    }

    function showResults(outcome, responses) {
      form.remove();
      timerEl.remove();
      var panel = $("div", "panel result-panel" + (outcome.mustRetry ? " fail-retry" : ""));
      panel.appendChild(
        $("h2", null, "Score: " + outcome.correct + " / " + outcome.max + " (" + outcome.pct + "%)")
      );
      var status = outcome.passed ? "Pass (80%+)" : "Keep practicing";
      if (outcome.mustRetry) status = "Please try this exercise again (under 50%).";
      panel.appendChild($("p", null, status));

      var resultById = {};
      outcome.results.forEach(function (r) {
        resultById[r.id] = r;
      });
      var groupKey = null;
      var groupLine = null;
      items.forEach(function (item, idx) {
        var secTitle = sectionBannerTitle(item, practice) || "Items";
        var key = (item.section || "") + "\0" + secTitle;
        if (key !== groupKey) {
          groupKey = key;
          groupLine = $("p", "result-section-line", secTitle + ": ");
          panel.appendChild(groupLine);
        }
        groupLine.appendChild(document.createTextNode(itemDisplayLabel(item, idx) + " "));
        var r = resultById[item.id];
        var mark = $("span", r && r.correct ? "mark-ok" : "mark-bad", r && r.correct ? "✓" : "✗");
        groupLine.appendChild(mark);
        groupLine.appendChild(document.createTextNode(" "));
      });

      if (review) {
        review.saveLastReview(practice, responses, outcome.results);
        var reviewEl = review.renderWrongReviewPanel(document, practice, responses, outcome.results, {
          heading: "틀린 문제 다시 보기",
          lead: mrjTeacher()
            ? "Teacher mode: your answer and the correct answer are shown below."
            : "내가 쓴 답만 보입니다. 정답은 화면에 나오지 않습니다.",
          showCorrectAnswers: mrjTeacher(),
        });
        if (reviewEl) panel.appendChild(reviewEl);
      }

      if (!mrjTeacher()) {
        panel.appendChild(
          $("p", "note", "Correct answers are not shown on screen. Check your book or ask your teacher.")
        );
      }
      app.appendChild(panel);

      var again = $("a", "btn btn-secondary", isChunilmunBook(bookId) ? "Back to chapter list" : "Back to ZAP index");
      again.href = indexBackHref(bookId);
      again.style.display = "inline-flex";
      again.style.alignItems = "center";
      app.appendChild(again);
      if (outcome.mustRetry) {
        var retry = $("a", "btn btn-primary", "Try again");
        retry.href = practiceHref(bookId, unitId, slug);
        retry.style.marginLeft = "0.5rem";
        retry.style.display = "inline-flex";
        app.appendChild(retry);
      }
    }

    function matchComplete() {
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it.type !== "match") continue;
        var st = matchStore[it.id] || { links: {} };
        var need = (it.pairs || []).length;
        var have = Object.keys(st.links).length;
        if (have < need) return false;
      }
      return true;
    }

    function multiReady() {
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it.type !== "mc" || it.select !== "multi") continue;
        if (!form.querySelector('input[name="' + it.id + '"]:checked')) return false;
      }
      return true;
    }

    function doSubmit() {
      if (locked && form.dataset.submitted) return;
      if (!matchComplete()) {
        alert("짝 맞추기 문제에서 모든 왼쪽 항목을 연결해 주세요.");
        return;
      }
      form.dataset.submitted = "1";
      var responses = collectResponses();
      var outcome = engine.scorePractice(practice, responses, startedAt);
      showResults(outcome, responses);
    }

    form.onsubmit = function (e) {
      e.preventDefault();
      if (!matchComplete()) {
        alert("짝 맞추기 문제에서 모든 왼쪽 항목을 연결해 주세요.");
        return;
      }
      if (!multiReady()) {
        alert("여러 개 고르기 문제에서 해당하는 보기를 하나 이상 누르세요.");
        return;
      }
      if (!locked) lockForm();
      doSubmit();
    };

    var tick = setInterval(function () {
      if (mrjTeacher()) return;
      if (locked) return;
      remain--;
      timerText.textContent = "Time left: " + fmt(remain);
      if (remain <= 60) timerEl.classList.add("low");
      if (remain <= 0) {
        clearInterval(tick);
        lockForm();
        doSubmit();
      }
    }, 1000);
  }

  var appExports = {
    introKoForPractice: introKoForPractice,
    sectionBannerTitle: sectionBannerTitle,
    sectionBannerInstruction: sectionBannerInstruction,
    selfTestPracticeRender: selfTestPracticeRender,
    renderExampleCard: renderExampleCard,
    renderQuestionCard: renderQuestionCard,
    appendSectionBanner: appendSectionBanner,
  };
  if (typeof module === "object" && module.exports) {
    module.exports = appExports;
  }

  if (!app) return;

  document.addEventListener("mrj-teacher", route);
  document.addEventListener("mrj-pack-updated", route);
  window.addEventListener("hashchange", route);
  document.addEventListener("mrj-auth-ready", route);
  if (document.readyState !== "loading") route();
  else document.addEventListener("DOMContentLoaded", route);

  /* The score list arrives after the page is drawn, so paint the marks in place.
     The page is never re-rendered, so an answer in progress is never lost. */
  function refreshScores() {
    if (!scoreApi()) return;
    scoreApi()
      .load()
      .then(function () {
        paintScores();
      });
  }
  refreshScores();
  document.addEventListener("mrj-auth-ready", refreshScores);
  document.addEventListener("mrj-pack-updated", refreshScores);
})();
