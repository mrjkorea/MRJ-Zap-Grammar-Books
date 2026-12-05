# Chapter 09 — 관계사

Student-book unit exercises, the student chapter test, and the workbook are built from the page images and the book's own answer key.

## Printed pages used

Student book images `data/chunilmun3/_src/ch09/`. Printed page = image number + 10.

| Image | Printed | What is on the page |
| --- | --- | --- |
| p-111 | 121 | Grammar points 6–11 (summary). No scored unit items. |
| p-112 | 122 | Unit 1 관계대명사, POINT 1–2 and check up. |
| p-113 | 123 | POINT 3–4 and check up. |
| p-114 | 124 | POINT 4 check up, POINT 5, check up. |
| p-115 | 125 | Unit 1 Unit Exercise A, B, C. |
| p-116 | 126 | Unit 2, POINT 6. |
| p-117 | 127 | POINT 6 check up, POINT 7. |
| p-118 | 128 | POINT 7 check up, POINT 8, check up. |
| p-119 | 129 | Unit 2 Unit Exercise A, B, C. |
| p-120 | 130 | Unit 3 관계부사, POINT 9, check up. |
| p-121 | 131 | POINT 10–11, check up. |
| p-122 | 132 | Unit 3 Unit Exercise A, B, C. |
| p-123 | 133 | Chapter Test 1–8. |
| p-124 | 134 | Chapter Test 9–16. |
| p-125 | 135 | Chapter Test 17–22. |
| p-126 | 136 | Chapter 10 가정법 starts here. Not part of this block. |

Check-up drills on the grammar pages are not practice files. Chapter 01 is built the same way: only Unit Exercise sections and the Chapter Test.

Workbook images `data/chunilmun3/_src/wb09/` plus the chapter's first workbook page, which is filed under `review-02`.

| Image | Printed | What is on the page |
| --- | --- | --- |
| review-02/p-241 | WB 74 | Chapter 09 Unit 1 A–B. Misfiled outside `wb09`. |
| wb09/p-242 | WB 75 | Unit 1 C–D. |
| wb09/p-243 | WB 76 | Unit 2 A–B. |
| wb09/p-244 | WB 77 | Unit 2 C–D. |
| wb09/p-245 | WB 78 | Unit 3 A–B. |
| wb09/p-246 | WB 79 | Unit 3 C–D. |
| wb09/p-247 | WB 80 | Chapter Test 1–8. |
| wb09/p-248 | WB 81 | Chapter Test 9–15. |
| wb09/p-249 | WB 82 | Chapter 10 workbook starts here. Not part of this block. |

## Key pages used

Answer-key images `data/chunilmun3/_src/_keys/`. The chapter header is on k-299.

| Image | Answer-booklet page | What it answers |
| --- | --- | --- |
| k-299.jpg | 정답 및 해설 25 | Chapter 09 header, Unit 1 check up and Unit Exercise p.125. |
| k-300.jpg | 26 | Unit 2 exercise p.129, start of Unit 3. |
| k-301.jpg | 27 | Unit 3 exercise p.132 and Chapter Test p.133 answers 1–22. |
| k-302.jpg | 28 | Rest of the Chapter Test explanations, then Chapter 10. |

Student-book corner marks match those pages: Unit Exercise p.125 → 정답 p.25, p.129 → p.26, p.132 and the test → p.27.

## Item count

Student book, 69 items, all keyed:

- `c09-u1-A.json` 4, `c09-u1-B.json` 5, `c09-u1-C.json` 7 (p. 125)
- `c09-u2-A.json` 4, `c09-u2-B.json` 4, `c09-u2-C.json` 7 (p. 129)
- `c09-u3-A.json` 4, `c09-u3-B.json` 5, `c09-u3-C.json` 7 (p. 132)
- `c09-test.json` 22 (pp. 133–135)

Unit 2 A has one grey `<보기>` worked example (`exampleCount` 1). It is not an item.

## Ambiguities kept from the key

- Key prints `who[whom]` and `which[that]`. `accept[0]` / `rewriteAccept[0]` is that printed form. The two words are also accepted on their own.
- Chapter Test 8–9 key is `are, is` and `That, What`. Two boxes: the wrong word, then the corrected word.
- Chapter Test 5 key is the full sentence. A final period is stored; the grader ignores end punctuation.
- Unit 2 C5 (`He avoids whatever makes him feel stressed.`) is O. No underline was clear on the page, so the sentence has no `<u>` tag.
- Unit 2 B word bank, each used once: for, on, with, about.

## Workbook

Pages read: review-02/p-241 (WB 74), wb09/p-242 through p-248 (WB 75–81). p-249 is Chapter 10 and was not used.

Key pages read: k-331 is 총괄평가 2회 (chapters 05–08), not this block. Chapter 09 workbook answers start at the bottom of k-332 (정답 p.59, Unit 1 A), continue on k-333 (p.60, Unit 1 B–D and Unit 2 A–D), and finish on k-334 (Unit 3 A–D on the left, Chapter Test 1–15 on the right, header p.80).

108 items, none skipped:

- `wb-c09-u1-A.json` 10, `wb-c09-u1-B.json` 8, `wb-c09-u1-C.json` 7, `wb-c09-u1-D.json` 11 (pp. 74–75)
- `wb-c09-u2-A.json` 5, `wb-c09-u2-B.json` 5, `wb-c09-u2-C.json` 6, `wb-c09-u2-D.json` 11 (pp. 76–77)
- `wb-c09-u3-A.json` 5, `wb-c09-u3-B.json` 5, `wb-c09-u3-C.json` 11, `wb-c09-u3-D.json` 9 (pp. 78–79)
- `wb-c09-test.json` 15 (pp. 80–81)

Unit 2 A has one grey `<보기>` worked example (`exampleCount` 1). It is not an item.

## Workbook ambiguities kept from the key

- Bracket keys stay as printed in `accept[0]` / `rewriteAccept[0]`: `who[that]`, `which[that]`, `who[whom]`, `who[whom, that]`. Each alternative is also accepted as a full phrase.
- Unit 2 B is two boxes (preposition + relative pronoun). `accept[0]` is the printed phrase; a `word|word` form is stored after it.
- Chapter Test 4–5 keys are `that, which` and `are, is`. Two boxes, wrong word then correction, with the printed phrase first.
- Chapter Test 9 key prints `lots of students who take notes on table PCs`. The item's word bank prints `tablet PCs`. `accept[0]` is the key's `table`; `tablet` is also accepted.
- Chapter Test 10 key is `①, ②`. Both sentences are required (`select: multi`).
- Unit 2 D10 key prints `Whatever` with a capital W. Unit 3 D5 underlines `Whenever`.
