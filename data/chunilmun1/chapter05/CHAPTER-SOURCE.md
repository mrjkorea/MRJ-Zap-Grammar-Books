# Chapter 05 — page check

Block: chunilmun1 chapter05. 200 practice items checked (student book 73, workbook 127).

## Pages read

Student book `data/chunilmun1/_src/chapter05/` (printed page = PDF page + 6):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-051.jpg | 57 | Unit 1 Unit Exercise A, B, C |
| p-052.jpg | 58 | Unit 2 grammar (POINT 4–5) and two check-ups |
| p-053.jpg | 59 | Unit 2 Unit Exercise A, B, C |
| p-054.jpg | 60 | Unit 3 grammar (POINT 6) and one check-up |
| p-055.jpg | 61 | Unit 3 Unit Exercise A, B, C (file `c05-u2-C.json`) |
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

Printed corners already matched `pages` on every practice file.

## Key pages read

| Image | Printed page | What is on it |
| --- | --- | --- |
| k-298.jpg | 44 | Workbook Chapter 05 Unit 1 A–D and Unit 2 A–D |
| k-299.jpg | 45 | Workbook Chapter 05 Unit 3 A–D and the Chapter Test answer bar |
| k-300.jpg | 46 | Workbook Chapter 05 Chapter Test explanations |

k-285.jpg is student-book Chapter 12. The set has no student-book Chapter 05 key.

## Blank-box findings

- c05-u1-B B1–B4: the page prints one underline. JSON had two blanks, and the second box was `slices of` / `glasses of` / `bowl of` / `cups of`. Each item is now one blank, `phraseBlanks`, and the same words in one box.
- c05-test 8-1 and 8-2: the page prints one blank for the whole phrase (`three slices of pizza`, `Two glasses of orange juice`). JSON already had one blank and one box. `phraseBlanks` marks that the one box holds the phrase.

## Corrections

- c05-u1-B B1: the page is `We had ________ pizza for lunch. (slice)`. JSON had two blanks and `two|slices of`.
- c05-u1-B B2: the page is one blank. JSON had two blanks and `two|glasses of`.
- c05-u1-B B3: the page is one blank. JSON had two blanks and `a|bowl of`.
- c05-u1-B B4: the page is one blank. JSON had two blanks and `two|cups of`.
- c05-u1-C C3: the page is one underline before `are waiting in line.` JSON had two.
- c05-u1-C C4: the page is one underline before `and two onions`. JSON had two.
- c05-u2-C C2: the page has five underlines before `yesterday.` JSON had four.
- c05-u2-C C5: the page has three underlines before `on the cake.` JSON had four.
- c05-test 4: the page underlines `many friends`, `five childs`, `interesting stories`, `the benches`, and `his teeth`. JSON had no underlines.
- c05-test 5: the page underlines `three pieces of chocolate cake`, `a bowl of salad`, `two slices of mango juice`, `two bottles of milk`, and `a cup of coffee`. JSON had no underlines.
- c05-test 8-1 and 8-2: one printed blank holds the phrase. JSON had no `phraseBlanks`.
- c05-test 9: the page says 어법상 알맞지 않은 문장. The shared [9–12] instruction said 알맞은 것.
- c05-test 10: the page says 빈칸에 들어갈 단어가 나머지와 다른 하나. The shared instruction said 알맞은 것.
- c05-test 11: the page says 주어진 우리말을 바르게 영작한 것. The shared instruction said 알맞은 것.
- c05-test 12: the page says 어법상 알맞은 문장. The shared instruction said only 알맞은 것.
- wb-c05-u1-C C2: the picture is two slices of cake and the key is `two pieces of`. JSON said 한 조각 and `accept[0]` was `a piece of`.
- wb-c05-u1-D D1: the page starts 나는 아침으로 빵 한 덩이만 먹을 거야. JSON had only the English line. Key is `a loaf of bread`. JSON also accepted `a loaf of`.
- wb-c05-u1-D D2: the page starts 저희에게 오렌지 주스 두 잔을 주시겠어요? Key also allows `cups`. JSON had only `two glasses of orange juice`.
- wb-c05-u1-D D3: the page starts 우리 아버지는 우리에게 재미있는 이야기들을 말씀해주셨다. JSON had only the English line.
- wb-c05-u1-D D4: the page starts 우리는 어젯밤에 피자 5조각을 남겼다. Key is `five slices[pieces] of pizza`. JSON `accept[0]` was `five pieces of pizza`.
- wb-c05-u1-D D5: the page starts 요리사가 감자튀김을 위한 감자 몇 개를 썰고 있다. JSON had only the English line.
- wb-c05-u1-D D6: the page starts 그 영화 속의 쥐들과 고양이들은 아주 귀여웠다. JSON had only the English line.
- wb-c05-u2-A A3: the page is `A: I have [problem / a problem].` / `B: What is it?` JSON had only the A line.
- wb-c05-u2-A A9: the key is `an`. JSON `accept[0]` was `a` (`1`).
- wb-c05-u2-B: the page starts 다음 중 밑줄 친 a(an). JSON started at 밑줄 친.
- wb-c05-u2-C C4: the page has `A: Why do you look so nervous?` JSON had only `I have ________ exam tomorrow.`
- wb-c05-u2-D: the page prints × in the choices and in 필요하지 않으면 ×를 고르세요. JSON used `x`.
- wb-c05-u3-A A8: the key is `wasn't`. JSON `accept[0]` was `weren't` (`2`).
- wb-c05-u3-D D1: the page is four blanks and the key is `There is good news`. JSON showed the finished sentence in one box.
- wb-c05-u3-D D2: the page is three blanks and the key is `There was ice`. JSON showed the finished sentence.
- wb-c05-u3-D D3: the page is four blanks and the key is `Are there any towels`. JSON showed the finished sentence.
- wb-c05-u3-D D4: the page is four blanks and the key is `There were many trees`. JSON showed the finished sentence.
- wb-c05-u3-D D5: the page is five blanks and the key is `There weren't lots of cars`. JSON showed the finished sentence.
- wb-c05-u3-D D6: the page is four blanks and the key is `Is there a flower`. JSON showed the finished sentence.
- wb-c05-u3-D D7: the page is four blanks and the key is `There wasn't a jacket`. JSON showed the finished sentence.
- wb-c05-test 4: the page says 어법상 알맞지 않은 것 and underlines `two bowls of rice`, `a bottle`, `a sheet`, `two cups of coffee`, and `three glass`. JSON said 밑줄 친 부분의 어법 and had no underlines.
- wb-c05-test 5: the page says 어법상 알맞은 것 and underlines `tomatos`, `ladys`, `hour`, `woman`, and `milk`. JSON used the same instruction as item 4 and had no underlines.
- wb-c05-test 6: the page starts 두 잔의 사과 주스가 있다. JSON had only the word bank. The section line also prints (필요시 단어의 형태를 바꿀 것).
- wb-c05-test 7: the page starts 냉장고에 고기가 없었다. JSON had only the word bank and `in the refrigerator.`
- wb-c05-test 8: the page starts 해변에 아이들이 많이 있니? JSON had only the word bank and `on the beach?`
- wb-c05-test 9: the page underlines `hamburgeres`, `sandwichs`, `apple piees`, `hot dogs`, and `five pieces of pizzas`. JSON had no underlines.
- wb-c05-test 10: the page instruction is 다음 그림을 보고 주어진 단어를 사용하여 <보기>와 같이 문장을 완성하세요, and the 보기 is `There is a lion on the rock.` JSON said 그림을 보고 문장을 완성하세요 and had no 보기.
- wb-c05-test 11: the page says 어법상 알맞은 문장. The shared [11–14] instruction said 알맞은 것.
- wb-c05-test 12: the page is four blanks (`________ giraffe and ________ elephant are in the zoo. ________ giraffe has a long neck, and ________ elephant has a long nose.`). JSON printed the finished sentence `A giraffe and an elephant are in the zoo.`
- wb-c05-test 13: the page is the five sentences ⓐ–ⓔ and asks how many are correct. JSON showed only `1개`–`5개`.
- wb-c05-test 14: the page is the Korean line and `Suji had ________ egg, two ________, a ________ of soup, and a ________ of bread for dinner.` The key is ④ (`an — tomatoes — bowl — loaf`). JSON showed the finished sentence and `accept[0]` was ②.

## Unsettled

- Student-book `accept[0]` values (Unit Exercises and the Chapter Test, 73 items) were checked against the printed stems, choices, labels, and blank counts. They were not checked against a key page. The student-book Chapter 05 key is not in `data/chunilmun1/_src/_keys/`.
- Student pp. 58 and 60 print lesson check-ups (p. 58 POINT 4: 2 items; p. 58 POINT 5: 2 items; p. 60: 2 items). They are not Unit Exercise or Chapter Test items, and this chapter has no practice file for them. They were not added.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0. Chapter 05 adds 0.
- `node scripts/check-blank-count.js`: chapter 05 adds 0 failures. The script still exits 1 because other chapters already fail it.
