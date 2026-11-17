/* MRJ latest score — one rule for every page (Jay 2026-11-17).
   A student sees the newest try for each practice or test beside the finished mark.
   Never a sum, never a best, never an average. No row, or no sign-in, means no text.
   Data: the shared score sheet through window.MRJSignin or window.MRJ_AUTH —
   one "progress" request, paged while hasMore is true. */
(function (root) {
  "use strict";

  var rows = [];
  var loaded = false;
  var loading = null;

  function parseRow(row) {
    var raw = String(row && row.score != null ? row.score : "").trim();
    var m;
    var at = Date.parse(String((row && row.date) || "")) || 0;
    var program = String((row && row.program) || "");
    var item = String((row && row.item) || "");
    if ((m = raw.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/)) && +m[2] > 0) {
      return {
        program: program,
        item: item,
        v: +m[1],
        max: +m[2],
        pct: Math.round((100 * +m[1]) / +m[2]),
        at: at,
      };
    }
    if ((m = raw.match(/^(-?\d+(?:\.\d+)?)\s*%$/))) {
      return { program: program, item: item, v: null, max: null, pct: Math.round(+m[1]), at: at };
    }
    return null;
  }

  function scoreText(s) {
    if (!s) return "";
    return s.max != null ? s.v + " / " + s.max + " · " + s.pct + "%" : s.pct + "%";
  }

  /* Newest row for one exact item of one program. Nothing else matches. */
  function pick(list, program, item) {
    if (!item || !list) return null;
    var want = String(item);
    var best = null;
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      if (!s) continue;
      if (program && s.program !== program) continue;
      if (s.item !== want) continue;
      if (!best || s.at >= best.at) best = s;
    }
    return best;
  }

  /* The newest try among several items (a chapter with many practices).
     Still one real row, never a total. */
  function pickNewest(list, program, items) {
    if (!list || !items || !items.length) return null;
    var best = null;
    for (var i = 0; i < items.length; i++) {
      var s = pick(list, program, items[i]);
      if (s && (!best || s.at >= best.at)) best = s;
    }
    return best;
  }

  function auth() {
    var a = root.MRJSignin || root.MRJ_AUTH;
    if (!a || !a.ENDPOINT) return null;
    var who = "";
    var tok = "";
    try {
      who = a.student ? String((typeof a.student === "function" ? a.student() : a.student) || "").trim() : "";
      tok = a.token ? String((typeof a.token === "function" ? a.token() : a.token) || "") : "";
    } catch (e) {
      return null;
    }
    if (!who || !tok) return null;
    return { endpoint: a.ENDPOINT, id: who, token: tok };
  }

  function load() {
    if (loading) return loading;
    var a = auth();
    if (!a) {
      /* Not signed in yet: return nothing and cache nothing, so the page can ask
         again once the sign-in finishes. */
      return Promise.resolve(rows);
    }
    var got = [];
    function page(off) {
      return fetch(a.endpoint, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "progress", id: a.id, token: a.token, offset: off, limit: 500 }),
      })
        .then(function (r) {
          return r.json();
        })
        .then(function (d) {
          if (!d || !d.ok) return got;
          var chunk = Array.isArray(d.progress) ? d.progress : [];
          chunk.forEach(function (x) {
            var s = parseRow(x);
            if (s) got.push(s);
          });
          if (d.hasMore === true && chunk.length && off < 5000) return page(off + chunk.length);
          return got;
        });
    }
    loading = page(0)
      .then(function (all) {
        rows = all;
        loaded = true;
        return rows;
      })
      .catch(function () {
        loaded = true;
        return rows;
      });
    return loading;
  }

  function all() {
    return rows;
  }

  function ready() {
    return loaded;
  }

  function of(program, item) {
    return pick(rows, program, item);
  }

  root.MRJ_LATEST_SCORE = {
    parseRow: parseRow,
    scoreText: scoreText,
    pick: pick,
    pickNewest: pickNewest,
    load: load,
    all: all,
    ready: ready,
    of: of,
  };
})(typeof window !== "undefined" ? window : globalThis);
