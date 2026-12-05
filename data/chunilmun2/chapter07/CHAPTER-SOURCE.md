# Chapter 07 — page check

## Pages read

Student book (`data/chunilmun2/_src/chapter07/`, PDF page = printed − 6):

- p-088.jpg — printed p.94, Unit 1 exercise A–C
- p-089.jpg — printed p.95, Unit 2 Point 4 (grammar spread + Check up)
- p-090.jpg — printed p.96, Unit 2 Point 5 (grammar spread + Check up)
- p-091.jpg — printed p.97, Unit 2 exercise A–C
- p-092.jpg — printed p.98, Chapter Test 1–7
- p-093.jpg — printed p.99, Chapter Test 8–15

Workbook (`data/chunilmun2/_src/chapter07-wb/`, PDF page = printed + 161):

- p-211.jpg — printed p.50, Unit 1 A–B
- p-212.jpg — printed p.51, Unit 1 C–D
- p-213.jpg — printed p.52, Unit 2 A–B
- p-214.jpg — printed p.53, Unit 2 C–D
- p-215.jpg — printed p.54, Chapter Test 1–8
- p-216.jpg — printed p.55, Chapter Test 9–15

## Key pages read

`_keys` is the workbook answer key. k-296.jpg is the cover (정답 및 해설, WORKBOOK). Chapter 07 answers are:

- k-312.jpg — printed key p.52, workbook Units 1–2 A–C (and Unit 1 D)
- k-313.jpg — printed key p.53, workbook Unit 2 D and Chapter Test

Every workbook `accept[0]` matches that key.

## Items checked

121 JSON items: student book 44 (A6 + B6 + C5 + A4 + B5 + C3 + test 15), workbook 77 (A10 + B10 + C6 + D6 + A9 + B6 + C6 + D9 + test 15). Each prompt, choice, label, blank count, and page range was compared with the printed page.

## Corrections

- `cm2:wb-c07:test` q8: the page prints `Don't look at the shining Sun directly.` The JSON prompt and choice ③ had `sun`.

## Unsettled

- The student-book answer key is not in `_keys`. The unit exercises point to 정답 및 해설 p.19 (Unit 1) and p.20 (Unit 2 and the Chapter Test). Those pages were not in the image set, so no student-book answer was changed.
- Printed Check up drills on pp.95–96 are not in any practice file. They were not added, because there is no student-book key to take the answers from. p.95 Check up 1 is four Korean prompts (customers / student / accident / boy). p.95 Check up 2 is four pairs: `[amazed / amazing]`, `[pleased / pleasing]`, `[excited / exciting]`, `[interested / interesting]`. p.96 Check up is eight sentences to mark ⓐ or ⓑ.

## Settled page facts (JSON already matched)

- `cm2:c07:test` q8: the page prints ③ and ⑤ both as `filling — move`. Answer stays ④ `filled — moving`.
- `cm2:c07:test` q13: printed sets are ① `ⓐ, ⓑ`, ② `ⓐ, ⓓ`, ③ `ⓐ, ⓒ, ⓔ`, ④ `ⓑ, ⓔ`, ⑤ `ⓑ, ⓓ, ⓔ`. Answer stays ③.
- `cm2:wb-c07:test` q1 choices stay `boil / boiling / is boiled / boils / to boil`. Key answer ②.
