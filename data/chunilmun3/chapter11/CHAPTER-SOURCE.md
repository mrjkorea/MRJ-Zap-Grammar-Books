# Chapter 11 — 일치와 화법

Student-book Unit Exercises and the Chapter Test are in the JSON. 76 items. The workbook half is not in the JSON: its answer pages are not in the key scan. No workbook answer was guessed.

## Printed pages

Student book images `data/chunilmun3/_src/ch11/`, read from the page images:

| File | Printed page | What is on it |
| --- | --- | --- |
| p-141 | (no footer number) | Grammar summary, points 5–9, sentences 954–969. No scored items. |
| p-142 | 152 | Unit 1 수일치, points 1–2. Teaching page. |
| p-143 | 153 | Choice check-up (points 1–2), point 3, and a fill check-up. |
| p-144 | 154 | Point 4 and a choice check-up. |
| p-145 | 155 | Unit 1 Exercise A 9, B 7, C 7. Corner: 정답 및 해설 p.31. |
| p-146 | 156 | Unit 2 시제 일치, points 5–6, and two check-ups. |
| p-147 | 157 | Unit 2 Exercise A 6, B 5, C 5. Corner: 정답 및 해설 p.32. |
| p-148 | 158 | Unit 3 화법 전환, point 7 and a check-up. |
| p-149 | 159 | Points 8–9 and two check-ups. |
| p-150 | 160 | Unit 3 Exercise A 6, B 5, C 5. Corner: 정답 및 해설 p.32. |
| p-151 | 161 | Chapter Test 1–8. Corner: 정답 및 해설 p.33. |
| p-152 | 162 | Chapter Test 9–14. |
| p-153 | 163 | Chapter Test 15–21. |
| p-154 | (no footer number) | Chapter 12 특수 구문, points 1–3, sentences 975–987. Not this block. |

Workbook. Unit 1 opens on the last page of the previous folder. Images read:

| File | Printed page | What is on it |
| --- | --- | --- |
| wb10/p-257.jpg | 90 | Chapter 11 Unit 01 A 1–10, B 1–10. |
| wb11/p-258.jpg | 91 | Unit 01 C 1–10, D 1–5. Corner: 정답 및 해설 p.64. |
| wb11/p-259.jpg | 92 | Unit 02 A 1–8, B 1–6. |
| wb11/p-260.jpg | 93 | Unit 02 C 1–5, D 1–5. Corner: 정답 및 해설 p.65. |
| wb11/p-261.jpg | 94 | Unit 03 A 1–6, B 1–6. |
| wb11/p-262.jpg | 95 | Unit 03 C 1–6, D 1–5. Corner: 정답 및 해설 p.65. |
| wb11/p-263.jpg | 96 | Workbook Chapter Test 1–7. |
| wb11/p-264.jpg | 97 | Workbook Chapter Test 8–13. Corner: 정답 및 해설 p.66. |
| wb11/p-265.jpg | 98 | Chapter 12 Unit 01. Not this block. |

## Key pages

Read from the page images. Student-book answers for this chapter:

| File | Answer page | Used for |
| --- | --- | --- |
| k-305 | 31 | Unit 1 exercise p.155, and the check-ups for pp. 152–156. |
| k-306 | 32 | Unit 2 exercise p.157, Unit 3 check-ups, Unit 3 exercise p.160. |
| k-307 | 33 | Chapter Test answer line (pp. 161–163) and the explanations through Q19. |
| k-308 | 34 | Explanations for Q19–21. Chapter 12 starts on this page. |

Workbook keys were read at both ends of `k-312.jpg`–`k-330.jpg` and through the last pages of that range. Footers are the 정답 및 해설 page numbers, and they run in order:

| File | Answer page | Header |
| --- | --- | --- |
| k-312 | 39 | Workbook Chapter 01 완료 시제 |
| k-326 | 53 | Workbook Chapter 06, still 분사 |
| k-328 | 55 | Workbook Chapter 07, 최상급, Chapter Test p.60 |
| k-329 | 56 | Workbook Chapter 08 접속사, Unit 01 p.62 |
| k-330 | 57 | Workbook Chapter 08 Unit 03 and Chapter Test p.68 |

`k-330.jpg` is the last key image. Answer pages 64, 65, and 66, which the workbook corners name for this chapter, are not in the scan. Nothing in k-285–k-330 is the workbook key for Chapter 11.

## Item count

76 student-book items, in the JSON. Each `accept[0]` is the printed key. Multiple choice also stores the digit and the circled number.

| File | Items | Printed page |
| --- | --- | --- |
| c11-u1-A / B / C | 9 / 7 / 7 | 155 |
| c11-u2-A / B / C | 6 / 5 / 5 | 157 |
| c11-u3-A / B / C | 6 / 5 / 5 | 160 |
| c11-test | 21 | 161–163 |

## Ambiguities

- Unit 1 A4. The grey answer box on k-305 is faint. The Korean line under it is “너의 목표를 이루는 것은 노력을 필요로 한다,” and the printed choices are `[requires / require]`. Encoded as `requires`.
- Unit 2 C4. The page prints “The guide told that” (not “said”). The title is in italics. Encoded as `The Scream`. The key word is `painted`.
- Unit 3 B. The key separates the two blanks with a comma: `she had, that day`; `they would, there`; `to move those, her`; `if[whether] I had, the next[following] day`. Each comma-part is one box. B4 is one box: `when the movie started`.
- Unit 3 C4. The key is `if[whether] that bus went to the city library` (`that`, not `this`). Both `if` and `whether` are accepted.
- Test 12. The key is `A third of the juice was spilled[spilt]`. Both forms are accepted. The Korean on the page is “주스의 3분의 1”.
- Test 15. The page prints `Fourty dollars` (not Forty). Kept as printed. The correct group is ① 용우, 서아, 창훈.
- Test 20. The key sentence is `Whether the plan will succeed isn't certain` (seven words, `isn't` contracted). The period is added because the item is a full-sentence rewrite and the line on the page ends with a period after the blank.
- Test 21. The five choices are the numbered underlines inside one passage. ①, ③, and ④ are all the word `were`, so each button repeats a short unique phrase from that underline. The key is ③ (`were` → `was`; “one of” is singular).

## Not encoded

Grammar-page check-ups have no section letter. Chapter 01 encodes the lettered Unit Exercise and the Chapter Test only, and these files follow that. The key answers that were read:

- p. 153, top choice drill (points 1–2; the key places it with p.152): 1 is, 2 are, 3 receives, 4 use
- p. 153, point 3 fill drill: 1 leads, 2 is, 3 takes, 4 is
- p. 154, point 4: 1 has, 2 visit, 3 was, 4 are, 5 are
- p. 156, point 5: 1 was, 2 had become
- p. 156, point 6: 1 is, 2 invented
- p. 158, point 7: 1 he; 2 the next[following] day; 3 was, them
- p. 159, point 8: 1 when the class began; 2 if[whether] I had a pen
- p. 159, point 9: 1 to be polite; 2 to close the door

Workbook, every item, because 정답 및 해설 pp. 64–66 are not in `_keys`. 95 items:

- p. 90 A1–A10, B1–B10 (image is `wb10/p-257.jpg`)
- p. 91 C1–C10, D1–D5
- p. 92 A1–A8, B1–B6
- p. 93 C1–C5, D1–D5
- p. 94 A1–A6, B1–B6
- p. 95 C1–C6, D1–D5
- p. 96 Chapter Test 1–7
- p. 97 Chapter Test 8–13
