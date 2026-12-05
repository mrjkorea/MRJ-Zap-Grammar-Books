# 천일문 GRAMMAR LEVEL 3 — build brief (one chapter per job)

This book (`bookId: chunilmun-grammar-3`) is being built the same way as book 2
(`data/chunilmun2`). You build exactly ONE block. Never touch another block.

## 1. What you are given

- Page images, one JPG per printed page: `data/chunilmun3/_src/<block>/p-NNN.jpg`.
  `NNN` is the PDF page number, printed on nothing; the *printed* page number is in the
  bottom corner of the image and is the number you put in `pages`.
- Answer keys for the whole book: `data/chunilmun3/_src/_keys/k-274.jpg` … `k-344.jpg`.
  Each key page names its chapter in the header, e.g. `Chapter 03 수동태`.
  **The ranges (checked 2026-12-06):**
  - Student book: `k-274` to `k-311` (chapters 01–03 are `k-274` to `k-284`,
    chapters 04–12 are `k-285` to `k-311`).
  - Workbook: `k-312` to `k-344` (chapters 01–08 are `k-312` to `k-330`; chapters
    08–12 and 총괄평가 2회·3회 are `k-331` to `k-344`).
  Read the whole range before you decide a key is missing. A key page's header names its
  chapter, so search by header, not by page number. Never report a missing key without
  opening `k-274`–`k-344` first.
- The finished chapter 1 of book 3 is the format model: `data/chunilmun3/chapter01/*.json`.
  It has both halves (7 student files, 9 workbook files). Your block needs both halves too
  (`cNN-*.json` and `wb-cNN-*.json`).
- Book 2, same chapters, is the second model: `data/chunilmun2/chapterNN/*.json`,
  including `CHAPTER-SOURCE.md` (a short note of page facts found while checking).

## 2. File names and practice ids

Student book block `NN`: `data/chunilmun3/chapterNN/`
- `cNN-uK-S.json`, `practiceId` = `cm3:cNN:uK-S` (K = unit number, S = section letter A, B, C…)
- `cNN-test.json`, `practiceId` = `cm3:cNN:test`
Workbook block `NN`: same folder
- `wb-cNN-uK-S.json`, `practiceId` = `cm3:wb-cNN:uK-S`
- `wb-cNN-test.json`, `practiceId` = `cm3:wb-cNN:test`
Reviews: `data/chunilmun3/review-01/review-01.json`, `practiceId` = `cm3:review-01`

`unitId` = `chapter-NN` (review: `review-01`), `unitTitle` = `Chapter NN — <Korean title>`.

## 3. JSON shape

Copy the key order and field names from `data/chunilmun3/chapter01/c01-u1-A.json`
exactly. Every practice object needs: `bookId`, `bookTitle`, `appName`, `practiceId`,
`title`, `subtitle`, `pages`, `timerMinutes`, `unitId`, `unitTitle`, `sectionsVersion: 3`,
`introKo`, `sections[]`, `items[]`.

Each section: `id, title, instructionKo, directionKo, ruleKo, answerMode, answerModeTag,
itemCount, exampleCount, labels[]`.

Each item: `id` (`a01`, `b01`…), `section`, `sectionTitle`, `sectionInstructionKo`,
`answerMode`, `answerModeTag`, `label` (`A1`…), `type`, `promptEn`, `accept[]`,
optional `choices[]`, `promptKo`, `hintKo`, `blanks`, `phraseBlanks`, `blankPartLabels`.
Grey printed example cards (the `<보기>` worked example that is not scored) go in
`sections[].exampleCount` and are NOT items.

`scripts/chunilmun3/build_lib.py` builds sections and items with the house Korean rule
text. Use it; do not hand-write the Korean rule lines.

## 4. Answer rules (hard)

1. Every answer comes from the book's own answer-key page. Never invent, never guess,
   never "improve" the printed English. If the key is unreadable, skip that item and list
   it in the chapter note.
2. `accept[0]` must be the printed key. For multiple choice also add the circled number
   (`①②③④⑤`) and, where the app stores an index, the plain digit.
3. Typed answers must grade correct through the app engine:
   `node scripts/audit-key-answers.js` must report 0 failures for your files.
4. Blank count must match box count: `node scripts/check-blank-count.js` must not add a
   failure for your files. A sentence-mode item has one box and `blanks: 1`.
5. Every blank is `________________` (16 underscores) inside `promptEn`.
6. `promptEn` carries the printed sentence exactly: same words, same punctuation, same
   capital letters. Keep the Korean in `promptKo` exactly as printed.
7. `pages` is the printed page range, e.g. `"34–35"`.

## 5. Completeness gate (this is where blocks fail)

A block is NOT finished until **both halves** are in the JSON: the student-book unit
exercises and chapter test, AND the workbook unit exercises and workbook chapter test.
Before you report, add up the printed items on every page you read and compare the total
with `len(items)` across your files, per half. If a half has fewer items than the pages
show, you are not finished. Never report a block as done because one half is done.

## 6. What you must check before you finish

- `node scripts/audit-key-answers.js` → 0 failures from your files.
- `node scripts/check-blank-count.js` → 0 failures from your files.
- Every printed item in your block is present, in printed order, with the right section
  letter and label. Count the items on the page and count your JSON items; they must match.
- Write `data/chunilmun3/chapterNN/CHAPTER-SOURCE.md` with: printed pages used, key pages
  used, item count, and every place the print was ambiguous or you had to skip.

## 7. Forbidden

- No audio files, no `audio/` change, no `version.json`, no `assets/js/catalog.js`.
- No edit outside your own block folder.
- No guessed item to fill a gap. A missing item is reported, not invented.
- No commit to `main`. Work on your own branch only.

## Save as you go (this is a hard rule)

1. Your very first act: make your branch and push one empty commit, so the branch exists
   before any work is lost. If your session dies after that, the branch is still there.
2. After every unit (one section file, one test file, one chapter): commit and push again.
   Never hold more than one unit of unsaved work.
3. The last act before you report: commit and push, then say the branch name in your report.

A job with no pushed branch is a failed job: the work is lost and the chapter has to be paid
for twice.

## Push or it did not happen

Your work is only real when it is committed and pushed on your own branch. A finished
message with no pushed branch is a failed job: the work is lost and has to be redone.

## 8. Report back

One short message: block name, files written, item count, the two audit results, and any
item you could not build with the printed page number.
