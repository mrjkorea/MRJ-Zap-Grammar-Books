# Chapter 11 — 일치와 화법

Student-book unit exercises and the chapter test. 76 items. Workbook items are not in the JSON: their answer pages are not in the key scan.

## Printed pages

Student book images `data/chunilmun3/_src/ch11/`:

| File | Printed page | What is on it |
| --- | --- | --- |
| p-141 | (no footer number) | Grammar summary, points 5–9. No scored items. |
| p-142 | 152 | Unit 1 수일치, points 1–2. Teaching page. |
| p-143 | 153 | Point 3 and Check Up drills. |
| p-144 | 154 | Point 4 and a Check Up. |
| p-145 | 155 | Unit 1 Exercise A 9, B 7, C 7. |
| p-146 | 156 | Unit 2 시제 일치 and Check Ups. |
| p-147 | 157 | Unit 2 Exercise A 6, B 5, C 5. |
| p-148 | 158 | Unit 3 화법 전환, point 7 and a Check Up. |
| p-149 | 159 | Points 8–9 and Check Ups. |
| p-150 | 160 | Unit 3 Exercise A 6, B 5, C 5. |
| p-151 | 161 | Chapter Test 1–8. |
| p-152 | 162 | Chapter Test 9–14. |
| p-153 | 163 | Chapter Test 15–21. |
| p-154 | 164 | Chapter 12 특수 구문. Not this block. |

Workbook images `data/chunilmun3/_src/wb11/`, plus the unit-1 opener that sits in the previous folder:

| File | Printed page | What is on it |
| --- | --- | --- |
| wb10/p-257.jpg | 90 | Chapter 11 Unit 01 A 1–10, B 1–10. |
| p-258 | 91 | Unit 01 C 1–10, D 1–5. Page says 정답 및 해설 p.64. |
| p-259 | 92 | Unit 02 A 1–8, B 1–6. |
| p-260 | 93 | Unit 02 C 1–5, D 1–5. Page says 정답 p.65. |
| p-261 | 94 | Unit 03 A 1–6, B 1–6. |
| p-262 | 95 | Unit 03 C 1–6, D 1–5. Page says 정답 p.65. |
| p-263 | 96 | Workbook Chapter Test 1–7. |
| p-264 | 97 | Workbook Chapter Test 8–13. Page says 정답 p.66. |
| p-265 | 98 | Chapter 12. Not this block. |

## Key pages

Answer-page number is the footer “정답 및 해설 N”. The scan runs k-285 through k-330 (answer pages 1–57).

| File | Answer page | Used for |
| --- | --- | --- |
| k-305 | 31 | Unit 1 exercise p.155, and the Check Up answers for pp. 153–156. |
| k-306 | 32 | Unit 2 exercise p.157, Unit 3 Check Ups, Unit 3 exercise p.160. |
| k-307 | 33 | Chapter Test answer box (pp. 161–163) and the explanations through Q13. |
| k-308 | 34 | Explanations for Q19–21 only. Chapter 12 starts on this page. |

Workbook answer pages 64, 65, and 66 are not in this scan. Nothing in k-285–k-330 is the workbook key for this chapter.

## Item count

76 student-book items, in the JSON:

- `c11-u1-A.json` 9, `c11-u1-B.json` 7, `c11-u1-C.json` 7 (p. 155)
- `c11-u2-A.json` 6, `c11-u2-B.json` 5, `c11-u2-C.json` 5 (p. 157)
- `c11-u3-A.json` 6, `c11-u3-B.json` 5, `c11-u3-C.json` 5 (p. 160)
- `c11-test.json` 21 (pp. 161–163)

`accept[0]` is the printed key. Multiple choice also stores the digit and the circled number.

## Ambiguities

- Unit 1 A4. The grey answer box is faint. The Korean line under it is “너의 목표를 이루는 것은 노력을 필요로 한다,” and the printed choices are `[requires / require]`. Encoded as `requires`.
- Unit 2 C4. The page prints “The guide told that” (not “said”) and the title *The Scream* in italics. Encoded as `The Scream`. The key word is `painted`.
- Unit 3 B. The key separates the two blanks with a comma: `she had, that day`; `they would, there`; `to move those, her`; `if[whether] I had, the next[following] day`. Each comma-part is one box. B4 is one box: `when the movie started`.
- Unit 3 C4. The key is `if[whether] that bus went to the city library` (`that`, not `this`). Both `if` and `whether` are accepted.
- Test 12. The key is `A third of the juice was spilled[spilt]`. Both forms are accepted. The Korean on the page is “주스의 3분의 1”.
- Test 15. The page prints `Fourty dollars` (not Forty). Kept as printed. The correct group is ① 용우, 서아, 창훈.
- Test 21. The five choices are the numbered underlines inside one passage. ①, ③, and ④ are all the word `were`, so each button repeats a short unique phrase from that underline. The key is ③ (`were` → `was`, “one of” is singular).

## Not encoded

Grammar-page Check Up drills have no section letter. Chapter 01 encodes the lettered Unit Exercise and the Chapter Test only, and these files follow that. The key answers that were read:

- p. 153, the fill drill before point 4: 1 leads, 2 is, 3 takes, 4 is
- p. 154, point 4: 1 has, 2 visit, 3 was, 4 are, 5 are
- p. 156, point 5: 1 was, 2 had become
- p. 156, point 6: 1 is, 2 invented
- p. 158, point 7: 1 he; 2 the next[following] day; 3 was, them
- p. 159, point 8: 1 when the class began; 2 if[whether] I had a pen
- p. 159, point 9: 1 to be polite; 2 to close the door

Workbook, every item, because 정답 및 해설 pp. 64–66 are not in `_keys`:

- p. 90 A1–A10, B1–B10 (image is `wb10/p-257.jpg`)
- p. 91 C1–C10, D1–D5
- p. 92 A1–A8, B1–B6
- p. 93 C1–C5, D1–D5
- p. 94 A1–A6, B1–B6
- p. 95 C1–C6, D1–D5
- p. 96 Chapter Test 1–7
- p. 97 Chapter Test 8–13
