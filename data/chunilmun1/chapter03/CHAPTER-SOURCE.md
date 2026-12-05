# Chapter 03 — page check

Block: chunilmun1 chapter03. 127 practice items checked (student book 47, workbook 80).

## Pages read

Student book `data/chunilmun1/_src/chapter03/` (PDF page = printed page − 6):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-030.jpg | 36 | Unit 1 Unit Exercise A, B, C |
| p-031.jpg | 37 | Unit 2 grammar (POINT 4) and check up, 6 items |
| p-032.jpg | 38 | Unit 2 grammar (POINT 5) and check up, 4 items |
| p-033.jpg | 39 | Unit 2 Unit Exercise A, B, C |
| p-034.jpg | 40 | Chapter Test 1–9 |
| p-035.jpg | 41 | Chapter Test 10–17 |

Workbook `data/chunilmun1/_src/chapter03-wb/` (PDF page = printed page + 153):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-169.jpg | 16 | Unit 1 A, B |
| p-170.jpg | 17 | Unit 1 C, D |
| p-171.jpg | 18 | Unit 2 A, B |
| p-172.jpg | 19 | Unit 2 C, D |
| p-173.jpg | 20 | Chapter Test 1–9 |
| p-174.jpg | 21 | Chapter Test 10–16 |

Printed page numbers already matched `pages` on every practice file.

## Key pages read

| Image | Printed page | What is on it |
| --- | --- | --- |
| k-292.jpg | 38 | Workbook Chapter 03 Unit 1 A and B |
| k-293.jpg | 39 | Workbook Chapter 03 Unit 1 C–D, Unit 2 A–D, and the Chapter Test answer bar |
| k-294.jpg | 40 | Workbook Chapter 03 Chapter Test explanations, then Chapter 04 |

k-285.jpg is printed p. 31. k-291.jpg is printed p. 37 and is still Chapter 02. The set has no student-book Chapter 03 key (booklet pages before 31 are not in `_src/_keys/`).

## Corrections

- c03-u1-A A1: the page prints two blanks on each statement line and `(현재진행형)`. JSON had one blank on those lines and `(현재진행)`.
- c03-u1-A A2: same two-blank lines and `(현재진행형)`. JSON had one blank and `(현재진행)`.
- c03-u1-A A3: same two-blank lines and `(현재진행형)`. JSON had one blank and `(현재진행)`.
- c03-test 2: the page prints a blank on either side of `(A)` and `(B)`. JSON had bare `(A)` and `(B)`.
- c03-test 3: the page prints a blank on either side of `(A)` and `(B)`. JSON had bare `(A)` and `(B)`.
- c03-test 10: the page prints a Korean line above each English choice. JSON had only the English.
- c03-test 11: the page prints the Monday/Wednesday/Friday schedule and the Monday example. JSON had only the Friday line and `(go to the movies)`.
- c03-test 16: JSON began with `그림: 오빠가 밖에서 자전거를 타고 있다.` The page has the picture and the English lines only.
- wb-c03-test 7: the key is `Is, Are`. JSON accept[0] was `Is you|Are you`.
- wb-c03-test 8: the key prints `They are not[aren't] going to clean the streets after school.` Added `They aren't going to clean the streets after school.` accept[0] stays the `are not` sentence.
- wb-c03-test 16: the key is `We are going to learn` under the five-word condition. JSON accept[0] was `We will learn about our history at the museum.` The three printed condition bullets replace the shortened condition line.
- wb-c03-u1-C C8: the key prints `are not[aren't] listening`. Added `aren't listening`. accept stays `are not listening` first.
- wb-c03-u1-D D7: the key is `am not thinking`. JSON also accepted `amn't thinking`.
- wb-c03-u2-C C6: the key is `am not going to lend`. JSON also accepted `amn't going to lend`.

## Unsettled

- Student-book accept[0] values (Unit Exercise A–C and the Chapter Test, 47 items) were checked against the printed stems, choices, labels, and blank counts. They were not checked against a key page. Booklet pages before 31 are not in `data/chunilmun1/_src/_keys/`.
- Student-book pp. 37–38 print lesson check-ups (p. 37: 6 items; p. 38: 4 items). They are not Unit Exercise or Chapter Test items, and this chapter has no practice file for them. They were not added.
- wb-c03-u1-D D1–D5, D7, D8: the page prints one blank and the key is a phrase (`is selling`, `is passing`, `am tying`, `Is he taking`, `is not[isn't] eating`, `am not thinking`, `are throwing`). The one box stays. The blank check flags them because the house line says 한 칸에 한 단어; the printed instruction does not.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0.
- `node scripts/check-blank-count.js`: 0 mismatches. The script scores the ten Zap books; chapter 03 adds no failure there. The same blank rule on these 127 items no longer flags c03-u1-A A1–A3. It still flags the seven workbook D rows above, which match the printed page and were left as they are.
