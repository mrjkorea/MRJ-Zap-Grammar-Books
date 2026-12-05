# Chapter 09 — page check

Pages read: student book `p-111`–`p-117` (printed 117, 118, 119, 120, 121, 122, 123). Workbook `p-229`–`p-234` (printed 68–73).

Key pages read: `k-317` and `k-318` (workbook 정답 및 해설, printed pp. 57–58). `k-319` continues the Chapter 9 test notes, then starts Chapter 10. `k-296` is the workbook key cover. The student-book header names 정답 및 해설 p.24 (Unit 1) and p.25 (Unit 2 and the Chapter Test). Those pages are not in `_keys`.

Items checked: 137 (student book 55, workbook 82). Every practice item was compared with the page that holds it. Workbook `accept[0]` was compared with the key.

`data/CHECK-FINDINGS-blank-box.md` has no rows for this block. One printed blank that holds a phrase stays one blank: test q21 (`rarely watches a movie`, `often cleans the room`) and test q17’s second error (`go often` before the arrow).

Corrections (print, then what the JSON said):

- `cm2:c09:u1-C` C4: `여러 축제들이 이번 달에 개최된다.` JSON had `다수의 축제가 이번 달에 열린다.`
- `cm2:c09:u1-C` C5: `오늘날에는 많은 사람들이 혼자 산다.` JSON had `많은 사람들이 요즘 혼자 산다.`
- `cm2:c09:test` q4: underlines `Many`, `few`, `a little`, `a lot of`, `many`. JSON had no underlines.
- `cm2:c09:test` q5: underlines `delicious`, `unique`, `quietly`, `beautifully`, `Surprisingly`. JSON had no underlines.
- `cm2:c09:test` q10: ④ `little – Much`, ⑤ `little – A little`. JSON had those two swapped. Answer stays ②.
- `cm2:c09:test` q11: ② `hardly – hardly`, ③ `hard – hardly`. JSON had those two swapped. Answer stays ④.
- `cm2:c09:test` q13: `A` says `don't get ① sleep enough` and `What happens when they don't sleep ② well?`; `B` starts at `They can't focus`. JSON put ① on `enough` only, gave the question to `B`, and gave `They can't focus` to `A`. Choice ① is `sleep enough`. Answer stays ① and ⑤.
- `cm2:c09:test` q14: the six sentences are ⓐ–ⓕ. JSON numbered them ①–⑥. The count choices stay ① 1개 through ⑤ 없음. Answer stays ④.
- `cm2:c09:test` q15: underlines `hard`, `near`, `seats enough`, `highly`, `lately`. JSON had no underlines.
- `cm2:c09:test` q17: the instruction says `부분 두 군데`, and the page prints `(1) ________ → ________` and `(2) ________ → ________`. JSON omitted `두 군데` and the two lines.
- `cm2:c09:test` q18: underlines `warm`, `loud`, `good`, `close`, `The number of`. JSON had no underlines.
- `cm2:c09:test` q19: underlines `rarely`, `hardly`, `never`, `always`, `sometimes`. JSON had no underlines.
- `cm2:wb-c09:u1-C`: two 보기 boxes, `many much few little` then `few a few little a little`. JSON listed `few` and `little` once.
- `cm2:wb-c09:u1-D` D1: `그 가수는 8살의 소녀이다.` JSON had `그 가수는 여덟 살 소녀이다.`
- `cm2:wb-c09:u1-D` D3: `어제 몇 명의 손님이 그 식당 안에 있었다.` JSON had `어제 식당에 손님이 몇 명 있었다.`
- `cm2:wb-c09:u1-D` D5: `그 작가는 여러 책을 썼다.` JSON had `그 작가는 다수의 책을 썼다.`
- `cm2:wb-c09:u2-B`: 보기 order `rarely, never, often, always` then `usually, hardly, sometimes`. JSON used a different order.
- `cm2:wb-c09:test` q5: the five sentences, with underlines on `a few`, `plenty of`, `much`, `much`, `a little`. JSON prompt was `다음 보기에서 고르세요.`
- `cm2:wb-c09:test` q10: `there ③ is little noise`, and the marked spans are `hundred-years-old`, `always study`, `is little noise`, `is usually crowded`, `go rarely`. JSON put ③ on `little` and used the short words `always`, `little`, `is`, `go`. Answer stays ① and ⑤.
- `cm2:wb-c09:test` q12: underlines `warm enough`, `hard`, `early`, `nearly`, `lately`. JSON had no underlines.
- `cm2:wb-c09:test` q13: underlines `quietly`, `comfortably`, `dangerously`, `wise`, `finally`. JSON had no underlines.
- `cm2:wb-c09:test` q15: the page prints `(1) ________ → ________` and `(2) ________ → ________`. JSON had the sentence only. Key stays ⓐ `a number of`, ⓒ `highly`.

Unsettled:

- The student-book answer key (정답 및 해설 p.24–p.25) is not in `_keys`. Student-book `accept[0]` values were not confirmed against a printed key.
- Printed 118–119 (`p-112`, `p-113`) are the Unit 2 grammar points and Check up drills. They are not items in the practice files. They were not added.
- Test q18 and q19 ask for every correct sentence and do not print answer lines. The two and three number boxes stay.
- Unit 2 Section A (student and workbook) asks for an underline and an arrow, not a printed `________`. The two boxes stay: the adverb, then the word it modifies. The workbook key’s arrows match those answers.
- `(A)` and `(B)` sit in the middle of the printed line. The JSON keeps one `________` beside the label.
- Some English-only items carry a Korean gloss that the page does not print (student test q7, q17, q18, q19, and Unit 2 B6). The gloss does not contradict the sentence, so it stays.
