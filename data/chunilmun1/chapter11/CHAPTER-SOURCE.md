# Chapter 11 — page check

Block: chunilmun1 chapter11. 159 practice items checked (student book 60, workbook 99).

## Pages read

Student book `data/chunilmun1/_src/chapter11/` (PDF page = printed page − 6):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-134.jpg | 140 | Unit 1 Unit Exercise A, B, C |
| p-135.jpg | 141 | Unit 2 grammar (POINT 3) and check up, 10 items |
| p-136.jpg | 142 | Unit 2 grammar (POINT 4) and check up, 6 items |
| p-137.jpg | 143 | Unit 2 Unit Exercise A, B, C |
| p-138.jpg | 144 | Unit 3 grammar (POINT 5–6) and check up, 2 items |
| p-139.jpg | 145 | Unit 3 Unit Exercise A, B, C |
| p-140.jpg | 146 | Chapter Test 1–8 |
| p-141.jpg | 147 | Chapter Test 9–15 |

Workbook `data/chunilmun1/_src/chapter11-wb/` (PDF page = printed page + 153):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-237.jpg | 84 | Unit 1 A, B |
| p-238.jpg | 85 | Unit 1 C, D |
| p-239.jpg | 86 | Unit 2 A, B |
| p-240.jpg | 87 | Unit 2 C, D |
| p-241.jpg | 88 | Unit 3 A, B |
| p-242.jpg | 89 | Unit 3 C, D |
| p-243.jpg | 90 | Chapter Test 1–8 |
| p-244.jpg | 91 | Chapter Test 9–16 |

The `pages` values already match those corners. None were copied from book 2.

## Key pages read

| Image | Printed page | What is on it |
| --- | --- | --- |
| k-313.jpg | 59 | Workbook Chapter 11 Unit 1 A and B. The top of the page is the end of Chapter 10. |
| k-314.jpg | 60 | Workbook Chapter 11 Unit 1 C–D, Unit 2 A–D, Unit 3 A–C |
| k-315.jpg | 61 | Workbook Chapter 11 Unit 3 D and the Chapter Test, items 1–16 |

k-316.jpg is printed p. 62 and is workbook Chapter 12. k-285.jpg is printed p. 31 and is student-book Chapter 12. The student-book Chapter 11 key (the exercise pages point at 정답 및 해설 p.29, the test at p.30) is not in `_src/_keys/`.

Workbook `accept[0]` was checked against k-313, k-314, and k-315. Sentence items whose `accept[0]` is the full line still contain the key’s completion. Where the key prints `until[till]`, both forms are accepted and `accept[0]` stays `until tomorrow`.

## Corrections

- wb-c11-u1-B B1: the key is `over` (보기: under, around, over). JSON said `above`.
- wb-c11-u3-B B2: the key is `through` for both blanks. JSON said `on|through`.
- wb-c11-u1-C C4: the page prints one blank and the choice `out of`. The key prints `out of`. Marked `phraseBlanks` so that one box keeps the phrase.
- wb-c11-u2-D D1: the key prints `until[till] tomorrow`. Added `till tomorrow`. `accept[0]` stays `until tomorrow`.
- wb-c11-test 1: the page starts each line with a bullet. JSON had no bullet.
- wb-c11-test 2: the page starts each line with a bullet. JSON had no bullet.
- wb-c11-test 3: the page starts each line with a bullet. JSON had no bullet.
- wb-c11-test 4: the key is `under`, `on`, `between`. JSON also accepted `beside` for the third blank.
- wb-c11-test 12: the page prints a blank on each side of (A) through (E). JSON had bare `(A)` through `(E)`.
- wb-c11-test 13: the page prints a bullet and a blank on each side of (A) and (B). JSON had bare `(A)` and `(B)` and no bullets.
- wb-c11-test 14: the page prints a bullet and a blank on each side of (A) and (B). JSON had bare `(A)` and `(B)` and no bullets.
- c11-test 1: the page prints a bullet and a blank on each side of (A) and (B). JSON had bare `(A)` and `(B)` and no bullets.
- c11-test 2: the page prints a bullet and a blank on each side of (A) and (B). JSON had bare `(A)` and `(B)` and no bullets.
- c11-test 3: the page prints a bullet and a blank on each side of (A) and (B). JSON had bare `(A)` and `(B)` and no bullets.
- c11-test 5: the page starts the English line with `→`. JSON had no arrow. The two answer blanks stay one box each.
- c11-test 9: the page prints a blank on each side of (A) through (E). JSON had bare `(A)` through `(E)`.
- c11-test 14: the page numbers the lines `(1)` `(2)` `(3)`. JSON said `1.` `2.` `3.`

## Blank-box finding

`wb-c11-u1-C` C4 is the only row for this block in `data/CHECK-FINDINGS-blank-box.md`. The printed choice and the key are the phrase `out of` in one blank. The one-word house line was flagging it. `phraseBlanks` records that the print keeps the phrase in that box.

## Unsettled

- Student-book `accept[0]` values (Unit Exercise A–C and the Chapter Test, 60 items) were checked against the printed stems, choices, labels, and blank counts. They were not checked against a key page. Booklet pp. 29–30 are not in `data/chunilmun1/_src/_keys/`.
- Student-book pp. 141, 142, and 144 print lesson check-ups (p. 141: 10 items; p. 142: 6 items; p. 144: 2 items). They are not Unit Exercise or Chapter Test items, and this chapter has no practice file for them. They were not added.
- c11-u3-B B2: the section says the same preposition goes in both blanks, and the bank is with, against, to, through. JSON has `against|with`. The other three items in that section use one word twice. No student-book key page was available, so the answer was not changed.
- c11-test 5: the page draws the label inside the blank, with a line on each side of `(A)` and of `(B)`. The item is a two-word fill (`at`, `in`). A second underscore run on each label would add a box the key does not ask for. Left as one box per label.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0.
- `node scripts/check-blank-count.js`: chapter 11 adds 0 failures. The script still exits 1 because other chapters have mismatches.
