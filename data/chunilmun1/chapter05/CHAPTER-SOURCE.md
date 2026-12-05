# Chapter 05 — page check

Block: chunilmun1 chapter05. 200 practice items checked (student book 73, workbook 127).

## Pages read

Student book `data/chunilmun1/_src/chapter05/` (printed page = PDF page + 6):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-051.jpg | 57 | Unit 1 Unit Exercise A, B, C |
| p-052.jpg | 58 | Unit 2 관사 grammar and two check-ups |
| p-053.jpg | 59 | Unit 2 Unit Exercise A, B, C |
| p-054.jpg | 60 | Unit 3 There is/are grammar and a check-up |
| p-055.jpg | 61 | Unit 3 Unit Exercise A, B, C |
| p-056.jpg | 62 | Chapter Test 1–8 |
| p-057.jpg | 63 | Chapter Test 9–15 |

Workbook `data/chunilmun1/_src/chapter05-wb/` (printed page = PDF page − 153):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-185.jpg | 32 | Unit 1 A, B |
| p-186.jpg | 33 | Unit 1 C, D |
| p-187.jpg | 34 | Unit 2 A, B |
| p-188.jpg | 35 | Unit 2 C, D |
| p-189.jpg | 36 | Unit 3 A, B |
| p-190.jpg | 37 | Unit 3 C, D |
| p-191.jpg | 38 | Chapter Test 1–8 |
| p-192.jpg | 39 | Chapter Test 9–14 |

## Key pages read

| Image | Printed page | What is on it |
| --- | --- | --- |
| k-285.jpg | 31 | Student-book Chapter 12. Used only to locate the set. |
| k-298.jpg | 44 | Workbook Chapter 05 Unit 1 A–D and Unit 2 A–D |
| k-299.jpg | 45 | Workbook Chapter 05 Unit 3 A–D and the Chapter Test |

Every workbook `accept[0]` was checked against k-298 and k-299. The exercise headers point at 정답 및 해설 p.12 (units) and p.13 (chapter test) for the student book. Those booklet pages are earlier than k-285 (printed p. 31), so they are not in `_src/_keys/`.

## Corrections

- c05-u1-B B1–B4: the page has one blank. JSON had two blanks, `two|slices of` (and the same split for glass, bowl, cup). Each box now holds the phrase (`two slices of`, `two glasses of`, `a bowl of`, `two cups of`).
- c05-u1-C C1: the page is `They ate ________ cake for dessert.` JSON had two blanks.
- c05-u1-C C3: the page is `________ are waiting in line.` JSON had two blanks.
- c05-u1-C C4: the page is `I should buy ________ and two onions for soup.` JSON had two blanks.
- c05-test 8-1 and 8-2: the page has one blank for the arranged phrase (`three slices of pizza`, `Two glasses of orange juice`). The one-word-per-box line was removed so the phrase stays in that one box.
- c05-u2-C title: the page is Unit 3 Unit Exercise (printed p. 61), sections A–C. JSON title said Unit 2 Section C.
- c05-u2-C C1: the page has four blanks before `in my pants pocket.` JSON had three and asked for the whole sentence. Boxes are now `There|is|some|money`.
- c05-u2-C C2: the page has five blanks before `yesterday.` JSON had four. Boxes are now `There|was|a|birthday|party`.
- c05-u2-C C3: the page has four blanks before `in the building.` Boxes are now `There|are|three|companies`.
- c05-u2-C C4: the page has four blanks before `to Busan from here?` Boxes are now `Are|there|any|trains`.
- c05-u2-C C5: the page has three blanks before `on the cake.` JSON had four. Boxes are now `There|weren't|candles`.
- wb-c05-u1-C C2: the picture is two pieces of cake. Key: `two pieces of`. JSON said `a piece of` and captioned the picture as one piece.
- wb-c05-u1-D D1–D6: the page prints the Korean line above each English frame. JSON had only the English line.
- wb-c05-u1-D D1: key is `a loaf of bread`. JSON also accepted `a loaf of`.
- wb-c05-u1-D D2: key is `two glasses[cups] of orange juice`. JSON had only `glasses`. `two cups of orange juice` is now an extra accept. accept[0] stays `two glasses of orange juice`.
- wb-c05-u1-D D4: key lists `five slices` first, then `pieces`. JSON accept[0] was `five pieces of pizza`.
- wb-c05-u2-A A3: the page is `A: I have [problem / a problem].` / `B: What is it?` JSON had only the A line, without the labels.
- wb-c05-u2-A A9: key is `an`. JSON chose `a` for `an old watch`.
- wb-c05-u2-C C4: the page is `A: Why do you look so nervous?` / `B: I have ________ exam tomorrow.` JSON had only the B line.
- wb-c05-u3-A A8: key is `wasn't`. JSON chose `weren't` for `information`.
- wb-c05-u3-D D1: the page is four blanks then `for my family.` Key: `There is good news`. JSON showed the finished sentence and accepted `There's`.
- wb-c05-u3-D D2: the page is three blanks then `on the windows.` Key: `There was ice`. JSON showed the finished sentence.
- wb-c05-u3-D D3: the page is four blanks then `in the bathroom?` Key: `Are there any towels`. JSON showed the finished sentence.
- wb-c05-u3-D D4: the page is four blanks then `on the mountain.` Key: `There were many trees`. JSON showed the finished sentence.
- wb-c05-u3-D D5: the page is five blanks then `on the street.` Key: `There weren't lots of cars`. JSON showed the finished sentence.
- wb-c05-u3-D D6: the page is four blanks then `in the vase?` Key: `Is there a flower`. JSON showed the finished sentence.
- wb-c05-u3-D D7: the page is four blanks then `in my room.` Key: `There wasn't a jacket`. JSON showed the finished sentence.
- wb-c05-test 6: the page prints `두 잔의 사과 주스가 있다.` JSON had only the word box. Key: `There are two glasses of apple juice`.
- wb-c05-test 7: the page prints `냉장고에 고기가 없었다.` JSON had only the word box. Key: `There was not[wasn't] meat`.
- wb-c05-test 8: the page prints `해변에 아이들이 많이 있니?` JSON had only the word box. Key: `Are there many children`.
- wb-c05-test 10: the page prints the model `<보기> There is a lion on the rock.` JSON omitted it. Key: `There are two birds`.
- wb-c05-test 12: the page is four blanks (`________ giraffe and ________ elephant ...`). JSON showed `A giraffe and an elephant are in the zoo.` Key stays ④.
- wb-c05-test 13: the page prints sentences ⓐ–ⓔ. JSON showed only `1개`–`5개`. Key stays ③.
- wb-c05-test 14: the page is `Suji had ________ egg, two ________, a ________ of soup, and a ________ of bread for dinner.` JSON showed the finished sentence and chose ②. Key is ④ `an — tomatoes — bowl — loaf`.

## Unsettled

- Student-book accept[0] values were not checked against a key page. Booklet pp. 12–13 are not in `data/chunilmun1/_src/_keys/`. The Unit 3 Section C box words are the words that were already stored in the full-sentence accepts, split to the printed blank count.
- Printed p. 58 check-ups (2 under POINT 4, 2 under POINT 5) and printed p. 60 check-up (2 items) are not Unit Exercise or Chapter Test items. This chapter has no practice file for them. They were not added.
- The practice menu still calls `c05-u2-C` “Unit 2 Exercise C”. That label is in `assets/js/catalog.js`, which this check does not edit. The JSON title now says Unit 3 Unit Exercise.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0.
- `node scripts/check-blank-count.js`: chapter 05 adds 0 failures. The six blank-box rows for this chapter (c05-test 8-1, 8-2 and c05-u1-B B1–B4) were one printed blank holding a phrase. They now match that page.
