# Chapter 01 workbook — page check

Block: workbook 01 (`wb-c01`). Student-book files already in this folder were not changed.

## Printed pages

Workbook images `data/chunilmun3/_src/wb01/`. The number in the file name is the PDF page. `pages` in the JSON is the printed page in the corner.

| PDF image | Printed page | What is on it |
| --- | --- | --- |
| p-167.jpg | (no exercise number) | Irregular-verb chart. No items. |
| p-168.jpg | cover | Workbook cover. No items. |
| p-169.jpg | 2 | Unit 01 A (10) and B (8) |
| p-170.jpg | 3 | Unit 01 C (4, plus one grey 보기) and D (11) |
| p-171.jpg | 4 | Unit 02 A (7) and B (5) |
| p-172.jpg | 5 | Unit 02 C (4, plus one grey 보기) and D (6) |
| p-173.jpg | 6 | Chapter Test 1–8 |
| p-174.jpg | 7 | Chapter Test 9–15 |
| p-175.jpg | 8 | Chapter 02 Unit 01. Not this block. |

Grey 보기 cards (Unit 01 C, Unit 02 C) are `exampleCount: 1` and are not items.

## Key pages

Workbook answer pages, header `Chapter 01 완료 시제`:

- `k-312.jpg` — printed page 39. Unit 01 A–D and Unit 02 A–B.
- `k-313.jpg` — printed page 40. Unit 02 C–D and the Chapter Test answer line (1–15), plus 해설.

`k-314.jpg` starts `Chapter 02 조동사` after the last lines of test 14. No Chapter 01 item is only on that page.

## Item count

70 graded items.

- `wb-c01-u1-A.json` 10
- `wb-c01-u1-B.json` 8
- `wb-c01-u1-C.json` 4
- `wb-c01-u1-D.json` 11
- `wb-c01-u2-A.json` 7
- `wb-c01-u2-B.json` 5
- `wb-c01-u2-C.json` 4
- `wb-c01-u2-D.json` 6
- `wb-c01-test.json` 15

No printed item was skipped.

## Notes

- Unit 01 A prints ⓐ 계속, ⓑ 경험, ⓒ 완료, ⓓ 결과. The letter is `accept[0]`; the choice list is those four meanings in that order.
- Unit 02 B prints ⓐⓑⓒ the same way.
- Unit 01 D underlines were read off the page. The key’s correction is the whole underlined span: D1 `Have you ever visited`, D3 `have just met`, D4 `did she water`, D5 `took`, D6 `has gone to`, D9 `has owned`, D10 `have not` / `haven't` `been sleeping`, D11 `have been`. D2, D7, and D8 are O.
- Unit 02 D draws a separate short blank per word. Counted strokes: D1 three, D2 five, D3 four, D4 five, D5 five, D6 five. They match the key phrases split into words (`had gone home`, `had left my cell phone`, `had cleared the snow`, `had received the first prize`, `had come off my shirt`, `had been in the hospital`).
- Unit 02 A2 prints `the Sun` with a capital S.
- Where the key prints two forms in parentheses, both are accepted: Unit 02 C3 `hadn't` and `had not`; Unit 01 D10 `have not been sleeping` and `haven't been sleeping`; test 12 `Henry has studied Korean since 2022` and `Henry has been studying Korean since 2022`.
- Test 12 and 13 print English only, so they have no `promptKo`. The Korean for test 5, 6, 7, and 15 is the Korean printed on pages 6–7.
- `unitId` is `wb-chapter-01`, the same workbook unit id books 1 and 2 use, so the app routes it to the workbook path.
