# Chapter 02 — page check

Pages read: student book `p-018`–`p-029` (printed 24, 25, 26, 27, then `p-022` with no visible corner number, then 29, 30, 31, 32, 33, 34, 35). Workbook `p-169`–`p-176` (printed 8–15).

Key pages read: `k-299` and `k-300` (workbook 정답 및 해설, printed pp. 39–40), Chapter 02 Units 1–3 and the workbook Chapter Test. `k-296` is the workbook key cover; `k-297`–`k-298` are Chapter 01 and were used only to find Chapter 02.

Items checked: 170 (student book 72, workbook 98). Every practice item was compared with the page that holds it. Workbook `accept[0]` was compared with the key.

Corrections (print, then what the JSON said):

- `cm2:c02:u1-B` B1: one blank, `is riding`. JSON had two blanks, `is|riding`.
- `cm2:c02:u1-B` B2: one blank, `was sleeping`. JSON had `was|sleeping`.
- `cm2:c02:u1-B` B3: one blank, `were studying`. JSON had `were|studying`.
- `cm2:c02:u1-B` B4: one blank, `are telling`. JSON had `are|telling`.
- `cm2:c02:u1-B` B5: one blank, `was playing`. JSON had `was|playing`.
- `cm2:c02:u2-A` A1: one blank, `has begun`. JSON had `has|begun`.
- `cm2:c02:u2-A` A2: one blank, `has saved`. JSON had `has|saved`.
- `cm2:c02:u2-A` A4: one blank, `has won`. JSON had `has|won`.
- `cm2:c02:u2-A` A5: one blank, `has worked`. JSON had `has|worked`.
- `cm2:c02:test` q8: two blanks, `has` and `gone`. JSON had one blank, `has gone`.
- `cm2:c02:test` q9: two blanks, `has` and `worked`. JSON had one blank, `has worked`.
- `cm2:c02:test` [19–20]: the printed instruction says `문장을`. JSON said `것을`.
- `cm2:c02:test` [21–22]: the printed instruction is `다음 중 현재완료의 쓰임이 <보기>와 같은 문장을 고르세요`. JSON said `현재완료의 의미가 <보기>와 같은`.
- `cm2:wb-c02:u1-C` C1: one blank, `was watching`. JSON had `was|watching`.
- `cm2:wb-c02:u1-C` C2: one blank, `are attending`. JSON had `are|attending`.
- `cm2:wb-c02:u1-C` C3: one blank, `was buying`. JSON had `was|buying`.
- `cm2:wb-c02:u1-C` C4: one blank, `is looking`. JSON had `is|looking`.
- `cm2:wb-c02:u1-C` C5: one blank, `were fishing`. JSON had `were|fishing`.
- `cm2:wb-c02:u1-C` C6: one blank, `was practicing`. JSON had `was|practicing`.
- `cm2:wb-c02:u1-C` C7: one blank, `am studying`. JSON had `am|studying`.
- `cm2:wb-c02:u1-C` C8: one blank, `was painting`. JSON had `was|painting`.
- `cm2:wb-c02:u1-C` C9: one blank, `were playing`. JSON had `were|playing`.
- `cm2:wb-c02:u1-C` C10: one blank, `are wagging`. JSON had `are|wagging`.
- `cm2:wb-c02:u2-A` A1: `I ________ science for two hours`, key `have studied`. JSON had `She` and `has|studied`.
- `cm2:wb-c02:u2-A` A2: one blank, key `has lived`. JSON had `has|lived`.
- `cm2:wb-c02:u2-A` A4: one blank, key `has planted`. JSON had `has|planted`.
- `cm2:wb-c02:u2-A` A5: one blank, key `has been`. JSON had `has|been`.
- `cm2:wb-c02:u2-A` A6: one blank, key `has worked`. JSON had `has|worked`.
- `cm2:wb-c02:u2-A` A7: one blank, key `have raised`. JSON had `have|raised`.
- `cm2:wb-c02:u2-A` A8: one blank, key `have known`. JSON had `have|known`.
- `cm2:wb-c02:u2-A` A9: one blank, key `has snowed`. JSON had `has|snowed`.
- `cm2:wb-c02:u2-A` A10: one blank, key `has bought`. JSON had `has|bought`.
- `cm2:wb-c02:u2-B` B3: `successfully` sits between the two verb blanks. Key: `have, completed, have not(haven't), completed, Have, completed`. JSON put `successfully` at the end and stored four parts.
- `cm2:wb-c02:u2-D` D2: the passage is `I (2) 아직 시험을 치지 않았다,`. JSON omitted `I` and used a period.
- `cm2:wb-c02:test` q9: `너는 네 숙제를 이미 끝냈니?` JSON said `너는 숙제를 끝냈니?`

Unsettled:

- The student-book answer key (정답 및 해설 p.04–p.06, named on the exercise headers) is not in `_keys`. Student-book words that were only re-split to match the printed blanks (`is riding`, `has begun`, `has|gone`, and the rest of that set) were not confirmed against a printed key.
- `p-022` (Key Understandings, between printed 27 and 29) has no visible corner number.
- Checkup drills on the grammar pages (printed 25–26 and 29–31) are not items in the practice files. They were not added.
- Workbook Unit 2 B1–B2: the key prints `has not(hasn't)` as one slot. `accept[0]` stays the contraction, and `has not` stays as the other accepted form.
