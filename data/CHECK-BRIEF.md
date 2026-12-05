# Page check brief — 천일문 books 1 and 2 (one chapter per job)

You are not building. The practices already exist in the repo. Your job is to prove, from
the printed page, that every item says what the book says and takes the answer the book
gives, and to fix only what the page proves wrong.

## What you get

- Page images, one JPG per printed page: `data/<book>/_src/<block>/p-NNN.jpg`.
  `NNN` is the PDF page number; the printed page number is in the corner of the image.
- `data/<book>/_src/<block>-wb/` is the same thing for the workbook half of the chapter.
- Answer keys at the back of the book: `data/<book>/_src/_keys/k-*.jpg`.
- The practices: `data/<book>/<block>/*.json` — `cNN-*.json` (student book) and
  `wb-cNN-*.json` (workbook).

## What to check, item by item

1. Open the page image that holds the item. Read the printed sentence with your own eyes.
2. Compare, word for word: `promptEn` against the printed sentence (words, capital letters,
   punctuation, the `________________` blanks), `choices[]` against the printed options,
   `promptKo` against the printed Korean, `label` against the printed number, and the
   section letter and instruction against the printed instruction.
3. Check the blank count: one box per blank.
4. Check the answer against the book's own key page. `accept[0]` must be the printed key.
5. Every printed item must exist in the JSON, and every JSON item must exist on the page.
   Report any item that is missing in either direction.

## Known list to work through

`data/CHECK-FINDINGS-blank-box.md` lists, per block, every item where the number of
`____` blanks and the number of input boxes disagree, or where a one-word box holds a
phrase. Take your block's entries and settle each one against the printed page: fix it,
or record why the print keeps it that way.

## What to fix

Fix only what the printed page proves: a wrong English line, a wrong choice, a wrong label,
a wrong blank count, a wrong answer, a missing item, an extra item that is not printed, and
a wrong `pages` value. Do not rewrite style, do not re-translate Korean that already matches,
never guess an answer, and never delete an item just because it looks odd.

If the print and the key disagree with each other, keep the printed key and record the
disagreement in `data/<book>/<block>/CHAPTER-SOURCE.md`.

## Where the page numbers are wrong (already known)

- The review practices (`review-01.json` …) carry PDF page numbers, not printed page
  numbers. Leave the value; note it in your report if your block is a review.
- The workbook page numbers in book 1 were copied from book 2. If your block's `pages`
  does not match the corner of its own page image, correct it from the image.

## Before you finish

- `node scripts/audit-key-answers.js` → 0 failures from your files.
- `node scripts/check-blank-count.js` → 0 failures from your files.
- Write `data/<book>/<block>/CHAPTER-SOURCE.md`: printed pages read, key pages read,
  items checked, corrections made (one line each: item, what the print says, what the JSON
  said), and anything printed that you could not settle.

## Forbidden

- No audio, no `version.json`, no `assets/js/catalog.js`, no other chapter folder.
- No commit to `main`. Your own branch only. No pull request.
- No guessing. A fix you cannot prove from the page is a note, not an edit.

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

## Report

One short message: block, pages read, items checked, how many corrections, the two audit
results, and anything you could not settle.
