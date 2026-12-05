/* Unit test: every question of every practice is logged right or wrong, with the
   student's answer and the key. No network: MRJ_SCORES is a stub. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const REPO = path.join(__dirname, "..");
const posts = [];

const root = {
  console,
  setTimeout,
  clearTimeout,
  Date,
  JSON,
  Math,
  MRJ_SCORES: {
    post: (p) => {
      posts.push(JSON.parse(JSON.stringify(p)));
      return Promise.resolve({ status: "stub" });
    },
  },
  localStorage: { getItem: () => null, setItem: () => {} },
};
root.window = root;
const ctx = vm.createContext(root);
for (const f of ["assets/js/normalize.js", "assets/js/engine.js"]) {
  vm.runInContext(fs.readFileSync(path.join(REPO, f), "utf8"), ctx);
}

const practice = {
  practiceId: "t1:u01:walk",
  appName: "RedZap 1",
  bookTitle: "ZAP Red 1",
  unitTitle: "Unit 01",
  items: [
    {
      id: "a01",
      type: "match",
      label: "A1",
      promptKo: "명사 짝",
      pairs: [
        { left: "boy", right: "남자아이" },
        { left: "room", right: "방" },
      ],
    },
    {
      id: "b01",
      type: "mc",
      label: "B1",
      promptKo: "고른 것",
      choices: ["is", "are"],
      accept: ["②"],
    },
    {
      id: "c01",
      type: "fill",
      label: "C1",
      promptKo: "빈칸",
      blanks: 1,
      accept: ["a cow", "one cow"],
    },
    {
      id: "d01",
      type: "ox",
      label: "D1",
      promptKo: "맞나?",
      accept: ["X"],
      rewriteAccept: ["He is a boy."],
    },
    {
      id: "e01",
      type: "parts",
      label: "E1",
      promptKo: "두 칸",
      parts: [
        { kind: "mc", choices: ["am", "is"], accept: ["①"] },
        { kind: "text", accept: ["happy"] },
      ],
    },
  ],
};

const responses = {
  a01: { links: { boy: "남자아이", room: "집" } },
  b01: { value: "②" },
  c01: { value: "a cow" },
  d01: { value: "X", rewrite: "He is boy." },
  e01: { parts: ["①", "sad"] },
};

const res = ctx.window.MRJ_ENGINE.scorePractice(practice, responses, Date.now() - 5000);
const q = posts.filter((p) => p.itemType === "question");
const summary = posts.filter((p) => p.itemType === "practice_summary");

assert.strictEqual(summary.length, 1, "one practice summary per practice");
assert.strictEqual(q.length, 6, "one row per question: 2 match pairs + 4 items, got " + q.length);
const ids = q.map((p) => p.itemId);
for (const want of [
  "t1:u01:walk:a01#1",
  "t1:u01:walk:a01#2",
  "t1:u01:walk:b01",
  "t1:u01:walk:c01",
  "t1:u01:walk:d01",
  "t1:u01:walk:e01",
]) {
  assert(ids.includes(want), "missing question row " + want);
}
for (const p of q) {
  assert(p.correctness === "correct" || p.correctness === "incorrect", "correctness set on " + p.itemId);
  assert(typeof p.submittedAnswer === "string" && p.submittedAnswer.length, "submitted answer on " + p.itemId);
  assert(typeof p.correctAnswer === "string" && p.correctAnswer.length, "correct answer on " + p.itemId);
  assert(typeof p.itemPrompt === "string" && p.itemPrompt.length, "prompt on " + p.itemId);
}

const byId = Object.fromEntries(q.map((p) => [p.itemId, p]));
assert.strictEqual(byId["t1:u01:walk:a01#2"].correctness, "incorrect", "wrong pair marked wrong");
assert.strictEqual(byId["t1:u01:walk:a01#2"].submittedAnswer, "집", "wrong pair keeps the student's answer");
assert.strictEqual(byId["t1:u01:walk:a01#2"].correctAnswer, "방", "wrong pair keeps the key");
assert.strictEqual(byId["t1:u01:walk:b01"].correctness, "correct", "mc correct");
assert.strictEqual(byId["t1:u01:walk:b01"].submittedAnswer, "② are", "mc answer keeps the chosen text");
assert.strictEqual(byId["t1:u01:walk:c01"].correctAnswer, "a cow | one cow", "fill keeps every accepted answer");
assert.strictEqual(byId["t1:u01:walk:d01"].correctness, "incorrect", "ox rewrite wrong = wrong");
assert.strictEqual(byId["t1:u01:walk:d01"].submittedAnswer, "X / He is boy.", "ox keeps the rewrite");
assert.strictEqual(byId["t1:u01:walk:e01"].correctness, "incorrect", "parts wrong on second blank");
assert.strictEqual(byId["t1:u01:walk:e01"].submittedAnswer, "am | sad", "parts keeps both blanks");
assert.strictEqual(byId["t1:u01:walk:e01"].correctAnswer, "am | happy", "parts keeps both keys");

const wrongRows = q.filter((p) => p.correctness === "incorrect");
assert.strictEqual(wrongRows.length, 3, "three wrong answers listed, got " + wrongRows.length);
assert(res.pct > 0 && res.pct < 100, "grading still returns a percent");

console.log("ok: " + q.length + " question rows, " + wrongRows.length + " wrong, every row has answer and key");
