# Chapter 12 — page check

Block: chunilmun2 chapter12. Items checked: 180 (student book 69, workbook 111).

## Pages read

Student book `data/chunilmun2/_src/chapter12/`:

- p-149 printed 155 — Unit 1 exercise A–C
- p-150 printed 156 — Unit 2 POINT 4 (grammar and check-up)
- p-151 printed 157 — Unit 2 POINT 5 (grammar and check-up)
- p-152 printed 158 — Unit 2 POINT 6 (grammar and check-up)
- p-153 printed 159 — Unit 2 exercise A–C
- p-154 printed 160 — Unit 3 POINT 7 (grammar and check-up)
- p-155 printed 161 — Unit 3 POINT 8 (grammar and check-up)
- p-156 printed 162 — Unit 3 exercise A–C
- p-157 printed 163 — Chapter Test 1–8
- p-158 printed 164 — Chapter Test 9–15
- p-159 printed 165 — Chapter Test 16–23

Workbook `data/chunilmun2/_src/chapter12-wb/`:

- p-249 printed 88 — Unit 1 A–B
- p-250 printed 89 — Unit 1 C–D
- p-251 printed 90 — Unit 2 A–B
- p-252 printed 91 — Unit 2 C–D
- p-253 printed 92 — Unit 3 A–B
- p-254 printed 93 — Unit 3 C–D
- p-255 printed 94 — WB Chapter Test 1–8
- p-256 printed 95 — WB Chapter Test 9–15

Key pages read: `k-323.jpg`–`k-326.jpg` (workbook 정답 및 해설, printed pp. 63–66). Chapter 12 workbook Units 1–3 and the workbook Chapter Test. The student-book answer key is not in `_src/_keys`.

POINT check-ups on student pp. 156–158 and 160–161 are grammar-spread drills, not Unit Exercise or Chapter Test items, so they were not added.

## Corrections

- `cm2:c12:test` q04: the print is `I remember ① the song ② which ③ she ④ taught to ⑤ me.` The JSON had four parts and joined `taught to me` as ④. Answer stays ②.
- `cm2:c12:u2-C` C3: the print ends the stem with `(관계사 생략)`. The JSON stopped at `I respect her very much.`
- `cm2:c12:u2-C` C4: the print ends the stem with `(관계사 생략)`. The JSON stopped at `I bought it yesterday.`
- `cm2:wb-c12:test` q04: the print is `I ① can't ② hear ③ that ④ you ⑤ are saying!` The JSON started at ③. Key stays `3|what`.
- `cm2:wb-c12:test` q05: the print is `Jack ① works for ② a company ③ who ④ makes ⑤ shoes.` The JSON started at ② and joined `who makes shoes` as ③. Key stays `3|which`.
- `cm2:wb-c12:test` q12: the print has two blanks and says to write the one word that goes in both. Key is `that`. `sharedAnswer` keeps one box. This is the blank-box finding for the block.

## Unsettled

- Workbook Unit 1 Section B (printed p. 88) marks the slot with circled letters and the key gives a letter plus `who` or `which`. The letter shapes on the scan were not stable enough to copy. The JSON keeps a blank where the relative pronoun goes. `accept[0]` matches the key's word (`who` / `which`).
- Student-book `accept[0]` values were checked against the printed questions only. The workbook key does not print the student-book answers.
