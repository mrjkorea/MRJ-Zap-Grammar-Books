/* Latest-score matching: three fake rows prove only the newest exact match shows.
   Jay 2026-11-17. No question data, no network. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const FILE = path.join(__dirname, "..", "assets", "js", "mrj-latest-score.js");
const win = {};
const ctx = vm.createContext({ window: win, Date, Math, JSON, String, Array, Object, RegExp, Promise, fetch: () => Promise.reject(new Error("no network in this test")) });
vm.runInContext(fs.readFileSync(FILE, "utf8"), ctx);
const S = win.MRJ_LATEST_SCORE;

let bad = 0;
const ok = (cond, label, got) => {
  if (cond) console.log("PASS", label);
  else {
    bad++;
    console.log("FAIL", label, "→", JSON.stringify(got));
  }
};

const rows = [
  S.parseRow({ program: "greenzap", item: "b1:u01:lesson01-walk1", score: "25 / 25", date: "2026-11-16" }),
  S.parseRow({ program: "greenzap", item: "b1:u01:lesson01-walk1", score: "10 / 25", date: "2026-11-01" }),
  S.parseRow({ program: "mse-quicktest", item: "b1:u01:lesson01-walk1", score: "5 / 25", date: "2026-11-17" }),
];
ok(rows.every(Boolean), "all three fake rows parse");

const newest = S.pick(rows, "greenzap", "b1:u01:lesson01-walk1");
ok(newest && newest.v === 25, "newest exact row wins, not the older 10 / 25", newest);
ok(S.scoreText(newest) === "25 / 25 · 100%", "text is 25 / 25 · 100%", S.scoreText(newest));

const other = S.pick(rows, "mse-quicktest", "b1:u01:lesson01-walk1");
ok(other && other.v === 5, "another program keeps its own row", other);

ok(S.pick(rows, "greenzap", "b1:u01:lesson02-walk1") === null, "no row means no score");
ok(S.scoreText(null) === "", "empty text when there is no row");
ok(S.pick(rows, "greenzap", "") === null, "blank item never matches");

const mixed = [
  S.parseRow({ program: "greenzap", item: "p1", score: "20 / 25", date: "2026-11-10" }),
  S.parseRow({ program: "greenzap", item: "p2", score: "24 / 25", date: "2026-11-12" }),
];
const chapter = S.pickNewest(mixed, "greenzap", ["p1", "p2"]);
ok(chapter && chapter.item === "p2", "a chapter shows its newest single try, never a total", chapter);

console.log(bad ? "score-latest-unit-test: " + bad + " failure(s)" : "score-latest-unit-test: OK — latest exact row only");
process.exit(bad ? 1 : 0);
