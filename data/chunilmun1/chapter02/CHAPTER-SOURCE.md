# Chapter 02 — page check

Block: chunilmun1 chapter02. 184 items in the existing practices.

## Pages read

Student book `data/chunilmun1/_src/chapter02/` (PDF page → printed corner):

- p-016 → 22 (Unit 1 exercise A–C)
- p-017 → 23 (Unit 2 grammar, POINT 3)
- p-018 → 24 (POINT 4)
- p-019 → 25 (Unit 2 exercise A–C)
- p-020 → 26 (Unit 3 grammar, POINT 5)
- p-021 → 27 (POINT 6)
- p-022 → 28 (POINT 7–8)
- p-023 → 29 (Unit 3 exercise A–C)
- p-024 → 30 (Chapter Test 1–9)
- p-025 → 31 (Chapter Test 10–15)

Workbook `data/chunilmun1/_src/chapter02-wb/`:

- p-161 → 8 (Unit 1 A–B)
- p-162 → 9 (Unit 1 C–D)
- p-163 → 10 (Unit 2 A–B)
- p-164 → 11 (Unit 2 C–D)
- p-165 → 12 (Unit 3 A–B)
- p-166 → 13 (Unit 3 C–D)
- p-167 → 14 (Chapter Test 1–7)
- p-168 → 15 (Chapter Test 8–14)

Printed page numbers already match `pages` (student book 22, 25, 29, 30–31; workbook 8–15).

## Key pages read

`data/chunilmun1/_src/_keys/`:

- k-285, k-286 — student-book answer booklet pp. 31–32, Chapter 12 only
- k-287 — workbook answer-key cover
- k-288, k-289 — workbook Chapter 01
- k-290, k-291, k-292 — workbook Chapter 02 (booklet pp. 36–37), including the chapter test

The student-book answer key for Chapter 02 is not in this image set. The set starts at PDF page 285, which is already Chapter 12.

## Corrections

- `cm1:wb-c02:u3-A` A7: the page has two blanks and the key is `doesn't live`. JSON had three blanks and `doesn't|live|`.
- `cm1:wb-c02:u3-A` A8: the page has two blanks and the key is `doesn't have`. JSON had three blanks and `doesn't|have|`.
- `cm1:wb-c02:u3-D` D1: key is `Did he break the window`. JSON `accept[0]` was `Did he break the window?`.
- `cm1:wb-c02:u3-D` D2: key is `didn't read the comic book`. JSON `accept[0]` was the whole sentence.
- `cm1:wb-c02:u3-D` D3: key is `Did they watch`. JSON `accept[0]` was the whole sentence.
- `cm1:wb-c02:u3-D` D4: key is `didn't do her homework`. JSON `accept[0]` was the whole sentence.
- `cm1:wb-c02:u3-D` D5: key is `didn't clean my room`. JSON `accept[0]` was the whole sentence.
- `cm1:wb-c02:u3-D` D6: key is `Did you meet`. JSON `accept[0]` was the whole sentence.
- `cm1:wb-c02:u3-D` D7: key is `didn't remember his name`. JSON `accept[0]` was the whole sentence.
- `cm1:c02:test` q5: printed page 30 has one line before `every day.` JSON had three blanks.
- `cm1:c02:test` q6: printed page 30 has one line before `yesterday.` JSON had three blanks.
- `cm1:c02:test` q13: the picture page has one blank for (2), and the answer is `didn't play`. Marked `phraseBlanks` so that two-word answer stays in the one printed blank.
- `cm1:wb-c02:test` q6: the key is `bakes cookies` / `does club activities` / `play video games`, one phrase per printed blank. Marked `phraseBlanks`.

## Unsettled

- Student-book `accept` values were not changed. Their key pages are not in `_keys/`. Exercise wording was checked on pp. 22, 25, 29–31. Test q13 follows the picture (hamburger eaten, computer games crossed out). Test q15 follows the table on p. 31.
- Grammar-page Check up drills on printed pp. 23, 26, 27, and 28 are not in these practices. They were not added.
