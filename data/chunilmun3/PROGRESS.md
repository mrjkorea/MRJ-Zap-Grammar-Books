# 천일문 book 3 — build state (read this first, every run)

Jay's order (2026-12-06): finish 천일문 GRAMMAR LEVEL 3 completely, and check books 1 and 2
page by page. Do not stop until done. A routine runs every hour for five hours to restart
the work if it has stalled.

Repo: `/Users/andreclouthier/OpenBot/Agents/agent-87cc44fa-7b1f-4abd-b6dc-92b3abb33053/work/MRJ-Zap-Grammar-Books`
Model rule: DeepSeek flash for my own work; Cursor cloud agents only on `grok-4.7-high`.

## Track A — build book 3 (12 student chapters + 12 workbook chapters + 3 reviews)

Builder: one Cursor cloud agent per block, from `data/chunilmun3/BUILD-BRIEF.md`, working
from the page images in `data/chunilmun3/_src/<block>/`. Never from a text extract.

Status:

| Block | Agent | State |
|---|---|---|
| ch01 student | done in repo | built, 47 items |
| ch02–ch09 | see `python3 work/zap-pdf/check_agents.py` | running |
| ch10–ch12 | not launched | launch next |
| wb01 | not built | part of chapter 01 (not built) |
| reviews 01–03 | not launched | launch after chapters |

Launch more: `cd work/zap-pdf && python3 launch_bk3.py "chapter 10" "chapter 11" "chapter 12"`
then `python3 launch_bk3.py "review 01" "review 02" "review 03"`.

Collect a finished block:

```
cd work/MRJ-Zap-Grammar-Books
git fetch origin <branch-from-check_agents.py>
git merge --no-ff FETCH_HEAD -m "Book 3 <block>: built from the printed pages"
node scripts/audit-key-answers.js        # must report 0 failures
node scripts/check-blank-count.js        # must not add failures
git push origin main
```

Read an agent's own report: `python3 work/zap-pdf/check_agents.py <agent-id>`

Then check that returned chapter against the page images yourself (DeepSeek vision, page by
page, prompt by prompt) and fix what the print proves wrong. A block is only "checked" after
that pass, and its row in this table says so.

## Track B — books 1 and 2, page-by-page accuracy check

Book 1 and book 2 items are already built; both machine audits are clean (0 unscoreable,
0 cards needing the printed page). What is missing is a page-accurate read of every chapter.
Same method: page images + one agent per chapter + my own page read. Page images for book 1
and book 2 are not cut per chapter yet; do that first with
`work/zap-pdf/make_book_pages.py` (to be written) and commit them under
`data/chunilmun1/_src/<block>/` and `data/chunilmun2/_src/<block>/`.

Known fix already live: book 1 workbook chapter 1 unit 2 C6 accepts `Yes, we are.`.

## Rules that never change

- Nothing is published live until a block is built, checked, has its sound, and is wired in
  the catalog. No half-book in the menu.
- No guessed English, no invented option, no key from anywhere but the book's own key pages.
- Never touch student data. Never bump `version.json` for a half-finished book.
