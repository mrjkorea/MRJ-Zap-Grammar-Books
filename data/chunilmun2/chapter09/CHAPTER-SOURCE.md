# Chapter 09 — page check

## Pages read

Student book (`data/chunilmun2/_src/chapter09/`, PDF page = printed − 6):

- p-111.jpg — printed p.117, Unit 1 exercise A–C
- p-112.jpg — printed p.118, Unit 2 Point 4–5 and Check up
- p-113.jpg — printed p.119, Unit 2 Point 6 and Check up
- p-114.jpg — printed p.120, Unit 2 exercise A–C
- p-115.jpg — printed p.121, Chapter Test 1–9
- p-116.jpg — printed p.122, Chapter Test 10–15
- p-117.jpg — printed p.123, Chapter Test 16–21

Workbook (`data/chunilmun2/_src/chapter09-wb/`, PDF page = printed + 161):

- p-229.jpg — printed p.68, Unit 1 A–B
- p-230.jpg — printed p.69, Unit 1 C–D
- p-231.jpg — printed p.70, Unit 2 A–B
- p-232.jpg — printed p.71, Unit 2 C–D
- p-233.jpg — printed p.72, Chapter Test 1–7
- p-234.jpg — printed p.73, Chapter Test 8–15

## Key pages read

`_keys` is the workbook answer key. k-296.jpg is the cover. Chapter 09 answers are:

- k-317.jpg — printed key p.57, workbook Unit 1 A–B
- k-318.jpg — printed key p.58, workbook Unit 1 C–D, Unit 2 A–D, and the Chapter Test

Every workbook `accept[0]` matches that key. The student-book key is not in this image set.

## Items checked

137 JSON items: student book 55 (A7 + B6 + C5 + A4 + B6 + C6 + test 21), workbook 82 (A10 + B10 + C8 + D6 + A7 + B7 + C8 + D11 + test 15). Each prompt, choice, label, blank count, and page range was compared with the printed page.

`data/CHECK-FINDINGS-blank-box.md` has no chunilmun2 chapter 09 entries.

## Corrections

- `cm2:c09:u1-C` C4: the page prints `여러 축제들이 이번 달에 개최된다.` The JSON had `다수의 축제가 이번 달에 열린다.`
- `cm2:c09:u1-C` C5: the page prints `오늘날에는 많은 사람들이 혼자 산다.` The JSON had `많은 사람들이 요즘 혼자 산다.`
- `cm2:c09:test` q4: the page underlines `Many`, `few`, `a little`, `a lot of`, `too many`.
- `cm2:c09:test` q5: the page underlines `delicious`, `unique`, `quietly`, `beautifully`, `Surprisingly`.
- `cm2:c09:test` q10: ④ is `little – Much` and ⑤ is `little – A little`. The JSON had those two swapped. Answer stays ②.
- `cm2:c09:test` q11: ② is `hardly – hardly` and ③ is `hard – hardly`. The JSON had those two swapped. Answer stays ④.
- `cm2:c09:test` q13: the page keeps the question in A's first turn, then `B: They can't focus in class.` ① underlines `sleep enough`. The JSON split the speakers and marked only `enough`. Answer stays ① and ⑤.
- `cm2:c09:test` q14: the six sentences are labeled ⓐ–ⓕ. The JSON used ①–⑥. The count choices stay `1개`–`없음`. Answer stays ④.
- `cm2:c09:test` q15: the page underlines `hard`, `near`, `seats enough`, `highly`, `lately`.
- `cm2:wb-c09:u1-D` D1: the page prints `그 가수는 8살의 소녀이다.` The JSON had `여덟 살 소녀이다.`
- `cm2:wb-c09:u1-D` D3: the page prints `어제 몇 명의 손님이 그 식당 안에 있었다.` The JSON had `어제 식당에 손님이 몇 명 있었다.`
- `cm2:wb-c09:u1-D` D5: the page prints `그 작가는 여러 책을 썼다.` The JSON had `다수의 책을 썼다.`
- `cm2:wb-c09:test` q5: the prompt was a stub. The page prints the five sentences, underlining `a few`, `plenty of`, `much`, `much`, `a little`. Answer stays ② and ⑤.
- `cm2:wb-c09:test` q10: ③ is on `is` (`there ③ is little noise`), and ④ underlines `is usually`. The JSON put ③ on `little` and ④ on `is` alone. Answer stays ① and ⑤.
- `cm2:wb-c09:test` q12: the page underlines `enough`, `hard`, `early`, `nearly`, `lately`.

## Unsettled

- The student-book answer key is not in `_keys`. The unit exercises point to 정답 및 해설 p.24 (Unit 1) and p.25 (Unit 2 and the Chapter Test). No student-book answer was changed.
- Printed Check up drills on pp.118–119 are not in any practice file. They were not added, because there is no student-book key. p.118 Check up 1 is three sentences (Laura / Suddenly / My father). p.118 Check up 2 places `hardly`, `sometimes`, `always`. p.119 Check up is five meaning choices (`so long`, `high`, `near`, `lately`, `hard`).
- `cm2:wb-c09:test` q10: the underline that starts at ③ may also take in `little` and the wrapped word `noise`. The circled number is on `is`, and the key still marks ① and ⑤, so the answer was not changed.
