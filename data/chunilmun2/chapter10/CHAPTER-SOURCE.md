# Chapter 10 — page check

Pages read: student book `p-123`–`p-129` (printed 129, 130, 131, 132, 133, 134, 135). Workbook `p-235`–`p-240` (printed 74–79).

Key pages read: `k-319`, `k-320`, and `k-321` (workbook 정답 및 해설, printed pp. 59–61). `k-319` is Chapter 10 Unit 1. `k-320` is Unit 1 C–D, Unit 2, and the workbook Chapter Test answers. `k-321` finishes the Chapter 10 test notes and then starts Chapter 11. `k-296` is the workbook key cover.

Items checked: 140 (student book 56, workbook 84). Every practice item was compared with the page that holds it. Workbook `accept[0]` was compared with the key.

`data/CHECK-FINDINGS-blank-box.md` has no rows for this block. Each one-box phrase on these pages is a single printed blank and is already marked `phraseBlanks`.

Corrections (print, then what the JSON said):

- `cm2:c10:u1-C` C3: `Diana의 머리카락이 내 것보다 훨씬 길다.` JSON had no Korean line.
- `cm2:c10:u1-C` C4: `그것은 이 미술관에서 가장 아름다운 그림이다.` JSON had no Korean line.
- `cm2:c10:u2-C` C2: `나는 그것을 가능한 한 빨리 끝낼 것이다.` JSON had no Korean line.
- `cm2:c10:u2-C` C5: `그는 더 화가 날수록 더 크게 소리친다.` JSON had no Korean line.
- `cm2:wb-c10:u1-D` D2: `어제가 오늘보다 훨씬 더 추웠다.` JSON had no Korean line.
- `cm2:wb-c10:u1-D` D5: `새 냉장고는 예전 것보다 훨씬 더 좋다.` JSON had no Korean line.

Unsettled:

- The student-book answer key (정답 및 해설 p.27–p.28, named on the exercise and test headers) is not in `_keys`. Student-book `accept[0]` values were not confirmed against a printed key.
- Printed 130–131 (`p-124`, `p-125`) are the Unit 2 grammar points and Check up drills. They are not items in the practice files. They were not added.
- Workbook Unit 1 B9: the key prints `as light as` for the underlined `lightest`. `rewriteAccept[0]` stays `as light as`.
