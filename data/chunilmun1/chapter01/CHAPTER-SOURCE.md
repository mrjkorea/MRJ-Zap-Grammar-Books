# Chapter 01 — page check

Block: chunilmun1 chapter01. 130 practice items checked (student book 46, workbook 84).

## Pages read

Student book `data/chunilmun1/_src/chapter01/` (PDF page = printed page − 6):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-006.jpg | 12 | Unit 1 Unit Exercise A, B, C |
| p-007.jpg | 13 | Unit 2 grammar (POINT 5) and check up, 5 items |
| p-008.jpg | 14 | Unit 2 grammar (POINT 6), check up 1 (3 items), check up 2 (2 items) |
| p-009.jpg | 15 | Unit 2 Unit Exercise A, B, C |
| p-010.jpg | 16 | Chapter Test 1–8 |
| p-011.jpg | 17 | Chapter Test 9–16 |

Workbook `data/chunilmun1/_src/chapter01-wb/` (PDF page = printed page + 153):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-155.jpg | 2 | Unit 1 A, B |
| p-156.jpg | 3 | Unit 1 C, D |
| p-157.jpg | 4 | Unit 2 A, B |
| p-158.jpg | 5 | Unit 2 C, D |
| p-159.jpg | 6 | Chapter Test 1–8 |
| p-160.jpg | 7 | Chapter Test 9–16 |

## Key pages read

| Image | Printed page | What is on it |
| --- | --- | --- |
| k-288.jpg | 34 | Workbook Chapter 01 Unit 1 A–D and Unit 2 A–D |
| k-289.jpg | 35 | Workbook Chapter 01 Chapter Test, items 1–16 |

k-285.jpg (printed p. 31) and k-286.jpg (printed p. 32) are student-book Chapter 12. k-287.jpg is the workbook answer-key cover. The set has no earlier pages, so the student-book Chapter 01 key (booklet pp. 2–3) is not in `_src/_keys/`.

## Corrections

- wb-c01-u1-C `pages`: the corner of p-156.jpg is 3. JSON said 2.
- wb-c01-u1-D `pages`: the corner of p-156.jpg is 3. JSON said 2.
- wb-c01-u2-C `pages`: the corner of p-158.jpg is 5. JSON said 4.
- wb-c01-u2-D `pages`: the corner of p-158.jpg is 5. JSON said 4.
- wb-c01-u2-C C1: the page ends the line with `She is smart.` JSON stopped after the three blanks.
- wb-c01-u2-C C2: the page ends the line with `He is busy today.` JSON stopped after the three blanks. Key also prints `he's not` beside `isn't`; that form is now an extra accept. accept[0] stays `No|he|isn't`.
- wb-c01-u2-C C3: the page ends the line with `It was too spicy.` JSON stopped after the three blanks.
- wb-c01-u2-C C4: the page ends the line with `They are my cousins.` JSON stopped after the three blanks. Key also prints `they're not` beside `aren't`; that form is now an extra accept. accept[0] stays `No|they|aren't`.
- wb-c01-u2-C C5: the page ends the line with `It is in my room.` JSON stopped after the three blanks.
- wb-c01-u2-C C6: the page ends the line with `We are at the gym.` JSON stopped after the three blanks.
- wb-c01-u2-C C7: the page ends the line with `They were glad.` JSON stopped after the three blanks.
- wb-c01-u2-D D1: the page is `A: ____ ____ ____ yesterday? (it)` / `B: Yes, it was. It was snowy yesterday.` Key: `Was it snowy`. JSON had four blanks, accept `Was|it|snowy|yesterday`, and no A/B lines.
- wb-c01-u2-D D2: the page prints `A:` and `B: Yes, she is. She is at the concert.` JSON had only the five blanks. Answer stays `Is|Alice|at|the|concert`.
- wb-c01-u2-D D3: the page prints `A:` and `B: No, it wasn't. It was not difficult.` JSON had only the four blanks. Answer stays `Was|the|test|difficult`.
- wb-c01-u2-D D4: the page is `A: ____ ____ ____ now? (you)` / `B: Yes, I am. I am serious.` Key: `Are you serious`. JSON had four blanks, accept `Are|you|serious|now`, and no A/B lines.
- wb-c01-u2-D D5: the page prints `A:` and `B: No, it isn't. It is not interesting.` JSON had only the four blanks. Answer stays `Is|the|movie|interesting`.
- wb-c01-u2-D D6: the page prints `A:` and `B: No, they aren't. They are not twins.` JSON had only the five blanks. Answer stays `Are|Mary|and|Jason|twins`.
- wb-c01-test 8: the page is `저 집은 깨끗하지 않아. (clean)` and `That house ____ ____ .` Key: `isn't clean`. JSON had three blanks, accept `is|not|clean`, and `(clean)` on the English line.

## Unsettled

- Student-book accept[0] values (Unit Exercise A–C and the Chapter Test, 46 items) were checked against the printed stems, choices, labels, and blank counts. They were not checked against a key page. Booklet pp. 2–3 are not in `data/chunilmun1/_src/_keys/`.
- Student-book pp. 13–14 print lesson check-ups (p. 13: 5 items; p. 14 check up 1: 3 items; p. 14 check up 2: 2 items). They are not Unit Exercise or Chapter Test items, and this chapter has no practice file for them. They were not added.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0.
- `node scripts/check-blank-count.js`: 0 mismatches. The script scores the ten Zap books; chapter 01 adds no failure there. The same blank rule on these 130 items still flags six older student-book rows (c01-u1-C C1–C5, one printed Korean blank plus a parenthesis choice stored as two boxes; c01-u2-C C2, last box is the phrase `on the table`). Those rows match the printed page and were left as they are.
