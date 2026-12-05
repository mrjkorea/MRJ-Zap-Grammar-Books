# Chapter 09 — 관계사

Student-book unit exercises and the chapter test are in the JSON. Every answer was read from the printed key. The workbook half is not in the JSON: its answer pages are not in the key images, and those answers were not invented.

## Printed pages

Student book images `data/chunilmun3/_src/ch09/`. Printed page = image number + 10. Checked against the footer on each exercise page.

| Image | Printed | What is on the page |
| --- | --- | --- |
| p-111 | 121 | Grammar points 6–11 (summary sentences 893–910). No scored unit items. |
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

Workbook images. The chapter's first workbook page is filed under `review-02`. `wb09/p-249.jpg` is Chapter 10.

| Image | Printed | What is on the page | Corner |
| --- | --- | --- | --- |
| review-02/p-241 | WB 74 | Chapter 09 Unit 1 A–B. Misfiled outside `wb09`. | Header is the chapter title. No 정답 corner on this left page. |
| wb09/p-242 | WB 75 | Unit 1 C–D. | 정답 및 해설 p.59 |
| wb09/p-243 | WB 76 | Unit 2 A–B. One grey `<보기>` on A. | Header is the unit title. |
| wb09/p-244 | WB 77 | Unit 2 C–D. | 정답 및 해설 p.60 |
| wb09/p-245 | WB 78 | Unit 3 A–B. | Header is the unit title. |
| wb09/p-246 | WB 79 | Unit 3 C–D. | 정답 및 해설 p.61 |
| wb09/p-247 | WB 80 | Chapter Test 1–8. | Header is Chapter Test. |
| wb09/p-248 | WB 81 | Chapter Test 9–15. | 정답 및 해설 p.61 |
| wb09/p-249 | WB 82 | Chapter 10 workbook starts here. Not part of this block. | |

## Key pages

Answer-key images `data/chunilmun3/_src/_keys/`. Footers were read from the page images.

Student book:

| Image | Footer | What it answers |
| --- | --- | --- |
| k-299.jpg | 정답 및 해설 25 | Chapter 09 header, Unit 1 check up and Unit Exercise p.125. |
| k-300.jpg | 26 | Unit 2 exercise p.129, start of Unit 3. |
| k-301.jpg | 27 | Unit 3 exercise p.132 and Chapter Test p.133 answers 1–22. |
| k-302.jpg | 28 | Rest of the Chapter Test explanations, then Chapter 10. |

The Chapter Test answer box on k-301 reads: 1④ 2⑤ 3③ 4 `Have you ever been to the town where a shooting star fell?` 5 `Tell me how you memorize English words quickly.` 6④ 7④ 8 `are, is` 9 `That, What` 10④ 11② 12⑤ 13② 14 `the reason why she is crying` 15 `the camera which I lent you yesterday` 16 `The house where Ashley lives` 17③ 18③ 19 `②, ⑤` 20 `Amy, who is my best friend` 21 `her ring, which is very expensive` 22②.

Workbook key images were read at both ends of that section. k-312.jpg footer is 정답 및 해설 39 (workbook answers begin). k-329.jpg is 56 and k-330.jpg is 57, and both are still Chapter 08 접속사 workbook (Unit 3 and the Chapter Test through item 15). Nothing after k-330.jpg is in the folder. Chapter 09 workbook corners cite 정답 및 해설 pp. 59–61. With k-299 = page 25, page 59 would be about k-333. Those pages are not in this scan.

## Item count

Student book, 69 items, all keyed:

- `c09-u1-A.json` 4, `c09-u1-B.json` 5, `c09-u1-C.json` 7 (p. 125)
- `c09-u2-A.json` 4, `c09-u2-B.json` 4, `c09-u2-C.json` 7 (p. 129)
- `c09-u3-A.json` 4, `c09-u3-B.json` 5, `c09-u3-C.json` 7 (p. 132)
- `c09-test.json` 22 (pp. 133–135)

Unit 2 A has one grey `<보기>` worked example (`exampleCount` 1): `I have a cousin, who lives in Paris.` It is not an item. Unit 2 B's `<보기>` is the word bank `for, on, with, about`, not a worked example.

## Ambiguities kept from the key

- Key prints `who[whom]` and `which[that]`. `accept[0]` / `rewriteAccept[0]` is that printed form. The two words are also accepted on their own.
- Chapter Test 8–9 key is `are, is` and `That, What`. Two boxes: the wrong word, then the corrected word.
- Chapter Test 4–5 key is the full sentence. A final period is stored; the grader ignores end punctuation.
- Chapter Test 19 key is two choices, `②, ⑤`.
- Unit 2 C5 (`He avoids whatever makes him feel stressed.`) is O. No underline was clear on the page, so the sentence has no `<u>` tag.
- Unit 2 B word bank, each used once: for, on, with, about.

## Skipped — workbook, answer pages not in the scan

108 workbook items. No `wb-c09-*.json` files. The sentences are printed and readable. The answers are not, so the items were not built.

- WB p.74 Unit 1 A1–A10, B1–B8 (18). A is 주격/목적격/소유격. B word bank: whose, what, which, who.
- WB p.75 Unit 1 C1–C7, D1–D11 (18). C joins two sentences. D is O/X.
- WB p.76 Unit 2 A1–A5, B1–B5 (10). A has one grey `<보기>` (`I have a friend, who became a school president.`), not counted.
- WB p.77 Unit 2 C1–C6, D1–D11 (17). C word bank: with, on, for, from, at, to.
- WB p.78 Unit 3 A1–A5, B1–B5 (10).
- WB p.79 Unit 3 C1–C11, D1–D9 (20).
- WB pp.80–81 Chapter Test 1–15 (15).
