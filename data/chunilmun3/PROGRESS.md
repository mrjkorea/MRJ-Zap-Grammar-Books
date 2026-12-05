# 천일문 books — build and check state (read this first, every run)

Jay's order (2026-12-06): finish 천일문 GRAMMAR LEVEL 3 completely, and check books 1 and 2
page by page. Do not stop until done. One routine runs each hour for five hours to restart
the work if it has stalled.

Repo: `/Users/andreclouthier/OpenBot/Agents/agent-87cc44fa-7b1f-4abd-b6dc-92b3abb33053/work/MRJ-Zap-Grammar-Books`
Toolbox: `/Users/andreclouthier/OpenBot/Agents/agent-87cc44fa-7b1f-4abd-b6dc-92b3abb33053/work/zap-pdf`
Model rule: DeepSeek flash for my own work; Cursor cloud agents only on `grok-4.7-high`.

## Track A — build book 3 (12 student chapters, 12 workbook chapters, 3 reviews)

One cloud agent per block, from `data/chunilmun3/BUILD-BRIEF.md`, working from the page
images in `data/chunilmun3/_src/<block>/`. Never from a text extract: book 3's PDF text
layer is garbled.

- Merged so far (items): ch01 117 (student 47 + wb 70), ch02 105, ch03 106, ch04 203,
  ch05 111, ch06 173, ch07 146, ch08 155, ch10 61, ch11 76, ch12 51, review 01 25.
- Still short: ch09, ch10, ch11, ch12 need the workbook half (their earlier agents copied
  chapter 1's scope, which had none); review-02 and review-03 came back empty and are being
  rebuilt. Every one of those has a fresh agent running, or relaunch it.
- Two things to check after every merge: `node scripts/audit-key-answers.js` (0 failures) and
  the item count per block, by half. A block with 10 files has no workbook half.
- Launch more or restart a dead block: `python3 launch_bk3.py "chapter 10"` (keys:
  `workbook 01`, `chapter 02` … `chapter 12`, `review 01`, `review 02`, `review 03`).
- Buttons for a block only after it is merged, checked and has its sound.

## Track B — page check of books 1 and 2

Practices already exist; both machine audits are clean. The check is: does every item say
what the printed page says, and does it take the book's own answer.

- Page images are cut per block already: `data/chunilmun1/_src/<block>/` (student) and
  `<block>-wb/` (workbook); keys in `_src/_keys/`. Same for chunilmun2.
- Brief: `data/CHECK-BRIEF.md`. Launch: `python3 launch_check.py chunilmun2 chapter05`
  (block names: `chapter01` … `chapter12`, `review-01` … `review-03`).
- Offsets used to cut the images, read off the printed footers: student pdf = printed − 6
  in both books; workbook pdf = printed + 153 (book 1), + 161 (book 2). The review
  practices carry PDF page numbers, not printed ones.

## Collect finished agents (one command)

```
cd work/zap-pdf && python3 collect.py
```

It fetches every finished agent branch, merges the ones that carry new commits, skips the
ones already merged, and prints what failed. Then in the repo:

```
node scripts/audit-key-answers.js      # must be 0 failures
node scripts/check-blank-count.js      # failures are listed in data/CHECK-FINDINGS-blank-box.md
```

Then count items per block, by half, and relaunch anything short:
`python3 launch_bk3.py "chapter 09"`, `python3 launch_check.py chunilmun1 chapter06`.

## Rules that never change

- Nothing is published live until a block is built, checked, has its sound and is wired in
  `assets/js/catalog.js`. No half-book in the menu.
- No guessed English, no invented option, no key from anywhere but the book's own key pages.
- Never touch student data. Never bump `version.json` for a half-finished book.
