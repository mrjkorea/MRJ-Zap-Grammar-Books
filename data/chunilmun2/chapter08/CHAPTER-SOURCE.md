# Chapter 08 — page check

Block: chunilmun2 chapter08. 169 items checked (student book 62, workbook 107).

## Pages read

Student book (`data/chunilmun2/_src/chapter08/`):

- p-098.jpg — printed p.104, Unit 1 exercise A–C
- p-099.jpg — printed p.105, Unit 2 Points 4–5 (grammar and check-up, not a practice file)
- p-100.jpg — printed p.106, Unit 2 exercise A–C
- p-101.jpg — printed p.107, Unit 3 Points 6–7 (grammar and check-up, not a practice file)
- p-102.jpg — printed p.108, Unit 3 Points 8–9 (grammar and check-up, not a practice file)
- p-103.jpg — printed p.109, Unit 3 exercise A–C
- p-104.jpg — printed p.110, Chapter Test 1–8
- p-105.jpg — printed p.111, Chapter Test 9–15

Workbook (`data/chunilmun2/_src/chapter08-wb/`):

- p-217.jpg — printed p.56, Unit 1 A–B
- p-218.jpg — printed p.57, Unit 1 C–D
- p-219.jpg — printed p.58, Unit 2 A–B
- p-220.jpg — printed p.59, Unit 2 C–D
- p-221.jpg — printed p.60, Unit 3 A–B
- p-222.jpg — printed p.61, Unit 3 C–D
- p-223.jpg — printed p.62, Chapter Test 1–8
- p-224.jpg — printed p.63, Chapter Test 9–15

## Key pages read

`data/chunilmun2/_src/_keys/` is the workbook 정답 및 해설. k-296.jpg is the title page. Chapter 08 answers are:

- k-314.jpg — printed key p.54, workbook Units 1–2 and Unit 3 A
- k-315.jpg — printed key p.55, workbook Unit 3 B–D and Chapter Test
- k-316.jpg — top continues the Chapter 08 test commentary, then 종합평가 2회 (Chapters 05–08)

Every workbook `accept[0]` matches that key. The student-book answer booklet (unit-exercise headers point at 정답 및 해설 p.21–23) is not in this image set, so student-book `accept[0]` values were not compared with a key page.

## Findings list

`data/CHECK-FINDINGS-blank-box.md` has no chunilmun2 chapter08 entries. Two-underline corrections print one answer line, so one box keeps the phrase: `c08-u2-B` B5 `girls play`, `wb-c08-u2-C` C7 `girls are`, C8 `student needs`.

## Corrections

- `cm2:c08:u2-C` C2: print `두 여자 모두 중국 사람이다.`; JSON had only `________ Chinese.`
- `cm2:c08:u2-C` C3: print `각각의 선수는 네 장의 카드를 갖는다.`; JSON had only `________ four cards.`
- `cm2:c08:u2-C` C4: print `내 친구들은 모두 나보다 키가 크다.`; JSON had only `________ taller than me.`
- `cm2:c08:u2-C` C5: print `모든 서랍이 물건들로 가득 차 있다.`; JSON had only `________ full of things.`
- `cm2:c08:test` q11: the page has the paint-can picture and the English sentence only. JSON prompt began with an unprinted caption `그림: 물감 세 가지 색 (빨강, 파랑, 노랑)`.
- `cm2:wb-c08:u1-D` D1: print `제가 빵을 좀 먹어도 될까요?`; JSON had only the English line.
- `cm2:wb-c08:u1-D` D4: print `나는 돈이 좀 필요하지만 하나도 없다.`; JSON had only the English line.
- `cm2:wb-c08:u1-D` D8: print `나머지 모두는 차다.`; JSON had `차이다`.
- `cm2:wb-c08:u2-D` D2: print `우리는 둘 다 매우 바쁘다.`; JSON had only `________ very busy.`
- `cm2:wb-c08:u2-D` D4: print `우리 모두가 그 소식을 듣고 깜짝 놀랐다.`; JSON had only `________ at the news.`
- `cm2:wb-c08:u2-D` D5: print `학생들은 그의 모든 말에 귀를 기울였다.`; JSON had only the English line.
- `cm2:wb-c08:u2-D` D6: print `나는 내 생일파티에 너희 둘 다 초대하고 싶다.`; JSON had only the English line.
- `cm2:wb-c08:u2-D` D7: print `축제를 위해 모든 공연이 준비되어 있다.`; JSON had only `________ for the festival.`
- `cm2:wb-c08:u3-B` B6: print `Babies cannot take care`; JSON had `Babies can't take care`.
- `cm2:wb-c08:test` q7: print `빨간색이며 그리고 나머지 모두는 녹색이다.`; JSON had `빨간색이며, 나머지 모두는 녹색이다.`

## Unsettled

Student-book answers have no key page in `_keys`. No student `accept[0]` was changed. Check-up drills on printed pp.105, 107, and 108 stay out of the practice files.
