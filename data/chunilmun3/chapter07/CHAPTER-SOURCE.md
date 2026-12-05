# Chapter 07 — 비교 표현

Scored practice only: Unit Exercise and Chapter Test in the student book and the workbook. Grammar POINT pages and their check-up boxes are not items, matching chapter 01.

## Printed pages

Student book (`data/chunilmun3/_src/ch07/`):

- p-086, printed p.96 — Unit 1 grammar. Check-up only.
- p-087, printed p.97 — Unit 1 Exercise. A 7, B 4, C 5.
- p-088, printed p.98 — Unit 2 grammar.
- p-089, printed p.99 — Unit 2 grammar continued. Check-up only.
- p-090, printed p.100 — Unit 2 Exercise. A 7, B 4 (one grey 보기, not an item), C 4.
- p-091, printed p.101 — Unit 3 grammar. Check-up only.
- p-092, printed p.102 — Unit 3 Exercise. A 6, B 5, C 4.
- p-093, printed p.103 — Chapter Test items 1–8.
- p-094, printed p.104 — Chapter Test items 9–12.
- p-095, printed p.105 — Chapter Test items 13–18.

Not entered:

- p-085 — POINT 4–6 sentences 842–857. No printed page number in the footer, and no scored exercise. Overlaps the later grammar pages.
- p-096 — Chapter 08 title page.

Workbook:

- `data/chunilmun3/_src/wb06/p-221.jpg`, printed p.54 — Chapter 07 Unit 01 starts here (sections A and B). The file sits in the wb06 folder because the folder split falls inside this chapter. Header is “Chapter 07 비교 표현 Unit 01”.
- wb07/p-222.jpg, printed p.55 — Unit 1 sections C and D.
- wb07/p-223.jpg, printed p.56 — Unit 2 sections A and B (one grey 보기, not an item).
- wb07/p-224.jpg, printed p.57 — Unit 2 sections C and D.
- wb07/p-225.jpg, printed p.58 — Unit 3 sections A and B.
- wb07/p-226.jpg, printed p.59 — Unit 3 sections C and D.
- wb07/p-227.jpg, printed p.60 — Workbook Chapter Test items 1–8.
- wb07/p-228.jpg, printed p.61 — Workbook Chapter Test items 9–14.
- wb07/p-229.jpg, printed p.62 — Chapter 08 Unit 01. Not this chapter.

## Key pages

Read from the page images, not the PDF text layer.

- k-293.jpg — student Unit 1 exercise, printed p.97. Footer reads 정답 및 해설 19.
- k-294.jpg — student Unit 2 (p.100) and Unit 3 (p.102). Footer reads 20.
- k-295.jpg — student Chapter Test, header p.103. Footer reads 정답 및 해설 21.
- k-327.jpg — workbook Units 1 and 2 sections A–B, printed pp.54–56. Footer reads 54.
- k-328.jpg — workbook Unit 2 sections C–D, Unit 3, and the Chapter Test banner for p.60. Footer reads 정답 및 해설 55.
- k-296.jpg is Chapter 08 접속사. k-329.jpg starts Chapter 08 after the comparison explanations. Neither supplied a chapter 7 answer that was not already on k-295 or k-328.

## Item count

146 scored items. No scored item was skipped.

| File | Items |
| --- | --- |
| c07-u1-A / B / C | 7 / 4 / 5 |
| c07-u2-A / B / C | 7 / 4 / 4 |
| c07-u3-A / B / C | 6 / 5 / 4 |
| c07-test | 18 |
| wb-c07-u1-A / B / C / D | 8 / 5 / 5 / 5 |
| wb-c07-u2-A / B / C / D | 8 / 4 / 4 / 6 |
| wb-c07-u3-A / B / C / D | 7 / 5 / 5 / 6 |
| wb-c07-test | 14 |

Student book 64. Workbook 82.

## Ambiguities

- Student Unit 3 A5 (p.102). The sentence is “No other cake is as delicious my grandmother's carrot cake.” Only “delicious” is underlined. The key prints “delicious as”. That is `rewriteAccept`. Putting it in place of the underlined word makes “as delicious as”.
- Workbook Unit 3 A2 (p.58). The sentence is “No other thing is as more important as time.” The underline is “as more important”. The key prints “important as”, not “as important as”. Stored as printed.
- Keys print brace alternates: `isn't{is not}`, `wasn't{was not}`, `aren't{are not}`, and `as{so}`. `accept[0]` is the first form (the contraction, then “as”). The other printed combinations are later `accept` entries. Same for “much (still, far)” on student p.100 A1 and “much (even, still, a lot, far)” on workbook p.56 A7.
- A comma in a two-part key (“The darker, the more stars”, “No other, easier”, “animal, animals”, “little, less”) separates the two blanks. It is not typed inside either blank.
- Full-sentence “The 비교급” rewrites include the period, as the grey 보기 does. Chapter Test item 14 and workbook test item 12 do not: the key banner prints the sentence without a final period, and the page already places a period after the answer line.
- Workbook test item 3 prices are printed `7$`, `6$`, `4$`.
- Chapter Test item 12 uses the printed circled letters ⓐ–ⓕ. The answer is ② ⓑ, ⓒ.
- Workbook Unit 1 B5 key is `as{so} carefully as`. The prompt already contains “doesn't drive”.
