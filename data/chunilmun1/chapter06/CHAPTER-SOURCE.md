# Chapter 06 — page check

Block: chunilmun1 chapter06. 177 practice items checked (student book 68, workbook 109).

`data/CHECK-FINDINGS-blank-box.md` has no rows for this block.

## Pages read

Student book `data/chunilmun1/_src/chapter06/` (printed page = PDF page + 6):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-063.jpg | 69 | Unit 1 Unit Exercise A, B, C |
| p-064.jpg | 70 | Unit 2 grammar, check-up (4) |
| p-065.jpg | 71 | Unit 2 grammar, check-up 1 (4), check-up 2 (4) |
| p-066.jpg | 72 | Unit 2 Unit Exercise A, B, C |
| p-067.jpg | 73 | Unit 3 grammar, two check-ups (2 + 2) |
| p-068.jpg | 74 | Unit 3 grammar, check-up (4) |
| p-069.jpg | 75 | Unit 3 Unit Exercise A, B, C |
| p-070.jpg | 76 | Chapter Test 1–7 |
| p-071.jpg | 77 | Chapter Test 8–15 |

Workbook `data/chunilmun1/_src/chapter06-wb/` (printed page = PDF page − 153):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-193.jpg | 40 | Unit 1 A, B |
| p-194.jpg | 41 | Unit 1 C, D |
| p-195.jpg | 42 | Unit 2 A, B |
| p-196.jpg | 43 | Unit 2 C, D |
| p-197.jpg | 44 | Unit 3 A, B |
| p-198.jpg | 45 | Unit 3 C, D |
| p-199.jpg | 46 | Chapter Test 1–7 |
| p-200.jpg | 47 | Chapter Test 8–15 |

The `pages` values already matched these corners. Workbook pages are 40–47, not 38–44.

## Key pages read

| Image | Printed page | What is on it |
| --- | --- | --- |
| k-300.jpg | 46 | Workbook Chapter 06 Unit 1 A–D and Unit 2 A–C |
| k-301.jpg | 47 | Workbook Unit 2 D, Unit 3 A–D, and the Chapter Test answers |
| k-302.jpg | 48 | Workbook Chapter Test notes, then Chapter 07 |

Every workbook `accept[0]` was checked against k-300 and k-301. The exercise headers point at 정답 및 해설 p.14 (Unit 1) and p.15 (Units 2–3 and the Chapter Test) for the student book. Those booklet pages are earlier than k-285 (printed p. 31), so they are not in `_src/_keys/`.

## Corrections

- wb-c06-u1-A A6: the key is `our`. JSON chose `us`.
- wb-c06-u1-C C1–C10: the page ends each sentence with `→ ________`. JSON showed the sentence only.
- wb-c06-u1-D D1–D5: the page prints the Korean line above each frame. JSON had only the English line.
- wb-c06-u2-A A1–A7: the page prints the Korean line above each frame. JSON had only the English line.
- wb-c06-u2-B B1: the key is `× → It`. JSON corrected the underlined word to `It is`.
- wb-c06-u2-C C1–C6: the page prints `A:` and `B: ________`. JSON had the question only.
- wb-c06-u2-D D1–D7: the page asks for the Korean interpretation. The key is `대구까지는 약 3시간이 걸린다.`, `4일 동안 비가 왔다.`, `나는 그것을 못 찾겠다.`, `호주는 지금 겨울이다.`, `아버지는 그것을 일요일마다 닦으신다.`, `지난주에 서울에 눈이 많이 왔다.`, `너무 어둡다.` JSON accepted the English sentence.
- wb-c06-u3-D D1–D7: the page prints the Korean line and the English frame. JSON omitted the Korean.
- wb-c06-u3-D D1: the key is `I need a new one`. JSON `accept[0]` was `You need a new one.`
- wb-c06-u3-D D6: the key is `don't have any plans today`. JSON `accept[0]` was `I don't have any plans today.`
- wb-c06-test 4: the page prints `<보기> It's not your fault. It's mine. → my fault`. JSON omitted the model.
- wb-c06-test 5: the page includes `He is very kind and smart.` JSON stopped after `the same class.`
- wb-c06-test 6: the page is `Nobody (A) rude people.` / `This place is famous for (B) night view.` / `Eric and I took a picture of (C).` JSON shortened the last two lines.
- wb-c06-test 7: the page says to choose the word that fills both blanks. JSON used the (A), (B), (C) instruction.
- wb-c06-test 8: the page prints the five `It` sentences. JSON prompt was `Different usage of It:`.
- wb-c06-test 9: the page has two blanks. The key is `one, ones`. JSON had one box and `ones`.
- wb-c06-test 10: the page has two blanks. The key is `feel, feels`. JSON had one box and `feels`.
- wb-c06-test 11: the page says `밑줄 친 It(it)의 쓰임이 같은 것끼리`. JSON said `같은 용법으로 쓰인 문장끼리`.
- wb-c06-test 12–13: the page says `(A), (B)에 들어갈 말`. JSON said `알맞은 것을 고르세요` for items 11–14.
- wb-c06-test 14: the page says `어법상 알맞지 않은 문장`. JSON used the same lumped instruction.
- c06-test 8: the page says to match the underlined part of `<보기> It is snowing outside.` JSON grouped questions 8–12 under `알맞은 것을 고르세요` and did not underline `It`.
- c06-test 9: the page says `밑줄 친 ⓐ와 쓰임이 같은 것 두 개`. JSON said `모두`.
- c06-test 10: the page is `I saw (A) ________, but he didn't see (B) ________.` JSON had the blanks without (A) and (B).
- c06-test 11–12: the page gives [10–11] and 12 their own instructions. JSON grouped them with 8–12.
- c06-test 13: the page shows `________ → ________` under the sentence. JSON showed the sentence only.

## Unsettled

- Student-book `accept[0]` values were not checked against a key page. Booklet pp. 14–15 are not in `data/chunilmun1/_src/_keys/`.
- Printed pp. 70, 71, 73, and 74 check-ups are grammar-page drills. This chapter has no practice file for them. They were not added.
- Workbook Unit 3 D1: the exercise line is `Your car is too old. You ________.` The key prints `I need a new one`. `accept[0]` stays the key. `You need a new one.` and `need a new one.` remain extra accepts because the line starts with `You` and the word box is `need / one / new / a`.
- Student-book test 7: the page shows a clock at 7:00 and a calendar with Wednesday marked. The prompts say that in parentheses. Those words are not printed.
- Student-book test 1, 2, 5, and 6 underline the pronoun in each choice. The sentences match the page. The underlines are not tagged on those choice lines.
- Student-book Unit 2 B1 prints `These is my father's suitcase.` The stored correction is `These are`. The student-book key is not in the scan, so it was not changed.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0.
- `node scripts/check-blank-count.js`: chapter 06 adds 0 failures.
