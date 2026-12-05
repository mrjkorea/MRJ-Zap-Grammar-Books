# Chapter 03 — 수동태 — student book

Student-book files only. The workbook JSON in this folder was already built and was not rewritten.

## Printed pages read

Student scans `data/chunilmun3/_src/ch03/`. The file number is the PDF page. `pages` in the JSON is the printed number in the corner.

| Scan | Printed page | What is on it |
| --- | --- | --- |
| p-027.jpg | footer hidden | POINT 6–9 summary, sentences 718–735. No exercise numbers. |
| p-028.jpg | 38 | Unit 1 수동태의 형태, POINT 1, two Check ups. |
| p-029.jpg | 39 | POINT 2–3, two Check ups. |
| p-030.jpg | 40 | POINT 4–5, two Check ups. |
| p-031.jpg | 41 | Unit 1 Unit Exercise A–C. |
| p-032.jpg | 42 | Unit 2 SVOO, one Check up. |
| p-033.jpg | 43 | POINT 7 SVOC, two Check ups. |
| p-034.jpg | 44 | Unit 2 Unit Exercise A–C. |
| p-035.jpg | 45 | Unit 3 POINT 8, one Check up. |
| p-036.jpg | 46 | POINT 9, one Check up. |
| p-037.jpg | 47 | Unit 3 Unit Exercise A–C. |
| p-038.jpg | 48 | Chapter Test 1–8. |
| p-039.jpg | 49 | Chapter Test 9–15. |
| p-040.jpg | (Chapter 04) | to부정사 opener. Not this chapter. |

## Key pages read

Student-book keys for chapters 01–03 are `k-274.jpg`–`k-284.jpg`. Chapter 03 of the student book is the end of that run.

- `k-281.jpg` is still Chapter 02 (조동사 chapter test, items 12–20). No Chapter 03 exercise.
- `k-282.jpg` — 정답 및 해설 p.8. Unit 1 Check ups still running, then Unit 1 Unit Exercise A–C, then Unit 2 POINT 6 Check up.
- `k-283.jpg` — 정답 및 해설 p.9. Unit 2 Unit Exercise A–C, Unit 3 Check ups and Unit Exercise A–C, and the Chapter Test answer line.
- `k-284.jpg` — 정답 및 해설 p.10. Chapter Test 해설, then Chapter 04 starts.

`k-285.jpg` and later were not used. They are later chapters.

Chapter Test answer line on k-283: 1 ②, 2 ④, 3 ①, 4 ③, 5 ②, 6 The lights were turned off by the coach, 7 Seat belts should be fastened by passengers, 8 ⑤, 9 ③, 10 ②, 11 ④, 12 are being sold, 13 should be washed, 14 ③, 15 being enjoyed, be enjoyed.

## Items written

61 graded student-book items.

- `c03-u1-A.json` 4, `c03-u1-B.json` 6, `c03-u1-C.json` 7 (printed p. 41)
- `c03-u2-A.json` 4, `c03-u2-B.json` 4, `c03-u2-C.json` 6 (printed p. 44)
- `c03-u3-A.json` 4, `c03-u3-B.json` 5, `c03-u3-C.json` 6 (printed p. 47)
- `c03-test.json` 15 (printed pp. 48–49)

Printed counts on those pages: 4+6+7, 4+4+6, 4+5+6, and 15. They match.

## Grey 보기 cards

- Unit 2 B (p. 44) has one worked example: “My friends usually call me Jay. → I am usually called Jay by my friends.” `exampleCount` is 1. It is not an item.
- Unit 3 A and Unit 3 B 보기 boxes are word banks (구동사; 전치사), not worked examples. `exampleCount` is 0. The words are in the section direction.

## Skipped

Grammar-page Check ups are not in the JSON. Chapter 01 encodes Unit Exercise sections and the Chapter Test only, and the file names for this block are `c03-uK-S` and `c03-test`. Their answers are on k-282 and k-283. They were not guessed into the unit files.

- p. 38 Check up 1: 2. Check up 2: 5.
- p. 39 POINT 2 Check up: 5. POINT 3 Check up: 2.
- p. 40 POINT 4 Check up: 2. POINT 5 Check up: 4.
- p. 42 Check up: 2.
- p. 43 Check up 1: 4. Check up 2: 3.
- p. 45 Check up: 4.
- p. 46 Check up: 3.

36 Check up items, not written. No Unit Exercise item and no Chapter Test item was skipped.

## Kept as printed

- Test 14: the answer line is ③, the choice “4개”. The 해설 on k-284 names ⓑ and ⓒ. The answer number on the line was kept.
- Test 15: the key prints “being enjoyed, be enjoyed” for the two blanks (틀린 부분 → 고친 말). The passage reads “The movie can being enjoyed”.
- Unit 2 C5 is O. The underline is “was made relaxed”. C6 is X, “stand” → “to stand”.
- Apostrophes in the JSON are straight (`isn't`, `wasn't`, `It's`, `Teacher's`), the same way chapter 01 stores them.

## Workbook, already in this folder

Not changed by this job. 106 keyed items: u1 A6 B7 C6 D10, u2 A7 B6 C6 D10, u3 A8 B9 C8 D6, test 17. Workbook keys are `k-316.jpg`–`k-318.jpg`.
