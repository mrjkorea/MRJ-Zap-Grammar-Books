# Chapter 10 — 가정법

Read from the page images. The PDF text layer was not used. Student-book Unit Exercise and Chapter Test answers are the printed key. Check-up drills on the point pages are not practice files, matching chapter 01 and the later chapters that have both halves.

## Printed pages

Student book `data/chunilmun3/_src/ch10/`:

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-127.jpg | (no footer number) | POINT 4–6 example sentences 927–935. No scored exercise. |
| p-128.jpg | (no footer number) | Key Understandings. No items. |
| p-129.jpg | 139 | POINT 1 가정법 과거. No scored exercise. |
| p-130.jpg | 140 | POINT 1 Check Up 1–3. Not a practice file. |
| p-131.jpg | 141 | POINT 2, plus a 3-item Check Up. Not a practice file. |
| p-132.jpg | 142 | Unit 1 Unit Exercise A–C. Encoded. |
| p-133.jpg | 143 | POINT 3 I wish, plus a 3-item Check Up. Not a practice file. |
| p-134.jpg | 144 | POINT 4 as if, plus a 2-item Check Up. Not a practice file. |
| p-135.jpg | 145 | Unit 2 Unit Exercise A–C. Encoded. |
| p-136.jpg | 146 | POINT 5–6, plus two Check Ups. Not a practice file. |
| p-137.jpg | 147 | Unit 3 Unit Exercise A–C. Encoded. |
| p-138.jpg | 148 | Chapter Test 1–6. Encoded. |
| p-139.jpg | 149 | Chapter Test 7–14. Encoded. |
| p-140.jpg | (no footer number) | Chapter 11 수일치, sentences 936–. Not chapter 10. |

Workbook. Chapter 10 starts on `wb09/p-249.jpg` (the folder split falls inside this chapter) and continues through `wb10/`. `wb10/p-257.jpg` is Chapter 11.

| Image | Printed page | What is on it | Answer-page citation |
| --- | --- | --- | --- |
| wb09/p-249.jpg | 82 | Unit 1 A–B | (header has no page citation on this spread) |
| wb10/p-250.jpg | 83 | Unit 1 C–D | 정답 및 해설 p.62 |
| wb10/p-251.jpg | 84 | Unit 2 A–B | |
| wb10/p-252.jpg | 85 | Unit 2 C–D | 정답 및 해설 p.62 |
| wb10/p-253.jpg | 86 | Unit 3 A–B | |
| wb10/p-254.jpg | 87 | Unit 3 C–D | 정답 및 해설 p.63 |
| wb10/p-255.jpg | 88 | Workbook Chapter Test 1–8 | |
| wb10/p-256.jpg | 89 | Workbook Chapter Test 9–15 | 정답 및 해설 p.63 |
| wb10/p-257.jpg | 90 | Chapter 11 수일치. Not chapter 10. | |

## Key pages

Student book, read in full:

- `k-302.jpg` — 정답 및 해설 p.28. Chapter 10 opens here. POINT 1–2 Check Ups and Unit Exercise p.142 section A.
- `k-303.jpg` — 정답 및 해설 p.29. Unit Exercise p.142 sections B–C, p.145 A–C, and p.147 section A.
- `k-304.jpg` — 정답 및 해설 p.30. Unit Exercise p.147 sections B–C and Chapter Test p.148 answers 1–14.
- `k-305.jpg` is Chapter 11 일치와 화법. It has no chapter 10 answer.

Workbook keys were read as well. They run one answer-booklet page per image, and they stop before this chapter:

| Image | Footer | What it is |
| --- | --- | --- |
| k-312.jpg | 39 | Workbook Chapter 01 |
| k-313.jpg | 40 | Workbook |
| k-316.jpg | 43 | Workbook |
| k-320.jpg | 47 | Workbook |
| k-323.jpg | 50 | Workbook |
| k-326.jpg | 53 | Workbook |
| k-328.jpg | 55 | Workbook Chapter 07 still in progress |
| k-329.jpg | 56 | Workbook Chapter 08 접속사 starts |
| k-330.jpg | 57 | Workbook Chapter 08 Chapter Test (through item 6). Last key image. |

Pages 39 through 57 are 19 images (`k-312` through `k-330`) with no gap. Chapter 10 workbook cites 정답 및 해설 p.62 and p.63. Those pages are not in the scan. No workbook answer was invented.

## Item count

Student book, 61 scored items, all keyed. `node scripts/audit-key-answers.js` reports 0 failures. `node scripts/check-blank-count.js` reports 0 mismatches for 천일문 3, including these files.

- `c10-u1-A` 7, `c10-u1-B` 4, `c10-u1-C` 5 (p. 142)
- `c10-u2-A` 5, `c10-u2-B` 5, `c10-u2-C` 6 (p. 145)
- `c10-u3-A` 6, `c10-u3-B` 4, `c10-u3-C` 5 (p. 147)
- `c10-test` 14 (pp. 148–149)

## Ambiguities kept from the key

- Unit 1 C4 key box prints `I had not[hadn't] lost the receipt, could have returned the item`. The second blank has no second “I”. `accept[0]` is that printing, split on the comma. The Korean gloss is “나는 그 물건을 반품할 수 있었을 텐데,” so the form with “I” before “could have returned” is also accepted.
- Unit 1 C5 stem is printed `As my teeth hurts`. Left as printed. Key: `my teeth did not[didn't] hurt, I could eat ice cream`.
- Short underlines on Unit 1 B and Unit 3 C are one word each, split on the key’s word breaks (`became, would make` → `became|would|make`, and the same for the other rows). Unit 3 C4’s word bank gives `clean up` as one chunk and the line has four underlines; the last box is `cleaned up`.
- Chapter Test 4 key is `could have had`. The underlined words are `could have`.
- Chapter Test 6 key is `②, ④` (choose all).
- Chapter Test 10 ④ is printed `I could not fixed my bike` (no “have”). The key is ⑤, the sentence with “have”.
- Chapter Test 1 ⑤ is printed `will put`. Key is ② `knew`.
- Chapter Test 9 key is `I could finish`.

## Not encoded

Check Up drills on the point pages (answers are on the key; they are not a practice file in this book):

- p. 140 Check Up 1: 1② 2② 3① 4① 5② 6②. Check Up 2: knew / were / had / spoke / didn't[did not] eat / could sleep / would not[wouldn't] have. Check Up 3: ③.
- p. 141 Check Up: 1② 2③ 3③.
- p. 143 Check Up: 1② 2③ 3③.
- p. 144 Check Up: 1② 2①.
- p. 146 Check Up (POINT 5): 1③ 2②. Check Up (POINT 6): it were not for / it had not been for.

Workbook chapter 10, skipped because 정답 및 해설 p.62–63 are not in the key images. 81 printed items, none encoded:

- p. 82 A1–A6, B1–B7 (13)
- p. 83 C1–C5, D1–D5 (10)
- p. 84 A1–A8, B1–B5 (13)
- p. 85 C1–C5, D1–D4 (9)
- p. 86 A1–A7, B1–B4 (11)
- p. 87 C1–C5, D1–D5 (10)
- pp. 88–89 Chapter Test 1–15 (15)
